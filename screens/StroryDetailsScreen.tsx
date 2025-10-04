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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Story } from '../types/story';

type Route = RouteProp<RootStackParamList, 'StoryDetail'>;

const { width, height } = Dimensions.get('window');

// Mock story data - in real app, fetch by ID
const mockStories: { [key: string]: Story & { fullContent: string; chapters: string[] } } = {
  '1': {
    id: '1',
    title: 'Moonlit Hut',
    description: 'She hid in a hut for days—then a full moon came and everything changed.',
    coverImage: 'https://placekitten.com/800/1200',
    author: 'Sora',
    rating: 4.8,
    tags: ['Mystery', 'Fantasy'],
    readTime: '12 min',
    isNew: true,
    fullContent: `The old wooden hut creaked under the weight of another sleepless night. Sarah pressed her back against the cold wall, listening to the forest sounds that had become her lullaby over the past three days.

She hadn't meant to stay this long. The plan was simple: a quick overnight camping trip to clear her head after the breakup. But something about this place held her captive—not fear, but a strange sense of belonging she couldn't explain.

The moon hung low tonight, fuller than she'd ever seen it. Its silver light poured through the single window, painting everything in ethereal hues. That's when she first heard it—a melody so beautiful it made her heart ache.

Following the sound, she stepped outside into the moonlit clearing. The music seemed to come from everywhere and nowhere, weaving through the trees like visible silk. As she walked deeper into the forest, the world began to change around her.

Flowers that had been closed in daylight now bloomed in spectacular displays of bioluminescence. Trees swayed to rhythms only they could hear. And there, in the center of it all, stood a figure she recognized from her dreams but had never seen in waking life.

"You've been waiting," the figure said, voice like wind chimes in a gentle breeze.

Sarah nodded, though she didn't understand why. "I have."

"The full moon comes only once a month. But for those who truly listen, it calls every night." The figure extended a hand that seemed to be made of moonlight itself. "Will you dance with the night?"

As Sarah reached out to take that luminous hand, she understood that her life was about to change forever. The hut had been her cocoon, and tonight, under the full moon's blessing, she would finally emerge.`,
    chapters: [
      'The Hiding',
      'Sleepless Nights',
      'The Full Moon Rises',
      'Songs in Silver',
      'The Dancing Night',
      'Transformation'
    ],
  },
  '2': {
    id: '2',
    title: 'Forest Run',
    description: 'A chase through mist and whispering trees.',
    coverImage: 'https://placekitten.com/801/1200',
    author: 'Darcki',
    rating: 4.6,
    tags: ['Adventure', 'Thriller'],
    readTime: '8 min',
    isNew: false,
    fullContent: `The mist clung to Marcus's legs like ghostly fingers as he ran through the ancient forest. Behind him, he could hear the steady rhythm of pursuit—footsteps that matched his own, breath that echoed his ragged gasps.

Three hours ago, he had been a simple photographer documenting rare birds. Now he was running for his life through a forest that seemed to shift and change with each desperate stride.

It had started with a photograph. Through his telephoto lens, he had captured something that shouldn't exist—figures moving between the trees with inhuman grace, their faces obscured by shadow and mist. The moment the shutter clicked, they had turned toward him with eyes that glowed like amber in the filtered sunlight.

The chase began immediately. No words, no warnings—just the sudden, terrifying knowledge that he had seen something forbidden.

Now, as twilight painted the forest in shades of purple and gold, Marcus could feel his strength waning. The trees seemed to whisper secrets he couldn't understand, their branches reaching out like ancient arms trying to slow his escape.

But then he saw it—a break in the canopy ahead, the warm glow of civilization beyond the tree line. With his last burst of energy, he crashed through the underbrush and stumbled onto a familiar hiking trail.

Behind him, the forest fell silent. When he turned to look back, the mist had thickened into an impenetrable wall. Whatever had been chasing him had vanished, leaving only the camera around his neck and the memory of those glowing eyes.

It wasn't until he reached his car that he discovered the most chilling truth of all—when he checked his camera, every photograph from that day had been erased except one. A single image of himself, running through the mist, with those same amber eyes glowing in the reflection of his camera lens.`,
    chapters: [
      'The Photographer',
      'Forbidden Sight',
      'The Chase Begins',
      'Whispers in the Mist',
      'Race to Freedom',
      'The Truth Revealed'
    ],
  },
};

export default function StoryDetailScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation();
  const { storyId } = route.params;
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const story = mockStories[storyId];

  if (!story) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Story not found</Text>
      </View>
    );
  }

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0, 100],
    outputRange: [1.2, 1, 0.8],
    extrapolate: 'clamp',
  });

  const imageOpacity = scrollY.interpolate({
    inputRange: [0, 300],
    outputRange: [1, 0.3],
    extrapolate: 'clamp',
  });

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out "${story.title}" by ${story.author} - ${story.description}`,
        title: story.title,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Animated Header */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <BlurView intensity={20} style={StyleSheet.absoluteFillObject} />
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color="#5D4E37" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{story.title}</Text>
        <TouchableOpacity style={styles.headerAction} onPress={handleShare}>
          <Icon name="share-variant" size={24} color="#5D4E37" />
        </TouchableOpacity>
      </Animated.View>

      <Animated.ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Hero Image Section */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              transform: [{ scale: imageScale }],
              opacity: imageOpacity,
            }
          ]}
        >
          <LinearGradient
            colors={['#F5F5DC', '#FFF8DC', '#FFFAF0']}
            style={styles.heroImage}
          >
            <Icon name="book-open-page-variant" size={80} color="#D2B48C" />
          </LinearGradient>
          
          {/* Floating Action Buttons */}
          <View style={styles.floatingActions}>
            <TouchableOpacity
              style={[styles.actionButton, isBookmarked && styles.activeAction]}
              onPress={() => setIsBookmarked(!isBookmarked)}
            >
              <Icon
                name={isBookmarked ? "bookmark" : "bookmark-outline"}
                size={20}
                color={isBookmarked ? "#CD853F" : "#8B7355"}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, isLiked && styles.activeAction]}
              onPress={() => setIsLiked(!isLiked)}
            >
              <Icon
                name={isLiked ? "heart" : "heart-outline"}
                size={20}
                color={isLiked ? "#FF6B6B" : "#8B7355"}
              />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          {/* Title & Meta */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{story.title}</Text>
            <Text style={styles.author}>by {story.author}</Text>
            <Text style={styles.description}>{story.description}</Text>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Icon name="star" size={16} color="#FFD700" />
              <Text style={styles.statText}>{story.rating}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="clock-outline" size={16} color="#8B7355" />
              <Text style={styles.statText}>{story.readTime}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="eye-outline" size={16} color="#8B7355" />
              <Text style={styles.statText}>1.2k reads</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {story.tags?.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Chapters */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Chapters</Text>
            {story.chapters.map((chapter, index) => (
              <TouchableOpacity key={index} style={styles.chapterItem}>
                <View style={styles.chapterNumber}>
                  <Text style={styles.chapterNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.chapterTitle}>{chapter}</Text>
                <Icon name="chevron-right" size={20} color="#D2B48C" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Story Content Preview */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Story Preview</Text>
            <View style={styles.contentPreview}>
              <Text style={styles.contentText}>{story.fullContent}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={styles.primaryButton}>
              <LinearGradient
                colors={['#D2B48C', '#CD853F']}
                style={styles.buttonGradient}
              >
                <Icon name="play" size={20} color="white" />
                <Text style={styles.primaryButtonText}>Start Reading</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.secondaryButton}>
              <Icon name="download" size={20} color="#CD853F" />
              <Text style={styles.secondaryButtonText}>Download</Text>
            </TouchableOpacity>
          </View>

          {/* Related Stories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>More by {story.author}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.relatedStoriesContainer}>
                {[1, 2, 3].map((item) => (
                  <TouchableOpacity key={item} style={styles.relatedStory}>
                    <LinearGradient
                      colors={['#F5F5DC', '#FFF8DC']}
                      style={styles.relatedStoryImage}
                    >
                      <Icon name="book" size={30} color="#D2B48C" />
                    </LinearGradient>
                    <Text style={styles.relatedStoryTitle}>Story Title {item}</Text>
                    <Text style={styles.relatedStoryAuthor}>by {story.author}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Fixed Back Button for non-animated header */}
      <TouchableOpacity
        style={[styles.fixedBackButton, styles.backButtonContainer]}
        onPress={() => navigation.goBack()}
      >
        <View style={styles.backButtonContainer}>
          <Icon name="arrow-left" size={24} color="#5D4E37" />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 16,
    paddingHorizontal: 20,
    zIndex: 10,
    backgroundColor: 'rgba(255, 248, 220, 0.95)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#5D4E37',
    textAlign: 'center',
    marginHorizontal: 16,
  },
  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fixedBackButton: {
    position: 'absolute',
    top: StatusBar.currentHeight ? StatusBar.currentHeight + 20 : 50,
    left: 20,
    zIndex: 5,
  },
  backButtonContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D2B48C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  heroSection: {
    height: 400,
    position: 'relative',
  },
  heroImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingActions: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    gap: 12,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D2B48C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  activeAction: {
    backgroundColor: '#F5F5DC',
  },
  contentContainer: {
    backgroundColor: '#FFF8DC',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: 30,
    paddingHorizontal: 20,
    minHeight: height,
  },
  titleSection: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#5D4E37',
    marginBottom: 8,
    lineHeight: 34,
  },
  author: {
    fontSize: 16,
    color: '#CD853F',
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#8B7355',
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  tag: {
    backgroundColor: '#F5F5DC',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#D2B48C',
  },
  tagText: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '600',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5D4E37',
    marginBottom: 16,
  },
  chapterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#D2B48C',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  chapterNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D2B48C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  chapterNumberText: {
    fontSize: 14,
    fontWeight: '700',
    color: 'white',
  },
  chapterTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#5D4E37',
  },
  contentPreview: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#D2B48C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  contentText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#5D4E37',
    textAlign: 'justify',
  },
  actionButtonsContainer: {
    gap: 12,
    marginBottom: 32,
  },
  primaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#CD853F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#CD853F',
  },
  relatedStoriesContainer: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 4,
  },
  relatedStory: {
    width: 120,
    alignItems: 'center',
  },
  relatedStoryImage: {
    width: 120,
    height: 160,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  relatedStoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5D4E37',
    textAlign: 'center',
    marginBottom: 4,
  },
  relatedStoryAuthor: {
    fontSize: 12,
    color: '#8B7355',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#5D4E37',
    textAlign: 'center',
    marginTop: 100,
  },
});