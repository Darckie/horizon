// screens/DashboardScreen.tsx
import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Animated,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;

const { width, height } = Dimensions.get('window');

// ─── Design Tokens (shared with entire app) ───────────────────────────────────
const C = {
  bg: '#F5F0E8',
  surface: '#FFFDF8',
  orange: '#F07830',
  orangeLight: '#F89560',
  orangePale: '#FEE8D8',
  text: '#1C1410',
  textMed: '#6B5744',
  textLight: '#A8917E',
  green: '#5BA86C',
  greenPale: '#D8F0E4',
  purple: '#9B6EC8',
  purplePale: '#EDE0FF',
  blue: '#4A8EC2',
  bluePale: '#D8EEFF',
  yellow: '#E8B830',
  yellowPale: '#FFF3D0',
  pink: '#E8607A',
  pinkPale: '#FFE0E8',
  shadow: 'rgba(180,120,60,0.18)',
};

const SAFE = StatusBar.currentHeight || 44;

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  emoji, label, value, bg, color,
}: { emoji: string; label: string; value: string | number; bg: string; color: string }) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={[S.statCard, { backgroundColor: bg, transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={() => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true, speed: 30 }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start()}
        style={S.statCardInner}
      >
        <Text style={S.statEmoji}>{emoji}</Text>
        <Text style={[S.statValue, { color }]}>{value}</Text>
        <Text style={S.statLabel}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Action Card ──────────────────────────────────────────────────────────────
function ActionCard({
  emoji, title, subtitle, bg, accent, onPress,
}: { emoji: string; title: string; subtitle: string; bg: readonly [string, string, ...string[]]; accent: string; onPress: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={[S.actionCard, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 28 }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 28 }).start()}
      >
        <LinearGradient colors={bg} style={S.actionGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={S.actionLeft}>
            <Text style={S.actionEmoji}>{emoji}</Text>
            <View>
              <Text style={S.actionTitle}>{title}</Text>
              <Text style={S.actionSubtitle}>{subtitle}</Text>
            </View>
          </View>
          <View style={[S.actionArrow, { backgroundColor: accent }]}>
            <Icon name="arrow-right" size={18} color="white" />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Recent Story Row ─────────────────────────────────────────────────────────
function RecentStoryRow({
  emoji, title, tag, tagColor, time,
}: { emoji: string; title: string; tag: string; tagColor: string; time: string }) {
  return (
    <TouchableOpacity style={S.recentRow} activeOpacity={0.84}>
      <View style={[S.recentIcon, { backgroundColor: tagColor + '20' }]}>
        <Text style={{ fontSize: 22 }}>{emoji}</Text>
      </View>
      <View style={S.recentInfo}>
        <Text style={S.recentTitle}>{title}</Text>
        <View style={S.recentMeta}>
          <View style={[S.recentTag, { backgroundColor: tagColor + '18' }]}>
            <Text style={[S.recentTagTxt, { color: tagColor }]}>{tag}</Text>
          </View>
          <Icon name="clock-outline" size={12} color={C.textLight} style={{ marginLeft: 8 }} />
          <Text style={S.recentTime}>{time}</Text>
        </View>
      </View>
      <TouchableOpacity style={S.recentMore}>
        <Icon name="dots-vertical" size={18} color={C.textLight} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function DashboardScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={S.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* BG orbs */}
      <View style={S.orb1} pointerEvents="none" />
      <View style={S.orb2} pointerEvents="none" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
      >
        {/* ── Header ── */}
        <View style={S.header}>
          <View>
            <Text style={S.headerEye}>MY SPACE ✦</Text>
            <Text style={S.headerTitle}>Dashboard</Text>
          </View>
          <TouchableOpacity style={S.headerIcon}>
            <Icon name="bell-outline" size={22} color={C.text} />
            <View style={S.headerDot} />
          </TouchableOpacity>
        </View>

        {/* ── Profile banner ── */}
        <View style={S.profileBanner}>
          <LinearGradient colors={['#FFE4C0', '#FFD4A0']} style={S.profileGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            <View style={S.profileLeft}>
              <LinearGradient colors={['#FFD080', C.orange]} style={S.profileAvatar}>
                <Text style={{ fontSize: 28 }}>🐥</Text>
              </LinearGradient>
              <View>
                <Text style={S.profileName}>Emma</Text>
                <View style={S.profileBadge}>
                  <Icon name="star-four-points" size={11} color={C.orange} />
                  <Text style={S.profileBadgeTxt}>Story Author</Text>
                </View>
              </View>
            </View>
            <View style={S.profileStreak}>
              <Text style={{ fontSize: 24 }}>🔥</Text>
              <Text style={S.profileStreakNum}>5</Text>
              <Text style={S.profileStreakLbl}>day streak</Text>
            </View>
          </LinearGradient>
        </View>

        {/* ── Stats row ── */}
        <View style={S.statsRow}>
          <StatCard emoji="📖" label="Read"    value={24} bg={C.bluePale}   color={C.blue}   />
          <StatCard emoji="❤️"  label="Liked"   value={12} bg={C.pinkPale}  color={C.pink}   />
          <StatCard emoji="✍️"  label="Written" value={3}  bg={C.greenPale} color={C.green}  />
          <StatCard emoji="🔖" label="Saved"   value={8}  bg={C.purplePale} color={C.purple} />
        </View>

        {/* ── Quick actions ── */}
        <Text style={S.secHead}>Quick Actions</Text>
        <View style={S.actionsWrap}>
          <ActionCard
            emoji="✍️"
            title="Create Story"
            subtitle="Write something new"
            bg={[C.orangePale, '#FFD4A8']}
            accent={C.orange}
            onPress={() => navigation.navigate('CreateStory')}
          />
          <ActionCard
            emoji="📚"
            title="My Stories"
            subtitle="View & manage your work"
            bg={[C.purplePale, '#DDD0FF']}
            accent={C.purple}
            onPress={() => {}}
          />
          <ActionCard
            emoji="⭐"
            title="Top Rated"
            subtitle="Discover what readers love"
            bg={[C.yellowPale, '#FFEAAA']}
            accent={C.yellow}
            onPress={() => {}}
          />
          <ActionCard
            emoji="🎯"
            title="Reading Goals"
            subtitle="Track your progress"
            bg={[C.greenPale, '#C8ECD8']}
            accent={C.green}
            onPress={() => {}}
          />
        </View>

        {/* ── Recent stories ── */}
        <View style={S.secRow}>
          <Text style={S.secHead}>Recent Stories</Text>
          <TouchableOpacity><Text style={S.seeAll}>See all</Text></TouchableOpacity>
        </View>
        <View style={S.recentWrap}>
          <RecentStoryRow emoji="🐰" title="The Brave Little Bunny" tag="Animals"   tagColor={C.orange} time="10 min" />
          <RecentStoryRow emoji="🌙" title="The Moon Rabbit"        tag="Magic"     tagColor={C.purple} time="12 min" />
          <RecentStoryRow emoji="🐬" title="Daisy the Dancing Dolphin" tag="Ocean"  tagColor={C.blue}   time="8 min"  />
        </View>

        {/* ── Bottom CTA ── */}
        <TouchableOpacity
          style={S.ctaBtn}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('CreateStory')}
        >
          <LinearGradient colors={[C.orange, '#D05A18']} style={S.ctaGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={{ fontSize: 22 }}>✦</Text>
            <Text style={S.ctaTxt}>Start Writing a New Story</Text>
            <Icon name="arrow-right" size={20} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },

  orb1: { position: 'absolute', top: -80, right: -80, width: 220, height: 220, borderRadius: 110, backgroundColor: C.orangePale, opacity: 0.6 },
  orb2: { position: 'absolute', top: height * 0.45, left: -70, width: 200, height: 200, borderRadius: 100, backgroundColor: C.purplePale, opacity: 0.45 },

  // Header
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingHorizontal: 20, paddingTop: SAFE + 20, marginBottom: 20,
  },
  headerEye: { fontSize: 11, color: C.textLight, fontWeight: '700', letterSpacing: 1.5, marginBottom: 4 },
  headerTitle: { fontSize: 32, fontWeight: '900', color: C.text, letterSpacing: -0.5 },
  headerIcon: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.surface,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.14, shadowRadius: 10, elevation: 5,
  },
  headerDot: { position: 'absolute', top: 9, right: 9, width: 9, height: 9, borderRadius: 5, backgroundColor: C.orange, borderWidth: 1.5, borderColor: C.surface },

  // Profile
  profileBanner: {
    marginHorizontal: 20, borderRadius: 24, marginBottom: 24,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.18, shadowRadius: 18, elevation: 10,
    overflow: 'hidden',
  },
  profileGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  profileLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  profileAvatar: {
    width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  profileName: { fontSize: 20, fontWeight: '800', color: C.text, letterSpacing: -0.3 },
  profileBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  profileBadgeTxt: { fontSize: 12, fontWeight: '600', color: C.orange },
  profileStreak: { alignItems: 'center', gap: 2 },
  profileStreakNum: { fontSize: 22, fontWeight: '900', color: C.text, lineHeight: 24 },
  profileStreakLbl: { fontSize: 11, fontWeight: '600', color: C.textLight },

  // Stats
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 28 },
  statCard: {
    width: (width - 56) / 4, borderRadius: 18,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 6,
    overflow: 'hidden',
  },
  statCardInner: { alignItems: 'center', paddingVertical: 14, paddingHorizontal: 4 },
  statEmoji: { fontSize: 22, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '900', letterSpacing: -0.3 },
  statLabel: { fontSize: 10, fontWeight: '700', color: C.textLight, letterSpacing: 0.2, textTransform: 'uppercase', marginTop: 2 },

  // Section
  secHead: { fontSize: 18, fontWeight: '800', color: C.text, letterSpacing: -0.2, paddingHorizontal: 20, marginBottom: 14 },
  secRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  seeAll: { fontSize: 14, fontWeight: '600', color: C.orange, paddingHorizontal: 20 },

  // Action cards
  actionsWrap: { paddingHorizontal: 20, gap: 12, marginBottom: 28 },
  actionCard: {
    borderRadius: 20, overflow: 'hidden',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.14, shadowRadius: 14, elevation: 7,
  },
  actionGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18, paddingHorizontal: 18 },
  actionLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  actionEmoji: { fontSize: 28 },
  actionTitle: { fontSize: 16, fontWeight: '800', color: C.text, letterSpacing: -0.2 },
  actionSubtitle: { fontSize: 12, fontWeight: '500', color: C.textMed, marginTop: 2 },
  actionArrow: {
    width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.2)', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 6, elevation: 4,
  },

  // Recent
  recentWrap: { marginHorizontal: 20, marginTop: 4, marginBottom: 24, backgroundColor: C.surface, borderRadius: 22, overflow: 'hidden', shadowColor: C.shadow, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 14, elevation: 6 },
  recentRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(180,150,110,0.10)' },
  recentIcon: { width: 46, height: 46, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  recentInfo: { flex: 1 },
  recentTitle: { fontSize: 14, fontWeight: '700', color: C.text, letterSpacing: -0.1, marginBottom: 5 },
  recentMeta: { flexDirection: 'row', alignItems: 'center' },
  recentTag: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  recentTagTxt: { fontSize: 11, fontWeight: '700' },
  recentTime: { fontSize: 12, color: C.textLight, fontWeight: '500', marginLeft: 4 },
  recentMore: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },

  // CTA
  ctaBtn: {
    marginHorizontal: 20, borderRadius: 22, overflow: 'hidden',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 18, elevation: 12,
  },
  ctaGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 18 },
  ctaTxt: { fontSize: 16, fontWeight: '800', color: 'white', letterSpacing: -0.2 },
});