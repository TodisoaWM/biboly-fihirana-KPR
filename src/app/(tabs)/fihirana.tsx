import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Bauble, CandyStripe, HangingBaubles, Holly, SnowLayer, Star } from '@/components/noel/Decor';
import { ConfettiLayer, ConfettiStripe, Curl, Firework, Spark } from '@/components/taombaovao/Decor';
import { ProfileButton } from '@/components/ProfileButton';
import { Screen } from '@/components/Screen';
import {
  christmasHymns,
  COLLECTIONS,
  getHymn,
  newYearHymns,
  hymnRef,
  stanzaPreview,
  suggestChristmasHymns,
  suggestHymns,
  suggestNewYearHymns,
  type HymnSuggestion,
} from '@/data/fihirana';
import { useI18n } from '@/lib/i18n';
import { FONTS, NOEL, RADII, SPACING, TB } from '@/theme/colors';
import { cardShadow } from '@/theme/elevation';
import { useTheme } from '@/theme/ThemeProvider';

function CollectionCard({ name, count, accent, k }: { name: string; count: number; accent: string; k: string }) {
  const { theme, decorSeason } = useTheme();
  const noel = decorSeason === 'noel';
  const tb = decorSeason === 'taombaovao';
  const { t } = useI18n();
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/hymns', params: { collection: k } })}
      style={({ pressed }) => [
        styles.coll,
        { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.85 : 1 },
        cardShadow(theme.shadow, 'sm'),
      ]}
    >
      {noel && (
        <View style={styles.collStripe} pointerEvents="none">
          <CandyStripe width={420} height={5} colors={[accent, '#FFFFFF']} />
        </View>
      )}
      {tb && (
        <View style={styles.collStripe} pointerEvents="none">
          <ConfettiStripe width={420} height={5} colors={[accent, TB.gold]} />
        </View>
      )}
      <View style={[styles.collIcon, { backgroundColor: accent }]}>
        <Icon name="music" size={18} color={theme.onPrimary} strokeWidth={1.9} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.collName, { color: theme.text }]} numberOfLines={1}>{name}</Text>
        <Text style={[styles.collCount, { color: theme.textFaint }]}>{count} {t('songs_lc')}</Text>
      </View>
      <Icon name="chevron-right" size={16} color={theme.textFaint} strokeWidth={2.2} />
    </Pressable>
  );
}

function SuggestionCard({ s, gradient, badgeBg }: { s: HymnSuggestion; gradient: [string, string]; badgeBg: string }) {
  const { theme, verseFamily } = useTheme();
  const router = useRouter();
  const hymn = getHymn(s.id);

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/hymn', params: { id: s.id, c: s.collectionKey, p: String(s.page) } })}
      style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={[styles.suggest, { borderColor: theme.border }, cardShadow(theme.shadow, 'md')]}
      >
        <View style={[styles.badge, { backgroundColor: badgeBg }]}>
          <Text style={styles.badgeText} numberOfLines={1}>{hymnRef(s.tradition, s.collectionKey, s.page)}</Text>
        </View>
        <Text style={[styles.suggestTitle, { color: theme.text }]} numberOfLines={2}>
          {s.title}
        </Text>
        {hymn ? (
          <Text style={[styles.stanza, { fontFamily: verseFamily, color: theme.verse }]} numberOfLines={2}>
            {stanzaPreview(hymn)}
          </Text>
        ) : null}
        <View style={[styles.playBtn, { backgroundColor: theme.primary }, cardShadow(theme.primary, 'md')]}>
          <Icon name="arrow-right" size={20} color={theme.onPrimary} strokeWidth={2.2} />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

export default function FihiranaScreen() {
  const { theme, season, decor } = useTheme();
  const { t } = useI18n();
  const router = useRouter();

  const noel = season === 'noel';
  const tb = season === 'taombaovao';
  // Ornements seuls (le contenu de saison reste, même décorations coupées).
  const noelDeco = noel && decor;
  const tbDeco = tb && decor;
  const { width: winW } = useWindowDimensions();
  const suggestions = noel ? suggestChristmasHymns() : tb ? suggestNewYearHymns() : suggestHymns();
  // Bandeau du Nouvel An : chants du Nouvel An (FFPM 746–751) et de fin d'année (FFPM 743–745).
  const TB_FAVORITES = [746, 747, 749, 751];
  const tbChips = tb ? newYearHymns('taombaovao').filter((h) => TB_FAVORITES.includes(h.page)) : [];
  const tbEndChips = tb ? newYearHymns('famaranana').slice(0, 2) : [];
  const openHymn = (h: HymnSuggestion) =>
    router.push({ pathname: '/hymn', params: { id: h.id, c: h.collectionKey, p: String(h.page) } });
  const chip = (h: HymnSuggestion, borderColor: string, bg: string) => (
    <Pressable
      key={`${h.id}-${h.collectionKey}`}
      onPress={() => openHymn(h)}
      style={({ pressed }) => [styles.chip, { borderColor, backgroundColor: bg, opacity: pressed ? 0.8 : 1 }]}
    >
      <Text style={styles.chipText} numberOfLines={1}>
        {h.tradition === 'protestanta' ? `${h.page} · ` : ''}
        {h.title.replace(/[\s,;!]+$/, '')}
      </Text>
    </Pressable>
  );
  // Bandeau de Noël : quelques grands classiques (FFPM) + deux chants catholiques.
  const FAVORITES = [57, 58, 65, 67];
  const noelChips = noel
    ? [
        ...christmasHymns('protestanta').filter((h) => FAVORITES.includes(h.page)),
        ...christmasHymns('katolika').slice(0, 2),
      ]
    : [];

  const protestanta = COLLECTIONS.filter((c) => c.tradition === 'protestanta');
  const katolika = COLLECTIONS.filter((c) => c.tradition === 'katolika');

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: theme.text }]}>Fihirana</Text>
            {noelDeco && (
              <HangingBaubles
                style={styles.titleBaubles}
                items={[
                  [0, 14, 18, NOEL.pine],
                  [26, 30, 24, NOEL.cranberry],
                  [58, 8, 14, NOEL.gold],
                ]}
              />
            )}
            {tbDeco && <Firework size={60} color={TB.gold} style={styles.titleFirework} />}
            <Text style={[styles.subtitle, { color: theme.textMuted }]}>{t('hymns_subtitle')}</Text>
          </View>
          <Pressable
            onPress={() => router.push('/recents')}
            style={[styles.headerBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
            accessibilityLabel={t('recent_readings')}
          >
            <Icon name="bookmark" size={19} color={theme.accent} strokeWidth={1.9} />
          </Pressable>
          <ProfileButton />
        </View>

        <Pressable
          onPress={() => router.push('/search')}
          style={[styles.search, { backgroundColor: theme.surface, borderColor: theme.border }, cardShadow(theme.shadow, 'sm')]}
        >
          <Icon name="search" size={19} color={theme.textFaint} strokeWidth={2} />
          <Text style={[styles.searchPlaceholder, { color: theme.textFaint }]}>{t('search_hymn_ph')}</Text>
          {noelDeco && <Holly width={34} style={styles.searchHolly} />}
          {tbDeco && <Curl size={26} color={TB.coral} style={styles.searchHolly} />}
        </Pressable>

        {/* Noël : bandeau des chants de Noël */}
        {noel && noelChips.length > 0 && (
          <LinearGradient
            colors={['#2D5A47', NOEL.pine, NOEL.night]}
            start={{ x: 0.9, y: 0 }}
            end={{ x: 0.1, y: 1 }}
            style={styles.banner}
          >
            {decor && (
              <>
                <SnowLayer width={winW - SPACING.xl * 2} height={220} color="#FFFFFF" density={1.4} opacity={0.4} />
                <Star size={44} color={NOEL.goldSoft} style={styles.bannerStar} />
              </>
            )}
            <Text style={[styles.bannerLabel, { color: NOEL.goldSoft }]}>{t('noel_hymns')}</Text>
            <Text style={styles.bannerTitle}>{t('noel_banner')}</Text>
            <View style={styles.chips}>
              {noelChips.map((h) => chip(h, 'rgba(233,201,121,0.5)', 'rgba(18,41,31,0.6)'))}
            </View>
          </LinearGradient>
        )}

        {/* Taom-baovao : bandeau des chants du Nouvel An */}
        {tb && tbChips.length > 0 && (
          <LinearGradient
            colors={[TB.indigo2, TB.indigo, TB.night]}
            start={{ x: 0.9, y: 0 }}
            end={{ x: 0.1, y: 1 }}
            style={styles.banner}
          >
            {decor && (
              <>
                <ConfettiLayer
                  width={winW - SPACING.xl * 2}
                  height={280}
                  density={0.9}
                  opacity={0.55}
                  colors={[TB.champagne, TB.coral, TB.sky, '#FFFFFF']}
                />
                <Firework size={64} color={TB.champagne} style={styles.bannerStar} />
                <Firework size={32} color={TB.coral} style={styles.bannerFw2} />
              </>
            )}
            <Text style={[styles.bannerLabel, { color: TB.champagne }]}>{t('tb_hymns')}</Text>
            <Text style={styles.bannerTitle}>{t('tb_banner')}</Text>
            <View style={styles.chips}>
              {tbChips.map((h) => chip(h, 'rgba(240,210,138,0.55)', 'rgba(11,16,38,0.55)'))}
            </View>
            {tbEndChips.length > 0 && (
              <>
                <Text style={styles.bannerSub}>{t('tb_year_end')}</Text>
                <View style={styles.chips}>
                  {tbEndChips.map((h) => chip(h, 'rgba(240,210,138,0.55)', 'rgba(11,16,38,0.55)'))}
                </View>
              </>
            )}
          </LinearGradient>
        )}

        {/* Proposition du jour : un chant protestant + un chant catholique */}
        {(suggestions.protestanta || suggestions.katolika) && (
          <>
            <Text style={[styles.sectionLabel, { color: noel || tb ? theme.accent : theme.textFaint }]}>
              {t('song_suggestion')}
            </Text>
            {suggestions.protestanta && (
              <SuggestionCard s={suggestions.protestanta} gradient={[theme.cardTealFrom, theme.cardTealTo]} badgeBg={theme.teal} />
            )}
            {suggestions.katolika && (
              <SuggestionCard s={suggestions.katolika} gradient={[theme.cardPinkFrom, theme.cardPinkTo]} badgeBg={theme.accent} />
            )}
          </>
        )}

        <View style={styles.labelRow}>
          {noelDeco && <Bauble size={14} color={theme.teal} />}
          {tbDeco && <Spark size={14} color={theme.teal} />}
          <Text style={[styles.sectionLabel, { color: theme.textFaint }]}>{t('protestant')}</Text>
        </View>
        {protestanta.map((c) => (
          <CollectionCard key={c.key} k={c.key} name={c.name} count={c.count} accent={theme.teal} />
        ))}

        <View style={styles.labelRow}>
          {noelDeco && <Bauble size={14} color={theme.accent} />}
          {tbDeco && <Spark size={14} color={theme.accent} />}
          <Text style={[styles.sectionLabel, { color: theme.textFaint }]}>{t('catholic')}</Text>
        </View>
        {katolika.map((c) => (
          <CollectionCard key={c.key} k={c.key} name={c.name} count={c.count} accent={theme.accent} />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: SPACING.xl, paddingTop: 12, paddingBottom: SPACING.xl },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerBtn: { width: 44, height: 44, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: FONTS.display, fontSize: 29, marginTop: 6 },
  subtitle: { fontFamily: FONTS.sansSemi, fontSize: 13, marginTop: 3 },
  search: {
    marginTop: 16,
    height: 48,
    borderRadius: RADII.md,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
  },
  searchPlaceholder: { fontFamily: FONTS.sansSemi, fontSize: 14 },
  sectionLabel: { fontFamily: FONTS.sansExtra, fontSize: 11, letterSpacing: 1, marginTop: 20, marginBottom: 10 },
  suggest: { borderRadius: RADII.xl, padding: 20, overflow: 'hidden', borderWidth: 1, marginBottom: 12 },
  badge: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 10, borderRadius: RADII.pill },
  badgeText: { color: '#fff', fontFamily: FONTS.sansExtra, fontSize: 11 },
  suggestTitle: { fontFamily: FONTS.display, fontSize: 20, lineHeight: 25, marginTop: 12, maxWidth: '80%' },
  stanza: { fontFamily: FONTS.serif, fontSize: 13.5, lineHeight: 22, marginTop: 10, maxWidth: '80%' },
  playBtn: {
    position: 'absolute',
    bottom: 18,
    right: 18,
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBaubles: { position: 'absolute', left: 148, top: -18 },
  searchHolly: { position: 'absolute', left: -10, top: -12 },
  banner: { marginTop: 18, borderRadius: RADII.xl, padding: 18, overflow: 'hidden' },
  bannerStar: { position: 'absolute', right: 16, top: 12 },
  bannerFw2: { position: 'absolute', right: 74, top: 48 },
  bannerSub: { fontFamily: FONTS.sansExtra, fontSize: 10.5, letterSpacing: 1, color: '#C9CFE6', marginTop: 14, marginBottom: 8 },
  titleFirework: { position: 'absolute', left: 150, top: -14 },
  bannerLabel: { fontFamily: FONTS.sansExtra, fontSize: 11, letterSpacing: 1.2 },
  bannerTitle: { fontFamily: FONTS.display, fontSize: 19, lineHeight: 24, color: '#FFF8E6', marginTop: 6, marginBottom: 14, maxWidth: '75%' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
    borderWidth: 1,
    justifyContent: 'center',
    maxWidth: '100%',
  },
  chipText: { color: '#FFF8E6', fontFamily: FONTS.sansBold, fontSize: 12.5 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  collStripe: { position: 'absolute', left: 0, right: 0, top: 0, height: 5, overflow: 'hidden', borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  coll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  collIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  collName: { fontFamily: FONTS.sansExtra, fontSize: 15 },
  collCount: { fontFamily: FONTS.sansSemi, fontSize: 12, marginTop: 1 },
});
