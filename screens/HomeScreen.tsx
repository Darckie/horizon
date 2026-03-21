// screens/HomeScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  Animated,
  RefreshControl,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Story } from '../types/story';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const { width, height } = Dimensions.get('window');

// ─── Design Tokens ────────────────────────────────────────────────────────────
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
  purple: '#9B6EC8',
  blue: '#4A8EC2',
  pink: '#E8607A',
  yellow: '#E8B830',
  shadow: 'rgba(180,120,60,0.20)',
};

// ─── Free illustration images (Unsplash open license) ────────────────────────
const IMGS = {
  bunny:   'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=300&fit=crop',
  lion:    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=300&fit=crop',
  dolphin: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=400&h=300&fit=crop',
  moon:    'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=400&h=300&fit=crop',
};

// ─── Story Data ───────────────────────────────────────────────────────────────
type EnrichedStory = Story & {
  illustration: string;
  cardBg: string;
  accentColor: string;
};

const sampleStories: EnrichedStory[] = [
  {
    id: '1',
    title: 'The Brave Little Bunny',
    description: 'A tiny bunny discovers courage when her forest friends need her most.',
    coverImage: IMGS.bunny,
    illustration: IMGS.bunny,
    author: 'Sora Aiko',
    rating: 4.8,
    tags: ['Animals', 'Adventure'],
    readTime: '10 min',
    isNew: true,
    cardBg: '#FFE8D0',
    accentColor: C.orange,
  },
  {
    id: '2',
    title: 'Leo the Lost Lion Cub',
    description: 'Leo wanders far from home and finds that family is everywhere.',
    coverImage: IMGS.lion,
    illustration: IMGS.lion,
    author: 'Darcki M.',
    rating: 4.6,
    tags: ['Animals', 'Calming'],
    readTime: '10 min',
    isNew: false,
    cardBg: '#FFF3D0',
    accentColor: C.yellow,
  },
  {
    id: '3',
    title: 'Daisy the Dancing Dolphin',
    description: 'Daisy loves to dance in the waves and teaches a shy turtle to join in.',
    coverImage: IMGS.dolphin,
    illustration: IMGS.dolphin,
    author: 'Neo Stark',
    rating: 4.9,
    tags: ['Animals', 'Magic'],
    readTime: '8 min',
    isNew: true,
    cardBg: '#D8EEFF',
    accentColor: C.blue,
  },
  {
    id: '4',
    title: 'The Moon Rabbit',
    description: 'Under the full moon, a rabbit weaves tales that light up the night sky.',
    coverImage: IMGS.moon,
    illustration: IMGS.moon,
    author: 'Marina Vale',
    rating: 4.7,
    tags: ['Magic', 'Calming'],
    readTime: '12 min',
    isNew: false,
    cardBg: '#E8DEFF',
    accentColor: C.purple,
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────
const categories = [
  { label: 'Animals',   emoji: '🦋', bg: '#FFD4E8', selected: '#FF90BC' },
  { label: 'Adventure', emoji: '🎈', bg: '#FFE4C0', selected: '#FFA040' },
  { label: 'Magic',     emoji: '🔮', bg: '#E8D8FF', selected: '#9B6EC8' },
  { label: 'Calming',   emoji: '🌸', bg: '#D8F0E8', selected: '#5BA86C' },
  { label: 'Ocean',     emoji: '🐬', bg: '#D0ECFF', selected: '#4A8EC2' },
];

// ─── Story Row Card ───────────────────────────────────────────────────────────
function StoryRowCard({ item, onPress }: { item: EnrichedStory; onPress: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;
  const onIn  = () => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 30 }).start();
  const onOut = () => Animated.spring(scale, { toValue: 1,    useNativeDriver: true, speed: 30 }).start();

  return (
    <Animated.View style={[S.rowCard, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={onIn}
        onPressOut={onOut}
        style={S.rowInner}
      >
        {/* Illustration thumbnail */}
        <View style={[S.rowThumb, { backgroundColor: item.cardBg }]}>
          <Image source={{ uri: item.illustration }} style={S.rowThumbImg} resizeMode="cover" />
          <LinearGradient
            colors={['transparent', item.cardBg + 'BB']}
            style={StyleSheet.absoluteFillObject}
          />
        </View>

        {/* Text info */}
        <View style={S.rowInfo}>
          <View style={S.rowTopRow}>
            <View style={[S.chip, { backgroundColor: item.accentColor + '20' }]}>
              <Text style={[S.chipTxt, { color: item.accentColor }]}>{item.tags?.[0] ?? 'Story'}</Text>
            </View>
            {item.isNew && (
              <View style={S.newChip}>
                <Text style={S.newChipTxt}>NEW</Text>
              </View>
            )}
          </View>
          <Text style={S.rowTitle} numberOfLines={2}>{item.title}</Text>
          <View style={S.rowMeta}>
            <Icon name="clock-outline" size={13} color={C.textLight} />
            <Text style={S.rowTime}>{item.readTime}</Text>
          </View>
        </View>

        {/* Play button */}
        <View style={[S.playBtn, { backgroundColor: item.accentColor }]}>
          <Icon name="play" size={20} color="white" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Featured Horizontal Card ─────────────────────────────────────────────────
function FeaturedCard({ item, onPress }: { item: EnrichedStory; onPress: () => void }) {
  return (
    <TouchableOpacity style={[S.featCard, { backgroundColor: item.cardBg }]} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: item.illustration }} style={S.featImg} resizeMode="cover" />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.56)']} style={S.featGrad}>
        <Text style={S.featTitle} numberOfLines={2}>{item.title}</Text>
        <View style={S.featMeta}>
          <Icon name="clock-outline" size={12} color="rgba(255,255,255,0.85)" />
          <Text style={S.featTime}>{item.readTime}</Text>
        </View>
      </LinearGradient>
      {/* Floating play */}
      <View style={[S.featPlay, { backgroundColor: item.accentColor }]}>
        <Icon name="play" size={20} color="white" />
      </View>
    </TouchableOpacity>
  );
}

// ─── Category Bubble ──────────────────────────────────────────────────────────
function CatBubble({ cat, active, onPress }: { cat: typeof categories[0]; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={S.catWrap} onPress={onPress} activeOpacity={0.82}>
      <View style={[S.catBubble, { backgroundColor: active ? cat.selected : cat.bg },
        active && S.catBubbleActive]}>
        <Text style={S.catEmoji}>{cat.emoji}</Text>
      </View>
      <Text style={[S.catLabel, active && { color: C.text, fontWeight: '700' }]}>{cat.label}</Text>
    </TouchableOpacity>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const navigation   = useNavigation<NavProp>();
  const [query, setQuery]   = useState('');
  const [selCat, setSelCat] = useState('Animals');
  const [refreshing, setRefreshing] = useState(false);
  const [focused, setFocused] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({ inputRange: [0, 90], outputRange: [0, 1], extrapolate: 'clamp' });

  const filtered = selCat === 'All'
    ? sampleStories
    : sampleStories.filter(s => (s.tags ?? []).includes(selCat));

  const renderHeader = () => (
    <View>
      {/* ── Greeting ── */}
      <View style={S.greetRow}>
        <View style={S.greetLeft}>
          <LinearGradient colors={['#FFD080', C.orange]} style={S.avatar}>
            <Text style={{ fontSize: 26 }}>🐥</Text>
          </LinearGradient>
          <View>
            <Text style={S.greetSub}>Welcome back</Text>
            <Text style={S.greetName}>Emma!</Text>
          </View>
        </View>
        <TouchableOpacity style={S.iconBtn}>
          <Icon name="bell-outline" size={22} color={C.text} />
          <View style={S.bellDot} />
        </TouchableOpacity>
      </View>

      {/* ── Search ── */}
      <View style={[S.searchWrap, focused && S.searchFocused]}>
        <Icon name="magnify" size={20} color={focused ? C.orange : C.textLight} style={{ marginRight: 10 }} />
        <TextInput
          style={S.searchInput}
          placeholder="Search for a story"
          placeholderTextColor={C.textLight}
          value={query}
          onChangeText={setQuery}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          selectionColor={C.orange}
        />
        <TouchableOpacity style={S.micBtn}>
          <Icon name="microphone" size={17} color="white" />
        </TouchableOpacity>
      </View>

      {/* ── Categories ── */}
      <Text style={S.sectionHead}>Story Categories</Text>
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 4 }}
        style={{ marginBottom: 28 }}
      >
        {categories.map(cat => (
          <CatBubble key={cat.label} cat={cat} active={selCat === cat.label} onPress={() => setSelCat(cat.label)} />
        ))}
      </ScrollView>

      {/* ── Recommended (horizontal) ── */}
      <View style={S.sectionRow}>
        <Text style={[S.sectionHead, { marginBottom: 0, paddingHorizontal: 20 }]}>Recommended</Text>
        <Text style={S.seeAll}>See all</Text>
      </View>
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 20, paddingRight: 8, paddingBottom: 4 }}
        style={{ marginTop: 14, marginBottom: 28 }}
      >
        {sampleStories.map(s => (
          <FeaturedCard key={s.id} item={s} onPress={() => navigation.navigate('StoryDetail', { storyId: s.id })} />
        ))}
      </ScrollView>

      {/* ── Section heading ── */}
      <View style={S.sectionRow}>
        <Text style={[S.sectionHead, { marginBottom: 0, paddingHorizontal: 20 }]}>
          {selCat} Stories
        </Text>
        <Text style={S.seeAll}>See all</Text>
      </View>
      <View style={{ height: 16 }} />
    </View>
  );

  return (
    <View style={S.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Background decorative orbs */}
      <View style={S.orb1} pointerEvents="none" />
      <View style={S.orb2} pointerEvents="none" />
      <View style={S.orb3} pointerEvents="none" />

      {/* Sticky blur bar */}
      <Animated.View style={[S.stickyBar, { opacity: headerOpacity }]}>
        <BlurView intensity={55} tint="light" style={StyleSheet.absoluteFillObject} />
        <View style={S.stickyInner}>
          <Text style={S.stickyTitle}>StoryTime 📚</Text>
          <TouchableOpacity style={S.iconBtn}>
            <Icon name="bell-outline" size={22} color={C.text} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Main list */}
      <Animated.FlatList
        data={filtered.length ? filtered : sampleStories}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <StoryRowCard item={item} onPress={() => navigation.navigate('StoryDetail', { storyId: item.id })} />
        )}
        ListHeaderComponent={renderHeader}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1500); }} tintColor={C.orange} colors={[C.orange]} />}
        contentContainerStyle={{ paddingTop: 0, paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingVertical: 60, gap: 12 }}>
            <Text style={{ fontSize: 48 }}>📖</Text>
            <Text style={{ fontSize: 16, color: C.textLight, fontWeight: '700' }}>No stories yet!</Text>
          </View>
        }
      />

      {/* Bottom Nav */}
      <View style={S.bottomNav}>
        <BlurView intensity={70} tint="light" style={StyleSheet.absoluteFillObject} />
        {[
          { icon: 'home-variant',  active: true },
          { icon: 'playlist-play', active: false },
          { icon: 'magnify',       active: false },
          { icon: 'cog-outline',   active: false },
        ].map((n, i) => (
          <TouchableOpacity key={i} style={S.navItem}>
            <Icon name={n.icon as React.ComponentProps<typeof Icon>['name']} size={26} color={n.active ? C.orange : C.textLight} />
            {n.active && <View style={S.navDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const SAFE_TOP = (StatusBar.currentHeight || 44);

const S = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },

  // BG orbs
  orb1: { position: 'absolute', top: -90, right: -90, width: 250, height: 250, borderRadius: 125, backgroundColor: C.orangePale, opacity: 0.55 },
  orb2: { position: 'absolute', top: height * 0.38, left: -65, width: 190, height: 190, borderRadius: 95, backgroundColor: '#D8F0E8', opacity: 0.5 },
  orb3: { position: 'absolute', bottom: height * 0.18, right: -55, width: 170, height: 170, borderRadius: 85, backgroundColor: '#E4D8FF', opacity: 0.45 },

  // Sticky bar
  stickyBar: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 200,
    height: SAFE_TOP + 52, paddingTop: SAFE_TOP,
    borderBottomWidth: 1, borderBottomColor: 'rgba(200,180,150,0.2)',
  },
  stickyInner: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  stickyTitle: { fontSize: 20, fontWeight: '800', color: C.text, letterSpacing: -0.3 },

  // Greeting
  greetRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: SAFE_TOP + 16, marginBottom: 20,
  },
  greetLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 52, height: 52, borderRadius: 26,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.35, shadowRadius: 10, elevation: 8,
  },
  greetSub: { fontSize: 12, color: C.textLight, fontWeight: '500', letterSpacing: 0.1 },
  greetName: { fontSize: 24, fontWeight: '800', color: C.text, letterSpacing: -0.4 },
  iconBtn: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.surface,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.14, shadowRadius: 10, elevation: 5,
  },
  bellDot: { position: 'absolute', top: 9, right: 9, width: 9, height: 9, borderRadius: 5, backgroundColor: C.orange, borderWidth: 1.5, borderColor: C.surface },

  // Search
  searchWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.surface, marginHorizontal: 20, borderRadius: 18,
    paddingHorizontal: 16, paddingVertical: 13, marginBottom: 28,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.14, shadowRadius: 16, elevation: 7,
    borderWidth: 1.5, borderColor: 'transparent',
  },
  searchFocused: { borderColor: C.orange, shadowColor: C.orange, shadowOpacity: 0.22 },
  searchInput: { flex: 1, fontSize: 15, color: C.text, fontWeight: '500' },
  micBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: C.orange,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.42, shadowRadius: 8, elevation: 6,
  },

  // Section
  sectionHead: { fontSize: 18, fontWeight: '800', color: C.text, letterSpacing: -0.2, paddingHorizontal: 20, marginBottom: 16 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  seeAll: { fontSize: 14, fontWeight: '600', color: C.orange, paddingHorizontal: 20 },

  // Category
  catWrap: { alignItems: 'center', marginRight: 18, width: 68 },
  catBubble: {
    width: 64, height: 64, borderRadius: 32,
    justifyContent: 'center', alignItems: 'center', marginBottom: 8,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.14, shadowRadius: 10, elevation: 5,
  },
  catBubbleActive: { shadowOpacity: 0.32, shadowRadius: 14, elevation: 9 },
  catEmoji: { fontSize: 28 },
  catLabel: { fontSize: 12, fontWeight: '600', color: C.textMed, textAlign: 'center' },

  // Featured horizontal card
  featCard: {
    width: 200, height: 152, borderRadius: 22, marginRight: 14,
    overflow: 'hidden',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.24, shadowRadius: 18, elevation: 12,
  },
  featImg: { ...StyleSheet.absoluteFillObject, borderRadius: 22 },
  featGrad: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end', padding: 14, borderRadius: 22 },
  featTitle: { fontSize: 15, fontWeight: '800', color: 'white', letterSpacing: -0.2, marginBottom: 4, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 5 },
  featMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  featTime: { fontSize: 11, color: 'rgba(255,255,255,0.85)', fontWeight: '600', marginLeft: 3 },
  featPlay: {
    position: 'absolute', bottom: 14, right: 14,
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.28, shadowRadius: 8, elevation: 8,
  },

  // Row card
  rowCard: {
    marginHorizontal: 20, marginBottom: 14, borderRadius: 22,
    backgroundColor: C.surface,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.20, shadowRadius: 20, elevation: 10,
  },
  rowInner: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 14 },
  rowThumb: { width: 112, height: 90, borderRadius: 16, overflow: 'hidden' },
  rowThumbImg: { width: '100%', height: '100%' },
  rowInfo: { flex: 1, gap: 6 },
  rowTopRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chip: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  chipTxt: { fontSize: 11, fontWeight: '700', letterSpacing: 0.2 },
  newChip: { backgroundColor: '#FF4560', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  newChipTxt: { fontSize: 10, fontWeight: '800', color: 'white', letterSpacing: 0.5 },
  rowTitle: { fontSize: 15, fontWeight: '800', color: C.text, letterSpacing: -0.2, lineHeight: 20 },
  rowMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowTime: { fontSize: 12, color: C.textLight, fontWeight: '600', marginLeft: 3 },
  playBtn: {
    width: 50, height: 50, borderRadius: 25,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.38, shadowRadius: 10, elevation: 9,
  },

  // Bottom nav
  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 82,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around',
    borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden',
    borderTopWidth: 1, borderTopColor: 'rgba(200,180,150,0.18)',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.12, shadowRadius: 16, elevation: 20,
  },
  navItem: { alignItems: 'center', justifyContent: 'center', width: 56, height: 56 },
  navDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: C.orange, marginTop: 3 },
});