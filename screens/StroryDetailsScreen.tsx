// screens/StoryDetailScreen.tsx
import React, { useState, useRef } from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  View,
  StatusBar,
  Animated,
  TouchableOpacity,
  Dimensions,
  Share,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Story } from '../types/story';

type Route = RouteProp<RootStackParamList, 'StoryDetail'>;
const { width, height } = Dimensions.get('window');

const C = {
  bg: '#F5F0E8',
  surface: '#FFFDF8',
  orange: '#F07830',
  orangeLight: '#F89560',
  orangePale: '#FEE8D8',
  text: '#1C1410',
  textMed: '#6B5744',
  textLight: '#A8917E',
  purple: '#9B6EC8',
  blue: '#4A8EC2',
  yellow: '#E8B830',
  shadow: 'rgba(180,120,60,0.22)',
};

const IMGS = {
  bunny:   'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&h=500&fit=crop',
  lion:    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&h=500&fit=crop',
  dolphin: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=600&h=500&fit=crop',
  moon:    'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=600&h=500&fit=crop',
};

type FullStory = Story & {
  fullContent: string;
  chapters: string[];
  illustration: string;
  cardBg: string[];
  accentColor: string;
};

const mockStories: Record<string, FullStory> = {
  '1': {
    id: '1', title: 'Daisy the Dancing Dolphin',
    description: 'Daisy was a playful dolphin who loved to dance in the waves.',
    coverImage: IMGS.dolphin, illustration: IMGS.dolphin,
    author: 'Mostafizur', rating: 4.9, tags: ['Animals', 'Magic'],
    readTime: '8 min', isNew: true,
    cardBg: ['#D8EEFF', '#B8DAFF'], accentColor: C.blue,
    fullContent: `Daisy was a playful dolphin who loved to dance in the waves. While other dolphins raced and leaped, Daisy twirled and spun, creating beautiful water spirals. One day, a shy sea turtle named Tilly watched from afar, too nervous to join the others.\n\nNoticing Tilly, Daisy swam over and invited her to dance. At first, Tilly was hesitant, but Daisy's cheerful flips and spins made her giggle. Soon, Tilly was swaying alongside her new friend as creatures gathered to watch.\n\nFrom that day on, Daisy and Tilly danced together every morning, showing the ocean that friendship can turn even the shiest heart into a dancer.`,
    chapters: ['The Dancing Wave', 'Tilly Watches', 'First Steps', 'Friends Forever'],
  },
  '2': {
    id: '2', title: 'Leo the Lost Lion Cub',
    description: 'Leo wanders far from home and finds that family is everywhere.',
    coverImage: IMGS.lion, illustration: IMGS.lion,
    author: 'Darcki M.', rating: 4.6, tags: ['Animals', 'Calming'],
    readTime: '10 min', isNew: false,
    cardBg: ['#FFF3D0', '#FFE4A0'], accentColor: C.yellow,
    fullContent: `Leo was the bravest lion cub in the savannah, or so he liked to think. One golden afternoon, chasing a butterfly, he strayed further than he had ever gone before.\n\nAs the sun dipped low, the grass looked the same in every direction. Leo sat and let out a soft roar—too small to echo. A family of meerkats popped up nearby, then a wise old elephant lumbered over.\n\nWhen Leo finally found his pride the next morning, he realised that the savannah was full of family he had never met.`,
    chapters: ['The Butterfly Chase', 'Lost in the Grass', 'New Friends', 'Coming Home'],
  },
  '3': {
    id: '3', title: 'Daisy the Dancing Dolphin',
    description: 'Daisy was a playful dolphin who loved to dance in the waves.',
    coverImage: IMGS.dolphin, illustration: IMGS.dolphin,
    author: 'Neo Stark', rating: 4.9, tags: ['Animals', 'Magic'],
    readTime: '8 min', isNew: true,
    cardBg: ['#D8EEFF', '#B8DAFF'], accentColor: C.blue,
    fullContent: `Daisy was a playful dolphin who loved to dance in the waves. See story 1 for full content.`,
    chapters: ['The Dancing Wave', 'Tilly Watches', 'First Steps', 'Friends Forever'],
  },
  '4': {
    id: '4', title: 'The Moon Rabbit',
    description: 'Under the full moon, a rabbit weaves tales that light up the night sky.',
    coverImage: IMGS.moon, illustration: IMGS.moon,
    author: 'Marina Vale', rating: 4.7, tags: ['Magic', 'Calming'],
    readTime: '12 min', isNew: false,
    cardBg: ['#E8DEFF', '#D0C0FF'], accentColor: C.purple,
    fullContent: `High above the world, perched on the silver face of the moon, lived a small white rabbit named Lumi. Every night, while the world slept, Lumi would weave stories from moonbeams and stardust, sending them drifting down as dreams.\n\nChildren everywhere woke with adventures in their hearts—dragons they had tamed, oceans they had crossed. They never knew where the dreams came from.\n\nOne child, Yuki, stayed awake long enough to catch a moonbeam with her hand. In its glow she saw Lumi waving, and smiled.`,
    chapters: ['Lumi on the Moon', 'Weaving Dreams', 'Yuki Stays Awake', 'The Silver Gift'],
  },
};

function ProgressBar({ color }: { color: string }) {
  const prog = useRef(new Animated.Value(0.32)).current;
  return (
    <View style={D.progTrack}>
      <Animated.View style={[D.progFill, {
        backgroundColor: color,
        width: prog.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
      }]} />
      <Animated.View style={[D.progThumb, {
        backgroundColor: color,
        left: prog.interpolate({ inputRange: [0, 1], outputRange: ['0%', '95%'] }),
      }]} />
    </View>
  );
}

function ChapterRow({ idx, title, color }: { idx: number; title: string; color: string }) {
  return (
    <TouchableOpacity style={D.chRow} activeOpacity={0.82}>
      <View style={[D.chNum, { backgroundColor: color + '20' }]}>
        <Text style={[D.chNumTxt, { color }]}>{idx + 1}</Text>
      </View>
      <Text style={D.chTitle}>{title}</Text>
      <Icon name="chevron-right" size={20} color={C.textLight} />
    </TouchableOpacity>
  );
}

function RelatedCard({ item }: { item: FullStory }) {
  return (
    <TouchableOpacity style={[D.relCard, { backgroundColor: item.cardBg[0] }]} activeOpacity={0.88}>
      <Image source={{ uri: item.illustration }} style={D.relImg} resizeMode="cover" />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.52)']} style={D.relGrad}>
        <Text style={D.relTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={D.relAuthor}>{item.author}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function StoryDetailScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation();
  const { storyId } = route.params;
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);
  const [playing, setPlaying] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const story = mockStories[storyId] ?? mockStories['1'];
  const ac = story.accentColor;

  const headerOp = scrollY.interpolate({ inputRange: [0, 220], outputRange: [0, 1], extrapolate: 'clamp' });
  const imgScale = scrollY.interpolate({ inputRange: [-80, 0, 120], outputRange: [1.14, 1, 0.9], extrapolate: 'clamp' });
  const imgOp    = scrollY.interpolate({ inputRange: [0, 260], outputRange: [1, 0.38], extrapolate: 'clamp' });

  return (
    <View style={D.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Animated sticky title bar */}
      <Animated.View style={[D.topBar, { opacity: headerOp }]}>
        <BlurView intensity={55} tint="light" style={StyleSheet.absoluteFillObject} />
        <TouchableOpacity style={D.iconCircle} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={22} color={C.text} />
        </TouchableOpacity>
        <Text style={D.topBarTitle} numberOfLines={1}>{story.title}</Text>
        <TouchableOpacity style={D.iconCircle}>
          <Icon name="tune-variant" size={22} color={C.text} />
        </TouchableOpacity>
      </Animated.View>

      {/* Always-visible back */}
      <TouchableOpacity style={D.fixedBack} onPress={() => navigation.goBack()}>
        <BlurView intensity={45} tint="light" style={StyleSheet.absoluteFillObject} />
        <Icon name="arrow-left" size={22} color={C.text} />
      </TouchableOpacity>

      {/* Always-visible tune */}
      <TouchableOpacity style={D.fixedTune}>
        <BlurView intensity={45} tint="light" style={StyleSheet.absoluteFillObject} />
        <Icon name="tune-variant" size={22} color={C.text} />
      </TouchableOpacity>

      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
      >
        {/* Hero */}
        <Animated.View style={[D.hero, { transform: [{ scale: imgScale }], opacity: imgOp }]}>
          <Image source={{ uri: story.illustration }} style={D.heroImg} resizeMode="cover" />
          {/* Sparkle overlays */}
          <LinearGradient colors={['rgba(0,0,0,0.15)', 'transparent', story.cardBg[0]]} style={D.heroGrad} />
          <Text style={[D.sparkle, { top: 80, left: 30, fontSize: 18 }]}>✦</Text>
          <Text style={[D.sparkle, { top: 60, right: 50, fontSize: 14 }]}>✦</Text>
          <Text style={[D.sparkle, { top: 110, right: 30, fontSize: 22 }]}>✦</Text>
          <Text style={[D.sparkle, { top: 50, left: 90, fontSize: 12 }]}>✦</Text>
        </Animated.View>

        {/* Main content */}
        <View style={D.sheet}>
          {/* Tag pill */}
          <View style={[D.tagPill, { backgroundColor: ac + '1A' }]}>
            <Text style={{ fontSize: 16 }}>🦋</Text>
            <Text style={[D.tagPillTxt, { color: ac }]}>{story.tags?.[0] ?? 'Story'}</Text>
          </View>

          {/* Title */}
          <Text style={D.title}>{story.title}</Text>
          <Text style={D.byLine}>by {story.author}</Text>

          {/* Reading box */}
          <View style={[D.readBox, { backgroundColor: story.cardBg[0] + '55' }]}>
            <Text style={D.readText}>{story.fullContent}</Text>
            <LinearGradient colors={['transparent', story.cardBg[0]]} style={D.readFade} pointerEvents="none" />
            <View style={[D.readingBadge, { borderColor: ac + '50' }]}>
              <Text style={[D.readingBadgeTxt, { color: ac }]}>Reading</Text>
              <Icon name="book-open-outline" size={13} color={ac} />
            </View>
          </View>

          {/* Progress */}
          <View style={D.progRow}>
            <Text style={D.progTime}>10:00</Text>
            <View style={{ flex: 1, marginHorizontal: 14 }}>
              <ProgressBar color={ac} />
            </View>
            <Text style={D.progTime}>05:00</Text>
          </View>

          {/* Controls */}
          <View style={D.controls}>
            {[
              { icon: 'skip-previous', size: 26 },
              { icon: 'replay-10',     size: 24 },
              { icon: playing ? 'pause' : 'play', size: 28, big: true, onPress: () => setPlaying(!playing) },
              { icon: 'fast-forward-10', size: 24 },
              { icon: 'skip-next',     size: 26 },
            ].map((btn, i) =>
              btn.big ? (
                <TouchableOpacity key={i} style={[D.bigPlayBtn, { backgroundColor: ac, shadowColor: ac }]} onPress={btn.onPress}>
                  <Icon name={btn.icon as React.ComponentProps<typeof Icon>['name']} size={btn.size} color="white" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity key={i} style={D.ctrlBtn} onPress={btn.onPress}>
                  <Icon name={btn.icon as React.ComponentProps<typeof Icon>['name']} size={btn.size} color={C.textMed} />
                </TouchableOpacity>
              )
            )}
          </View>

          {/* Divider */}
          <View style={D.divider} />

          {/* Stats row */}
          <View style={D.statsRow}>
            {[
              { icon: 'star-four-points', val: `${story.rating}`, label: 'Rating',   color: C.yellow },
              { icon: 'clock-outline',    val: story.readTime,     label: 'Duration', color: ac },
              { icon: 'eye-outline',      val: '1.2k',             label: 'Reads',    color: C.orange },
            ].map((s, i) => (
              <View key={i} style={D.statItem}>
                <Icon name={s.icon as React.ComponentProps<typeof Icon>['name']} size={20} color={s.color} />
                <Text style={D.statVal}>{s.val}</Text>
                <Text style={D.statLbl}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Action buttons */}
          <View style={D.actRow}>
            {[
              { icon: bookmarked ? 'bookmark' : 'bookmark-outline', active: bookmarked, activeColor: ac, onPress: () => setBookmarked(v => !v) },
              { icon: liked ? 'heart' : 'heart-outline',           active: liked,      activeColor: '#FF4560', onPress: () => setLiked(v => !v) },
              { icon: 'share-variant-outline', active: false, activeColor: ac, onPress: () => Share.share({ message: story.title }) },
              { icon: 'download-outline',      active: false, activeColor: ac, onPress: () => {} },
            ].map((btn, i) => (
              <TouchableOpacity
                key={i}
                style={[D.actBtn, btn.active && { backgroundColor: btn.activeColor + '1A', borderColor: btn.activeColor + '60' }]}
                onPress={btn.onPress}
              >
                <Icon name={btn.icon as React.ComponentProps<typeof Icon>['name']} size={22} color={btn.active ? btn.activeColor : C.textMed} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Chapters */}
          <Text style={D.secHead}>Chapters</Text>
          {story.chapters.map((ch, i) => <ChapterRow key={i} idx={i} title={ch} color={ac} />)}

          {/* Related */}
          <Text style={[D.secHead, { marginTop: 28 }]}>More Stories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingBottom: 4 }}>
            {Object.values(mockStories)
              .filter(s => s.id !== storyId)
              .map(s => <RelatedCard key={s.id} item={s} />)}
          </ScrollView>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const SAFE = StatusBar.currentHeight || 44;

const D = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },

  // Fixed overlay buttons
  fixedBack: {
    position: 'absolute', top: SAFE + 12, left: 16, zIndex: 100,
    width: 42, height: 42, borderRadius: 21, overflow: 'hidden',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.25)', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 1, shadowRadius: 8, elevation: 8,
  },
  fixedTune: {
    position: 'absolute', top: SAFE + 12, right: 16, zIndex: 100,
    width: 42, height: 42, borderRadius: 21, overflow: 'hidden',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.25)', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 1, shadowRadius: 8, elevation: 8,
  },

  // Sticky bar
  topBar: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 200,
    height: SAFE + 56, paddingTop: SAFE,
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14,
    borderBottomWidth: 1, borderBottomColor: 'rgba(200,180,150,0.2)',
  },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.surface, justifyContent: 'center', alignItems: 'center' },
  topBarTitle: { flex: 1, fontSize: 16, fontWeight: '800', color: C.text, textAlign: 'center', marginHorizontal: 10, letterSpacing: -0.2 },

  // Hero
  hero: { height: 360 },
  heroImg: { ...StyleSheet.absoluteFillObject },
  heroGrad: { ...StyleSheet.absoluteFillObject },
  sparkle: { position: 'absolute', color: '#FFD060', fontWeight: '800' },

  // Sheet
  sheet: {
    backgroundColor: C.bg,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    marginTop: -38,
    paddingHorizontal: 20,
    paddingTop: 28,
    minHeight: height * 0.72,
  },

  // Tag
  tagPill: { flexDirection: 'row', alignItems: 'center', gap: 7, alignSelf: 'center', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginBottom: 16 },
  tagPillTxt: { fontSize: 14, fontWeight: '700', letterSpacing: 0.1 },

  title: { fontSize: 26, fontWeight: '900', color: C.text, textAlign: 'center', letterSpacing: -0.5, lineHeight: 32, marginBottom: 6 },
  byLine: { fontSize: 14, color: C.textLight, fontWeight: '600', textAlign: 'center', marginBottom: 22 },

  // Reading box
  readBox: { borderRadius: 22, padding: 18, marginBottom: 20, overflow: 'hidden', minHeight: 180 },
  readText: { fontSize: 15, lineHeight: 26, color: C.textMed, fontWeight: '400' },
  readFade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 70 },
  readingBadge: {
    position: 'absolute', bottom: 14, alignSelf: 'center', left: '28%',
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: C.surface, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 7,
    borderWidth: 1.5,
    shadowColor: 'rgba(0,0,0,0.10)', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 5,
  },
  readingBadgeTxt: { fontSize: 13, fontWeight: '700' },

  // Progress
  progRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  progTime: { fontSize: 12, color: C.textLight, fontWeight: '600', minWidth: 38 },
  progTrack: { height: 6, backgroundColor: 'rgba(180,150,110,0.2)', borderRadius: 3, flex: 1, justifyContent: 'center' },
  progFill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 3 },
  progThumb: { position: 'absolute', width: 20, height: 20, borderRadius: 10, top: -7, borderWidth: 3, borderColor: C.surface, shadowColor: 'rgba(0,0,0,0.2)', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 5, elevation: 6 },

  // Controls
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 24 },
  ctrlBtn: {
    width: 50, height: 50, borderRadius: 25, backgroundColor: C.surface,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.12, shadowRadius: 9, elevation: 4,
  },
  bigPlayBtn: {
    width: 66, height: 66, borderRadius: 33,
    justifyContent: 'center', alignItems: 'center',
    shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.42, shadowRadius: 14, elevation: 12,
  },

  divider: { height: 1, backgroundColor: 'rgba(180,150,110,0.15)', marginVertical: 22 },

  // Stats
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 22 },
  statItem: { alignItems: 'center', gap: 5 },
  statVal: { fontSize: 17, fontWeight: '800', color: C.text, letterSpacing: -0.2 },
  statLbl: { fontSize: 11, color: C.textLight, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.3 },

  // Action btns
  actRow: { flexDirection: 'row', justifyContent: 'center', gap: 14, marginBottom: 30 },
  actBtn: {
    width: 54, height: 54, borderRadius: 27, backgroundColor: C.surface,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1.5, borderColor: 'rgba(180,150,110,0.18)',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.10, shadowRadius: 9, elevation: 4,
  },

  // Chapters
  secHead: { fontSize: 18, fontWeight: '800', color: C.text, letterSpacing: -0.2, marginBottom: 14 },
  chRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: C.surface, borderRadius: 16, padding: 14, marginBottom: 10,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.10, shadowRadius: 10, elevation: 4,
  },
  chNum: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  chNumTxt: { fontSize: 14, fontWeight: '800' },
  chTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: C.text, letterSpacing: -0.1 },

  // Related
  relCard: {
    width: 138, height: 178, borderRadius: 20, overflow: 'hidden',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 7 }, shadowOpacity: 0.18, shadowRadius: 14, elevation: 8,
  },
  relImg: { ...StyleSheet.absoluteFillObject, borderRadius: 20 },
  relGrad: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end', padding: 12, borderRadius: 20 },
  relTitle: { fontSize: 13, fontWeight: '800', color: 'white', lineHeight: 17, letterSpacing: -0.1, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  relAuthor: { fontSize: 11, color: 'rgba(255,255,255,0.78)', fontWeight: '600', marginTop: 3 },
});