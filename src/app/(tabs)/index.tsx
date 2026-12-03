import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { ImageSlot } from '@/components/ImageSlot';
import { AdventCard } from '@/components/noel/AdventCard';
import {
  Bauble,
  Bow,
  CandyStripe,
  HangingBaubles,
  Holly,
  SnowLayer,
  SnowyForest,
  Star,
  StarDivider,
} from '@/components/noel/Decor';
import {
  CityFireworks,
  ConfettiLayer,
  ConfettiStripe,
  Curl,
  Firework,
  FireworkDivider,
  MidnightClock,
  Spark,
  YearTag,
} from '@/components/taombaovao/Decor';
import { Screen } from '@/components/Screen';
import { getReading } from '@/data/bible';
import {
  getHymn,
  hymnRef,
  stanzaPreview,
  suggestChristmasHymns,
  suggestHymns,
  suggestNewYearHymns,
  type HymnSuggestion,
} from '@/data/fihirana';
import { getMofonainaForDate, toISO } from '@/data/mofonaina';
import { getDailyPsalm, PSALM_BOOK } from '@/data/salamo';
import { birthdayMessage, birthdaysOn } from '@/lib/birthdays';
import { useDailyTitle } from '@/lib/dailyTitle';
import { useI18n } from '@/lib/i18n';
import { useProfile } from '@/lib/profile';
import { adventWeek, dayOfYear, daysUntilChristmas } from '@/lib/season';
import { FONTS, NOEL, RADII, SPACING, TB } from '@/theme/colors';
import { cardShadow } from '@/theme/elevation';
import { useTheme } from '@/theme/ThemeProvider';

export default function AndroanyScreen() {
  const { theme, heroImage, heroBlur, season, decor, verseFamily, verseItalicFamily } = useTheme();
  const noel = season === 'noel';
  const tb = season === 'taombaovao';
  // Ornements (guirlandes, neige, feux d'artifice…) : coupables dans les réglages ; le contenu de saison reste.
  const noelDeco = noel && decor;
  const tbDeco = tb && decor;
  const { width: winW } = useWindowDimensions();
  const router = useRouter();
  const { t, weekday, dayLabel, language } = useI18n();
  const profile = useProfile();
  const firstName = profile.name.trim().split(/\s+/)[0];

  const dailyTitle = useDailyTitle();
  const todaysBirthdays = birthdaysOn(new Date());
  const isBirthday = todaysBirthdays.length > 0;
  // Un anniversaire aujourd'hui remplace le titre quotidien habituel sur le hero.
  const heroText = isBirthday ? birthdayMessage('today', todaysBirthdays, language) : dailyTitle;
  const entry = getMofonainaForDate();
  const reading = getReading(entry.reference);
  const referenceLabel = reading?.label ?? entry.reference;
  const excerpt = reading?.verses[0]?.text ? `« ${reading.verses[0].text} »` : '';

  const suggestions = noel ? suggestChristmasHymns() : tb ? suggestNewYearHymns() : suggestHymns();

  // Noël : compte à rebours et semaine de l'Avent.
  const now = new Date();
  const dLeft = daysUntilChristmas(now);
  const countdown =
    dLeft > 1 ? t('noel_countdown').replace('{n}', String(dLeft)) : dLeft === 1 ? t('noel_tomorrow') : dLeft === 0 ? t('noel_today') : t('noel_after');
  const advent = adventWeek(now);
  // Date du jour (et non celle de la lecture : hors calendrier, la dernière lecture est reprise).
  const todayISO = toISO(now);
  // Taom-baovao : où en est-on dans l'année (jour N sur 365/366, et par mois).
  const year = now.getFullYear();
  const doy = dayOfYear(now);
  const monthFill = Array.from({ length: 12 }, (_, m) => {
    if (m < now.getMonth()) return 1;
    if (m > now.getMonth()) return 0;
    return now.getDate() / new Date(year, m + 1, 0).getDate();
  });
  const psalm = getDailyPsalm();

  const openReading = () => router.push({ pathname: '/mofonaina', params: { date: entry.date } });

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête : salutation + avatar */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.eyebrow, { color: theme.textFaint }]}>
              {weekday(todayISO)} · {dayLabel(todayISO)}
            </Text>
            <Text style={[styles.greeting, { color: theme.text }]}>
              {tb
                ? `${t('tb_greeting')}${firstName ? `\n${firstName}` : ''}`
                : firstName
                  ? `${t('hello')},\n${firstName}`
                  : `${t('hello')}!`}
            </Text>
          </View>
          {noelDeco && (
            <HangingBaubles
              style={styles.headerBaubles}
              items={[
                [0, 30, 22, NOEL.cranberry],
                [30, 12, 16, NOEL.pine],
              ]}
            />
          )}
          <Pressable
            onPress={() => router.push('/settings')}
            style={[styles.avatar, { backgroundColor: theme.surfaceAlt, borderColor: theme.surface }]}
          >
            <ImageSlot source={profile.photoUri} style={styles.avatarImg} accessibilityLabel="Sary">
              <Icon name="sunrise" size={22} color={theme.primary} />
            </ImageSlot>
            {noelDeco && <Holly width={30} style={styles.avatarHolly} />}
            {tbDeco && <Firework size={30} color={TB.coral} style={styles.avatarFirework} />}
          </Pressable>
        </View>

        {/* Illustration du jour */}
        <View style={styles.hero}>
          <LinearGradient
            colors={[theme.heroFrom, theme.heroTo]}
            start={{ x: 0.1, y: 0 }}
            end={{ x: 0.9, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <ImageSlot source={heroImage} blur={heroBlur} style={StyleSheet.absoluteFill} accessibilityLabel="Sary andro">
            <View style={styles.heroIconLeft}>
              <Icon name="music" size={40} color={theme.accent} strokeWidth={1.2} />
            </View>
            <View style={styles.heroIconRight}>
              <Icon name="sunrise" size={40} color={theme.accent} strokeWidth={1.3} />
            </View>
          </ImageSlot>
          {/* Cadre transparent + titre (photo visible mais texte lisible) */}
          <LinearGradient
            colors={['rgba(15,20,25,0.05)', 'rgba(15,20,25,0.28)', 'rgba(15,20,25,0.62)']}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          {noelDeco && <SnowLayer width={winW - SPACING.xl * 2} height={166} color="#FFFFFF" density={2.2} opacity={0.55} />}
          {tbDeco && (
            <>
              <ConfettiLayer
                width={winW - SPACING.xl * 2}
                height={166}
                density={1.6}
                opacity={0.7}
                colors={[TB.champagne, TB.coral, TB.sky, '#FFFFFF']}
              />
              <Firework size={70} color={TB.champagne} style={styles.heroFw1} />
              <Firework size={44} color={TB.coral} style={styles.heroFw2} />
              <Firework size={30} color={TB.sky} style={styles.heroFw3} />
            </>
          )}
          {tb && !isBirthday && (
            <>
              <View style={[styles.countdown, { backgroundColor: TB.gold }]} pointerEvents="none">
                <Spark size={12} color={TB.night} />
                <Text style={[styles.countdownText, { color: TB.night }]}>{t('tb_badge')}</Text>
              </View>
              <Text style={styles.heroYear} pointerEvents="none">
                {year}
              </Text>
            </>
          )}
          {noel && !isBirthday && (
            <View style={[styles.countdown, { backgroundColor: NOEL.cranberry }]} pointerEvents="none">
              <Icon name="gift" size={12} color="#FFFFFF" strokeWidth={2.2} />
              <Text style={styles.countdownText}>{countdown}</Text>
            </View>
          )}
          <View style={[styles.heroTitleWrap, isBirthday && styles.birthdayTitleWrap]} pointerEvents="none">
            {isBirthday && (
              <View style={[styles.birthdayBadge, { backgroundColor: theme.gold }]}>
                <Icon name="gift" size={13} color="#4A2F12" strokeWidth={2} />
                <Text style={styles.birthdayBadgeText}>{t('birthday_badge')}</Text>
              </View>
            )}
            <Text
              style={[styles.heroTitle, isBirthday && styles.birthdayTitle, isBirthday && { color: theme.gold }]}
              numberOfLines={isBirthday ? 3 : 2}
              adjustsFontSizeToFit
              minimumFontScale={0.6}
            >
              {heroText}
            </Text>
          </View>
        </View>

        {/* Noël : couronne de l'Avent (jusqu'au 24 décembre) */}
        {noel && advent != null && advent > 0 && <AdventCard week={advent} />}

        {/* Taom-baovao : le fil de l'année */}
        {tb && (
          <View style={[styles.advent, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <MidnightClock size={44} face={theme.surface} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.adventLabel, { color: theme.accent }]}>{t('tb_year')}</Text>
              <Text style={[styles.adventWeek, { color: theme.text }]}>
                {t('tb_day_of_year').replace('{n}', String(doy.day)).replace('{t}', String(doy.total))}
              </Text>
              <View style={styles.months}>
                {monthFill.map((f, m) => (
                  <View key={m} style={[styles.month, { backgroundColor: theme.border }]}>
                    {f > 0 && <View style={{ width: `${Math.round(f * 100)}%`, height: '100%', backgroundColor: theme.gold }} />}
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Carte Mofon'aina du jour */}
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }, cardShadow(theme.shadow, 'lg')]}>
          {noelDeco && (
            <View style={styles.cardStripe} pointerEvents="none">
              <CandyStripe width={winW} height={6} />
            </View>
          )}
          {tbDeco && (
            <View style={styles.cardStripe} pointerEvents="none">
              <ConfettiStripe width={winW} height={6} />
            </View>
          )}
          <View style={styles.cardTop}>
            <Text style={[styles.cardLabel, { color: theme.textFaint }]}>{t('today_label')}</Text>
            <View style={[styles.dot, { backgroundColor: theme.primary }]} />
          </View>
          <Text style={[styles.theme, { color: theme.text }]}>{entry.theme}</Text>

          <View style={[styles.chip, { backgroundColor: theme.chipBg }]}>
            <Icon name="bookmark" size={14} color={theme.chipText} strokeWidth={1.8} />
            <Text style={[styles.chipText, { color: theme.chipText }]} numberOfLines={1}>{referenceLabel}</Text>
          </View>

          {excerpt ? <Text style={[styles.excerpt, { fontFamily: verseItalicFamily, color: theme.verse }]} numberOfLines={3}>{excerpt}</Text> : null}

          <Pressable
            onPress={openReading}
            style={[styles.cta, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
          >
            {noelDeco && <Star size={14} color={NOEL.goldSoft} />}
            {tbDeco && <Spark size={14} color={TB.champagne} />}
            <Text style={[styles.ctaText, { color: theme.onPrimary }]}>{t('read_today')}</Text>
            <Icon name="arrow-right" size={18} color={theme.onPrimary} strokeWidth={2.2} />
          </Pressable>
          {noelDeco && <Holly width={60} style={styles.cardHolly} />}
          {tbDeco && <Firework size={58} color={theme.gold} style={styles.cardFirework} />}
          {tbDeco && <Curl size={30} color={TB.coral} style={styles.cardCurl} />}
          {noelDeco && (
            <HangingBaubles
              style={styles.cardBaubles}
              items={[
                [0, 6, 16, NOEL.gold],
                [22, 0, 12, NOEL.cranberry],
              ]}
            />
          )}
        </View>

        {noelDeco && (
          <View style={{ marginTop: 22 }}>
            <StarDivider color={theme.accent} line={theme.border} />
          </View>
        )}
        {tbDeco && (
          <View style={{ marginTop: 22 }}>
            <FireworkDivider color={TB.coral} line={theme.border} />
          </View>
        )}

        {/* Salamo atolotra : un Psaume par jour, les 150 sans répétition par cycle */}
        <View style={[styles.suggHead, (noelDeco || tbDeco) && { marginTop: 18 }]}>
          {noelDeco ? (
            <Bauble size={20} color={theme.primary} />
          ) : tbDeco ? (
            <Spark size={20} color={theme.primary} />
          ) : (
            <View style={[styles.suggHeadDot, { backgroundColor: theme.primary }]}>
              <Icon name="book" size={13} color={theme.onPrimary} strokeWidth={2} />
            </View>
          )}
          <Text style={[styles.suggLabel, { color: theme.primary }]}>{t('psalm_suggestion')}</Text>
        </View>
        <Pressable
          onPress={() => router.push({ pathname: '/reading', params: { book: PSALM_BOOK, chapter: String(psalm.chapter) } })}
          style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
        >
          <View style={[styles.suggCard, { backgroundColor: theme.surface, borderColor: theme.border }, cardShadow(theme.shadow, 'md')]}>
            {noelDeco && <View style={[styles.ribbon, { backgroundColor: NOEL.red }]} pointerEvents="none" />}
            <View style={[styles.suggBadge, { backgroundColor: theme.primary }]}>
              <Text style={[styles.suggBadgeText, { color: theme.onPrimary }]}>
                {psalm.verseCount} {t('verses_lc')}
              </Text>
            </View>
            <Text style={[styles.suggTitle, { color: theme.text }]} numberOfLines={1}>
              Salamo {psalm.chapter}
            </Text>
            {psalm.preview ? (
              <Text style={[styles.suggPreview, { fontFamily: verseFamily, color: theme.verse }]} numberOfLines={2}>
                « {psalm.preview} »
              </Text>
            ) : null}
            <View style={[styles.suggPlay, { backgroundColor: theme.primary }, cardShadow(theme.primary, 'md')]}>
              <Icon name="arrow-right" size={18} color={theme.onPrimary} strokeWidth={2.2} />
            </View>
          </View>
          {noelDeco && <Bow width={52} style={styles.bow} />}
          {tbDeco && <YearTag year={year} style={styles.yearTag} />}
        </Pressable>

        {/* Proposition de chant du jour (protestant + catholique) */}
        {(suggestions.protestanta || suggestions.katolika) && (
          <>
            <View style={styles.suggHead}>
              {noelDeco ? (
                <Bauble size={20} color={theme.accent} />
              ) : tbDeco ? (
                <Firework size={22} color={theme.accent} />
              ) : (
                <View style={[styles.suggHeadDot, { backgroundColor: theme.accent }]}>
                  <Icon name="music" size={13} color={theme.onPrimary} strokeWidth={2} />
                </View>
              )}
              <Text style={[styles.suggLabel, { color: theme.accent }]}>{t(noel ? 'noel_hymns' : tb ? 'tb_hymns' : 'song_suggestion')}</Text>
            </View>
            {/* Un seul cadre ; chaque chant garde son bloc coloré (protestant / catholique). */}
            <View style={[styles.suggGroup, (noelDeco || tbDeco) && { paddingTop: 14 }, { backgroundColor: theme.surface, borderColor: theme.border }, cardShadow(theme.shadow, 'md')]}>
              {noelDeco && (
                <View style={styles.cardStripe} pointerEvents="none">
                  <CandyStripe width={winW} height={6} colors={[NOEL.pine, '#FFFFFF', NOEL.cranberry, '#FFFFFF']} />
                </View>
              )}
              {tbDeco && (
                <View style={styles.cardStripe} pointerEvents="none">
                  <ConfettiStripe width={winW} height={6} colors={[TB.indigo, TB.gold]} />
                </View>
              )}
              {([suggestions.protestanta, suggestions.katolika].filter(Boolean) as HymnSuggestion[]).map((sg) => {
                const hymn = getHymn(sg.id);
                const isProt = sg.tradition === 'protestanta';
                const gradient: [string, string] = isProt
                  ? [theme.cardTealFrom, theme.cardTealTo]
                  : [theme.cardPinkFrom, theme.cardPinkTo];
                const badgeBg = isProt ? theme.teal : theme.accent;
                return (
                  <Pressable
                    key={`${sg.id}-${sg.collectionKey}`}
                    onPress={() => router.push({ pathname: '/hymn', params: { id: sg.id, c: sg.collectionKey, p: String(sg.page) } })}
                    style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
                  >
                    <LinearGradient
                      colors={gradient}
                      start={{ x: 0.1, y: 0 }}
                      end={{ x: 0.9, y: 1 }}
                      style={styles.suggItem}
                    >
                      <View style={[styles.suggBadge, { backgroundColor: badgeBg }]}>
                        <Text style={styles.suggBadgeText}>{hymnRef(sg.tradition, sg.collectionKey, sg.page)}</Text>
                      </View>
                      <Text style={[styles.suggTitle, { color: theme.text }]} numberOfLines={1}>
                        {sg.title}
                      </Text>
                      {hymn ? (
                        <Text style={[styles.suggPreview, { fontFamily: verseFamily, color: theme.verse }]} numberOfLines={1}>
                          {stanzaPreview(hymn).split('\n')[0]}
                        </Text>
                      ) : null}
                      <View style={[styles.suggPlaySm, { backgroundColor: theme.primary }]}>
                        <Icon name="arrow-right" size={16} color={theme.onPrimary} strokeWidth={2.2} />
                      </View>
                    </LinearGradient>
                  </Pressable>
                );
              })}
              {noelDeco && <Holly width={56} style={styles.groupHolly} />}
              {tbDeco && <Curl size={40} color={TB.gold} style={styles.groupHolly} />}
            </View>
          </>
        )}

        {/* Noël : petite forêt enneigée en bas de page */}
        {noelDeco && (
          <View style={styles.forest}>
            <SnowyForest width={winW} />
          </View>
        )}
        {/* Taom-baovao : feux d'artifice au-dessus des maisons */}
        {tbDeco && (
          <View style={styles.forest}>
            <CityFireworks width={winW} color={theme.primary} />
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: SPACING.xl, paddingTop: SPACING.sm, paddingBottom: SPACING.xl },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.md },
  eyebrow: { fontFamily: FONTS.sansBold, fontSize: 12, letterSpacing: 0.4, marginBottom: 5 },
  greeting: { fontFamily: FONTS.display, fontSize: 26, lineHeight: 29 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImg: { width: '100%', height: '100%', borderRadius: 23 },
  hero: {
    marginTop: 14,
    height: 166,
    borderRadius: 28,
    overflow: 'hidden',
  },
  heroIconLeft: { position: 'absolute', top: 12, left: 16, opacity: 0.9, transform: [{ rotate: '8deg' }] },
  heroIconRight: { position: 'absolute', top: 16, right: 18, opacity: 0.85 },
  heroTitleWrap: { position: 'absolute', left: 20, right: 20, bottom: 18 },
  // Anniversaire : badge ancré à position FIXE depuis le haut du hero (sous les
  // icônes décoratives), pas depuis le bas — sur un écran étroit, le texte prend
  // plus de lignes et un ancrage bas ferait remonter le badge hors du cadre (clip
  // par overflow:hidden). Ici le badge reste toujours visible ; seul le texte
  // s'étend vers le bas, contenu par adjustsFontSizeToFit/numberOfLines.
  birthdayTitleWrap: { top: 18, bottom: 10, justifyContent: 'flex-start' },
  birthdayBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: RADII.pill,
  },
  birthdayBadgeText: { fontFamily: FONTS.sansExtra, fontSize: 10.5, letterSpacing: 0.8, color: '#4A2F12' },
  birthdayTitle: { fontFamily: FONTS.display, fontSize: 22, lineHeight: 27 },
  heroTitle: {
    fontFamily: FONTS.hand,
    fontSize: 26,
    lineHeight: 32,
    color: '#FFFDF0',
    // @ts-expect-error web textShadow for legibility over the photo
    textShadow: '0 1px 8px rgba(0,0,0,0.55)',
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  card: {
    marginTop: 18,
    borderRadius: RADII.xl,
    padding: 20,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 6,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardLabel: { fontFamily: FONTS.sansExtra, fontSize: 11, letterSpacing: 1.4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  theme: { fontFamily: FONTS.display, fontSize: 22, lineHeight: 26, marginTop: 9 },
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
  },
  chipText: { fontFamily: FONTS.sansBold, fontSize: 12 },
  excerpt: { fontFamily: FONTS.serifItalic, fontSize: 14, lineHeight: 21, marginTop: 12 },
  cta: {
    marginTop: 16,
    height: 52,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 5,
  },
  ctaText: { fontFamily: FONTS.sansExtra, fontSize: 15 },
  suggHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 28, marginBottom: 12 },
  suggHeadDot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  suggLabel: { fontFamily: FONTS.sansExtra, fontSize: 12, letterSpacing: 0.8 },
  suggCard: {
    borderRadius: RADII.xl,
    padding: 18,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
    minHeight: 96,
  },
  headerBaubles: { position: 'absolute', right: 74, top: -22 },
  avatarHolly: { position: 'absolute', left: -12, top: -12 },
  avatarFirework: { position: 'absolute', left: -14, top: -14 },
  heroFw1: { position: 'absolute', right: -22, top: -26 },
  heroFw2: { position: 'absolute', right: 134, top: 6 },
  heroFw3: { position: 'absolute', right: 112, top: 50, opacity: 0.8 },
  heroYear: {
    position: 'absolute',
    right: 22,
    top: 18,
    fontFamily: FONTS.display,
    fontSize: 40,
    lineHeight: 46,
    color: TB.champagne,
    letterSpacing: 1,
    textShadowColor: 'rgba(11,16,38,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  months: { flexDirection: 'row', gap: 3, marginTop: 8 },
  month: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  cardFirework: { position: 'absolute', right: -12, top: -20 },
  cardCurl: { position: 'absolute', right: 44, top: -12 },
  yearTag: { position: 'absolute', right: 40, top: -4 },
  countdown: {
    position: 'absolute',
    left: 16,
    top: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: RADII.pill,
  },
  countdownText: { color: '#FFFFFF', fontFamily: FONTS.sansExtra, fontSize: 11, letterSpacing: 0.4 },
  advent: {
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: RADII.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  adventLabel: { fontFamily: FONTS.sansExtra, fontSize: 11, letterSpacing: 1.2 },
  adventWeek: { fontFamily: FONTS.sansBold, fontSize: 13.5, marginTop: 2 },
  cardStripe: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 6,
    overflow: 'hidden',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
  },
  cardHolly: { position: 'absolute', right: -10, top: -16 },
  cardBaubles: { position: 'absolute', right: 58, top: 4 },
  ribbon: { position: 'absolute', top: 0, bottom: 0, right: 74, width: 12, opacity: 0.9 },
  bow: { position: 'absolute', right: 54, top: -16 },
  groupHolly: { position: 'absolute', left: -12, top: -16 },
  forest: { marginTop: 18, marginHorizontal: -SPACING.xl, marginBottom: -SPACING.xl },
  suggGroup: { borderRadius: RADII.xl, borderWidth: 1, padding: 8, gap: 8, marginBottom: 12 },
  suggItem: { borderRadius: RADII.lg, padding: 14, overflow: 'hidden', minHeight: 88 },
  suggPlaySm: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggBadge: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 10, borderRadius: RADII.pill },
  suggBadgeText: { color: '#fff', fontFamily: FONTS.sansExtra, fontSize: 10.5 },
  suggTitle: { fontFamily: FONTS.display, fontSize: 19, marginTop: 10, maxWidth: '76%' },
  suggPreview: { fontFamily: FONTS.serif, fontSize: 13, marginTop: 4, maxWidth: '76%' },
  suggPlay: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
