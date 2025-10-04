// components/StoryCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Story } from '../types/story';

type Props = {
  story: Story;
  onPress?: () => void;
};

export default function StoryCard({ story, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View style={styles.card}>
        {story.coverImage ? (
          <Image source={{ uri: story.coverImage }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={[styles.image, styles.placeholder]} />
        )}
        <View style={styles.info}>
          <Text style={styles.title}>{story.title}</Text>
          {story.description ? <Text numberOfLines={2} style={styles.desc}>{story.description}</Text> : null}
          <Text style={styles.meta}>{(story.author ?? 'Anonymous')} • {(story.rating ?? 0).toFixed(1)} ★</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { margin: 12, borderRadius: 10, overflow: 'hidden', backgroundColor: '#fff', elevation: 2 },
  image: { width: '100%', height: 320, backgroundColor: '#eee' },
  placeholder: { justifyContent: 'center', alignItems: 'center' },
  info: { padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  desc: { marginTop: 6, color: '#444' },
  meta: { marginTop: 8, color: '#888', fontSize: 13 },
});
