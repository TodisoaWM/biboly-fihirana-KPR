import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { findMofonainaByISO, getMofonainaByISO, toISO } from '@/data/mofonaina';
import { birthdayMessage, birthdayNotifTitle, birthdaysOn } from '@/lib/birthdays';
import { ensureDailyTitleId, titleText, type Lang } from '@/lib/dailyTitle';

const SCHEDULED_KEY = 'mofonaina.notif.scheduledFor.v2';
const CHANNEL_ID = 'daily';

// Affiche la notif même app au premier plan (natif uniquement).
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

async function ensureChannel(): Promise<void> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: "Mofon'aina",
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: 'default',
    });
  }
}

/** Demande (ou vérifie) la permission de notification. */
export async function requestNotifPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

/** Nombre de jours planifiés d'avance (≤ 3 notifs/jour, sous la limite iOS de 64). */
const DAYS_AHEAD = 7;

/** Prochain 6h00 : aujourd'hui si l'on est avant 6h, sinon demain. */
function nextSixAM(from: Date = new Date()): Date {
  const d = new Date(from);
  d.setHours(6, 0, 0, 0);
  if (d.getTime() <= from.getTime()) d.setDate(d.getDate() + 1);
  return d;
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** Corps figé validé : « Mofon'aina — {theme}. {reference}. Ny mofon'aina anjaranao androany. » */
function buildBody(theme: string, reference: string): string {
  return `Mofon'aina — ${theme}. ${reference}. Ny mofon'aina anjaranao androany.`;
}

/** Programme les notifications (Mofon'aina + anniversaires) d'un jour, à 6h00. */
async function scheduleDay(fire: Date, lang: Lang): Promise<void> {
  const trigger = { type: Notifications.SchedulableTriggerInputTypes.DATE, date: fire, channelId: CHANNEL_ID } as const;

  // Mofon'aina : seulement si le calendrier couvre ce jour (sinon on répéterait
  // la dernière lecture connue jour après jour).
  const fireISO = toISO(fire);
  const entry = findMofonainaByISO(fireISO);
  if (entry) {
    const titleId = await ensureDailyTitleId(fireISO);
    await Notifications.scheduleNotificationAsync({
      content: { title: titleText(titleId, lang), body: buildBody(entry.theme, entry.reference), sound: 'default' },
      trigger,
    });
  }

  // Anniversaires : jour J, et rappel J-1 pour ceux du lendemain — même horaire.
  const today = birthdaysOn(fire);
  if (today.length > 0) {
    await Notifications.scheduleNotificationAsync({
      content: { title: birthdayNotifTitle(lang), body: birthdayMessage('today', today, lang), sound: 'default' },
      trigger,
    });
  }
  const tomorrow = birthdaysOn(addDays(fire, 1));
  if (tomorrow.length > 0) {
    await Notifications.scheduleNotificationAsync({
      content: { title: birthdayNotifTitle(lang), body: birthdayMessage('reminder', tomorrow, lang), sound: 'default' },
      trigger,
    });
  }
}

async function scheduleAhead(lang: Lang): Promise<void> {
  if (Platform.OS === 'web') return;
  const granted = await requestNotifPermission();
  if (!granted) return;
  await ensureChannel();

  const first = nextSixAM();
  // Signature : premier jour planifié + langue. Identique → déjà à jour.
  const signature = `${toISO(first)}|${lang}|${DAYS_AHEAD}`;
  if ((await AsyncStorage.getItem(SCHEDULED_KEY)) === signature) return;

  await Notifications.cancelAllScheduledNotificationsAsync();
  for (let i = 0; i < DAYS_AHEAD; i++) {
    await scheduleDay(addDays(first, i), lang);
  }
  await AsyncStorage.setItem(SCHEDULED_KEY, signature);
}

let pending: Promise<void> = Promise.resolve();

/**
 * Planifie les notifications des {@link DAYS_AHEAD} prochains jours (6h00) :
 * elles arrivent même si l'app n'est pas ouverte pendant quelques jours. Chaque
 * notif garde un contenu propre à son jour (`repeats:false`). Reprogrammé à
 * l'ouverture de l'app et au changement de langue ; les appels sont mis en file
 * pour qu'une replanification n'en annule pas une autre en cours.
 */
export function ensureDailyNotificationScheduled(lang: Lang): Promise<void> {
  const run = pending.then(() => scheduleAhead(lang));
  pending = run.catch(() => {});
  return run;
}

/**
 * Test immédiat (geste caché) : notif à ~2s avec le VRAI contenu d'aujourd'hui
 * (même titre que le hero d'accueil). N'annule PAS la notif programmée.
 */
export async function sendTestNotification(lang: Lang): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const granted = await requestNotifPermission();
  if (!granted) return false;
  await ensureChannel();

  const todayISO = toISO(new Date());
  const titleId = await ensureDailyTitleId(todayISO);
  const entry = getMofonainaByISO(todayISO);
  await Notifications.scheduleNotificationAsync({
    content: { title: titleText(titleId, lang), body: buildBody(entry.theme, entry.reference), sound: 'default' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 2, channelId: CHANNEL_ID },
  });
  return true;
}
