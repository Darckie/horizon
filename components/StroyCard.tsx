// components/StoryCard.tsx
/**
 * StoryCard — two layout variants:
 *   • variant="row"  (default) — horizontal card used in lists
 *   • variant="grid"           — vertical card for 2-column grids
 *
 * Usage:
 *   <StoryCard story={story} onPress={...} />
 *   <StoryCard story={story} variant="grid" onPress={...} />
 */

import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Story } from '../types/story';

const { width } = Dimensions.get('window');
const GRID_W = (width - 52) / 2;

const C = {
  bg: '#F5F0E8',
  surface: '#FFFDF8',
  orange: '#F07830',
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

// Per-genre palette
const GENRE_PALETTE: Record<string, { color: string; pale: string; emoji: string }> = {
  Animals:   { color: C.pink,   pale: C.pinkPale,   emoji: '🦋' },
  Adventure: { color: C.orange, pale: C.orangePale,  emoji: '🎈' },
  Magic:     { color: C.purple, pale: C.purplePale,  emoji: '🔮' },
  Calming:   { color: C.green,  pale: C.greenPale,   emoji: '🌸' },
  Ocean:     { color: C.blue,   pale: C.bluePale,    emoji: '🐬' },
  'Sci-Fi':  { color: C.blue,   pale: C.bluePale,    emoji: '🚀' },
  Mystery:   { color: C.purple, pale: C.purplePale,  emoji: '🔍' },
  Thriller:  { color: '#8E3A59', pale: '#F5D8E4',    emoji: '🌑' },
  Fantasy:   { color: C.purple, pale: C.purplePale,  emoji: '✨' },
};

function getPalette(tags?: string[]) {
  const tag = tags?.[0] ?? 'Adventure';
  return GENRE_PALETTE[tag] ?? { color: C.orange, pale: C.orangePale, emoji: '📖' };
}

type Props = {
  story: Story;
  onPress?: () => void;
  variant?: 'row' | 'grid';
};

// ─── Row Variant ──────────────────────────────────────────────────────────────
function RowCard({ story, onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const pal = getPalette(story.tags);

  return (
    <Animated.View style={[SC.rowCard, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 28 }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 28 }).start()}
        style={SC.rowInner}
      >
        {/* Thumbnail */}
        <View style={[SC.rowThumb, { backgroundColor: pal.pale }]}>
          {story.coverImage ? (
            <Image source={{ uri: story.coverImage }} style={SC.rowThumbImg} resizeMode="cover" />
          ) : (
            <View style={SC.rowThumbFallback}>
              <Text style={{ fontSize: 30 }}>{pal.emoji}</Text>
            </View>
          )}
          <LinearGradient
            colors={['transparent', pal.pale + 'CC']}
            style={StyleSheet.absoluteFillObject}
          />
        </View>

        {/* Content */}
        <View style={SC.rowContent}>
          <View style={SC.rowTopRow}>
            <View style={[SC.chip, { backgroundColor: pal.color + '1E' }]}>
              <Text style={[SC.chipTxt, { color: pal.color }]}>{story.tags?.[0] ?? 'Story'}</Text>
            </View>
            {story.isNew && (
              <View style={SC.newBadge}>
                <Text style={SC.newBadgeTxt}>NEW</Text>
              </View>
            )}
          </View>

          <Text style={SC.rowTitle} numberOfLines={2}>{story.title}</Text>
          <Text style={SC.rowAuthor}>by {story.author ?? 'Anonymous'}</Text>

          <View style={SC.rowFooter}>
            <View style={SC.ratingRow}>
              <Icon name="star-four-points" size={12} color={C.yellow} />
              <Text style={SC.ratingTxt}>{(story.rating ?? 0).toFixed(1)}</Text>
            </View>
            <View style={SC.dotSep} />
            <Icon name="clock-outline" size={12} color={C.textLight} />
            <Text style={SC.metaTxt}>{story.readTime ?? '—'}</Text>
          </View>
        </View>

        {/* Play button */}
        <TouchableOpacity
          style={[SC.playBtn, { backgroundColor: pal.color }]}
          onPress={onPress}
        >
          <Icon name="play" size={18} color="white" />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Grid Variant ─────────────────────────────────────────────────────────────
function GridCard({ story, onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const pal = getPalette(story.tags);

  return (
    <Animated.View style={[SC.gridCard, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={() => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 28 }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 28 }).start()}
      >
        {/* Cover */}
        <View style={[SC.gridCover, { backgroundColor: pal.pale }]}>
          {story.coverImage ? (
            <Image source={{ uri: story.coverImage }} style={SC.gridCoverImg} resizeMode="cover" />
          ) : (
            <View style={SC.gridCoverFallback}>
              <Text style={{ fontSize: 36 }}>{pal.emoji}</Text>
            </View>
          )}
          {/* Spine accent */}
          <View style={[SC.spine, { backgroundColor: pal.color }]} />
          {/* Bottom fade + title */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.52)']}
            style={SC.gridOverlay}
          >
            <Text style={SC.gridCoverTitle} numberOfLines={2}>{story.title}</Text>
          </LinearGradient>
          {/* Badges */}
          {story.isNew && (
            <View style={SC.newBadge}>
              <Text style={SC.newBadgeTxt}>NEW</Text>
            </View>
          )}
          <View style={SC.ratingPill}>
            <Icon name="star-four-points" size={10} color={C.yellow} />
            <Text style={SC.ratingPillTxt}>{(story.rating ?? 0).toFixed(1)}</Text>
          </View>
        </View>

        {/* Body */}
        <View style={SC.gridBody}>
          <View style={[SC.gridAccentBar, { backgroundColor: pal.color }]} />
          <Text style={SC.gridAuthor}>{story.author ?? 'Anonymous'}</Text>
          <Text style={SC.gridDesc} numberOfLines={2}>{story.description}</Text>
          <View style={SC.gridMeta}>
            <Icon name="clock-outline" size={12} color={C.textLight} />
            <Text style={SC.metaTxt}>{story.readTime ?? '—'}</Text>
            <View style={SC.dotSep} />
            <Text style={[SC.chipTxt, { color: pal.color, fontSize: 10 }]}>{story.tags?.[0]}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────
export default function StoryCard({ story, onPress, variant = 'row' }: Props) {
  return variant === 'grid'
    ? <GridCard story={story} onPress={onPress} />
    : <RowCard  story={story} onPress={onPress} />;
}

// ─── Shared Styles ────────────────────────────────────────────────────────────
const SC = StyleSheet.create({
  // ── Row ──
  rowCard: {
    marginHorizontal: 20, marginBottom: 14, borderRadius: 22,
    backgroundColor: C.surface,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.20, shadowRadius: 20, elevation: 10,
  },
  rowInner: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 14 },
  rowThumb: { width: 112, height: 90, borderRadius: 16, overflow: 'hidden' },
  rowThumbImg: { width: '100%', height: '100%' },
  rowThumbFallback: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  rowContent: { flex: 1, gap: 5 },
  rowTopRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowTitle: { fontSize: 15, fontWeight: '800', color: C.text, letterSpacing: -0.2, lineHeight: 20 },
  rowAuthor: { fontSize: 11, color: C.textLight, fontWeight: '600', letterSpacing: 0.1 },
  rowFooter: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingTxt: { fontSize: 12, fontWeight: '700', color: C.text },
  playBtn: {
    width: 50, height: 50, borderRadius: 25,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 10, elevation: 9,
  },

  // ── Grid ──
  gridCard: {
    width: GRID_W, borderRadius: 20, overflow: 'hidden',
    backgroundColor: C.surface,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.16, shadowRadius: 18, elevation: 9,
    borderWidth: 1, borderColor: 'rgba(180,150,110,0.1)',
  },
  gridCover: { height: 170, position: 'relative', overflow: 'hidden' },
  gridCoverImg: { ...StyleSheet.absoluteFillObject as any },
  gridCoverFallback: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  spine: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, zIndex: 2 },
  gridOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 12, paddingBottom: 10, paddingTop: 32, zIndex: 3 },
  gridCoverTitle: { fontSize: 15, fontWeight: '900', color: 'white', letterSpacing: -0.1, lineHeight: 19, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  gridBody: { padding: 14, paddingTop: 12 },
  gridAccentBar: { width: 22, height: 3, borderRadius: 2, marginBottom: 8 },
  gridAuthor: { fontSize: 10, color: C.textLight, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 5 },
  gridDesc: { fontSize: 12, color: C.textMed, lineHeight: 17, marginBottom: 10 },
  gridMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },

  // ── Shared badges ──
  chip: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  chipTxt: { fontSize: 11, fontWeight: '700', letterSpacing: 0.2 },
  newBadge: {
    position: 'absolute', top: 10, left: 10, zIndex: 10,
    backgroundColor: '#FF4560', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
  },
  newBadgeTxt: { fontSize: 9, fontWeight: '800', color: 'white', letterSpacing: 0.5 },
  ratingPill: {
    position: 'absolute', bottom: 10, right: 10, zIndex: 10,
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: 'rgba(0,0,0,0.42)', borderRadius: 10, paddingHorizontal: 7, paddingVertical: 3,
  },
  ratingPillTxt: { fontSize: 11, fontWeight: '700', color: 'white' },
  dotSep: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(180,150,110,0.5)' },
  metaTxt: { fontSize: 11, color: C.textLight, fontWeight: '600', marginLeft: 3 },
});