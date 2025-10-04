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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import StoryCard from '../components/StroyCard';
import { Story } from '../types/story';
import { FAB, Searchbar, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const { width, height } = Dimensions.get('window');
const cardWidth = (width - 60) / 2; // 20px margins + 20px gap

const sampleStories: Story[] = [
  {
    id: '1',
    title: 'Moonlit Hut',
    description: 'She hid in a hut for days—then a full moon came and everything changed.',
    coverImage: 'https://placekitten.com/800/1200',
    author: 'Sora',
    rating: 4.8,
    tags: ['Mystery', 'Fantasy'],
    readTime: '12 min',
    isNew: true,
  },
  {
    id: '2',
    title: 'Forest Run',
    description: 'A chase through mist and whispering trees.',
    coverImage: 'https://placekitten.com/801/1200',
    author: 'Darcki',
    rating: 4.6,
    tags: ['Adventure', 'Thriller'],
    readTime: '8 min',
    isNew: false,
  },
  {
    id: '3',
    title: 'Digital Dreams',
    description: 'When reality meets virtual worlds in unexpected ways.',
    coverImage: 'https://placekitten.com/802/1200',
    author: 'Neo',
    rating: 4.9,
    tags: ['Sci-Fi', 'Tech'],
    readTime: '15 min',
    isNew: true,
  },
  {
    id: '4',
    title: 'Ocean Whispers',
    description: 'Beneath the waves lies a world of ancient secrets.',
    coverImage: 'https://placekitten.com/803/1200',
    author: 'Marina',
    rating: 4.7,
    tags: ['Fantasy', 'Adventure'],
    readTime: '10 min',
    isNew: false,
  },
];

const categories = ['All', 'Fantasy', 'Mystery', 'Adventure', 'Sci-Fi', 'Romance'];

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const fabScale = useRef(new Animated.Value(1)).current;

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => setRefreshing(false), 1500);
  };

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { 
      useNativeDriver: false,
      listener: (event: any) => {
        const currentOffset = event.nativeEvent.contentOffset.y;
        const scale = currentOffset > 100 ? 0.9 : 1;
        Animated.spring(fabScale, {
          toValue: scale,
          useNativeDriver: true,
        }).start();
      }
    }
  );

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 0.95],
    extrapolate: 'clamp',
  });

  const renderStoryCard = ({ item, index }: { item: Story; index: number }) => (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          transform: [{
            scale: scrollY.interpolate({
              inputRange: [index * 100 - 100, index * 100, index * 100 + 100],
              outputRange: [0.95, 1, 0.95],
              extrapolate: 'clamp',
            }),
          }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.storyCard}
        onPress={() => navigation.navigate('StoryDetail', { storyId: item.id })}
        activeOpacity={0.9}
      >
        <View style={styles.imageContainer}>
          <LinearGradient
            colors={['#F5F5DC', '#FFF8DC', '#FFFAF0']}
            style={styles.imagePlaceholder}
          >
            <Icon name="book-open-page-variant" size={40} color="#D2B48C" />
          </LinearGradient>
          {item.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
          <View style={styles.ratingBadge}>
            <Icon name="star" size={12} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.cardAuthor}>by {item.author}</Text>
          <Text style={styles.cardDescription} numberOfLines={2}>{item.description}</Text>
          
          <View style={styles.cardFooter}>
            <View style={styles.readTimeContainer}>
              <Icon name="clock-outline" size={14} color="#8B7355" />
              <Text style={styles.readTimeText}>{item.readTime}</Text>
            </View>
            <View style={styles.tagsContainer}>
              {item.tags && item.tags.map((tag, idx) => (
                <Text key={idx} style={styles.tagText}>{tag}</Text>
              ))}
            </View>

            
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderHeader = () => (
    <View style={styles.headerContent}>
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Good Morning</Text>
        <Text style={styles.titleText}>Discover Stories</Text>
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <View style={styles.statIconContainer}>
            <Icon name="book-open-variant" size={20} color="#8B7355" />
          </View>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Read</Text>
        </View>
        <View style={styles.statItem}>
          <View style={styles.statIconContainer}>
            <Icon name="heart" size={20} color="#CD853F" />
          </View>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Liked</Text>
        </View>
        <View style={styles.statItem}>
          <View style={styles.statIconContainer}>
            <Icon name="bookmark" size={20} color="#D2B48C" />
          </View>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Saved</Text>
        </View>
      </View>

      <Searchbar
        placeholder="Search your next adventure..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
        inputStyle={styles.searchInput}
        iconColor="#8B7355"
        placeholderTextColor="#A0A0A0"
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.selectedChip,
            ]}
          >
            <Text style={[
              styles.chipText,
              selectedCategory === category && styles.selectedChipText,
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Stories</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>View All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Animated Header Background */}
      <Animated.View
        style={[
          styles.headerBackground,
          { opacity: headerOpacity }
        ]}
      >
        <BlurView intensity={20} style={StyleSheet.absoluteFillObject} />
      </Animated.View>

      {/* Main Content */}
      <FlatList
        data={sampleStories}
        keyExtractor={(item) => item.id}
        renderItem={renderStoryCard}
        ListHeaderComponent={renderHeader}
        numColumns={2}
        columnWrapperStyle={styles.row}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#8B7355"
            colors={['#8B7355']}
          />
        }
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      />

      {/* Floating Action Button */}
      <Animated.View
        style={[
          styles.fabContainer,
          {
            transform: [{ scale: fabScale }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.customFAB}
          onPress={() => navigation.navigate('Dashboard')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#D2B48C', '#CD853F']}
            style={styles.fabGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Icon name="plus" size={24} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Background Gradient */}
      <LinearGradient
        colors={['#FFF8DC', '#FFFAF0', '#F5F5DC']}
        style={styles.backgroundGradient}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  backgroundGradient: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    zIndex: 1,
    backgroundColor: 'rgba(255, 248, 220, 0.9)',
  },
  headerContent: {
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 20 : 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  welcomeSection: {
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 16,
    color: '#8B7355',
    fontWeight: '500',
  },
  titleText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#5D4E37',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#D2B48C',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIconContainer: {
    backgroundColor: '#F5F5DC',
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5D4E37',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 2,
    fontWeight: '500',
  },
  searchBar: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#D2B48C',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  searchInput: {
    color: '#5D4E37',
    fontSize: 16,
  },
  categoryContainer: {
    marginBottom: 30,
  },
  categoryChip: {
    marginRight: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(210, 180, 140, 0.3)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  selectedChip: {
    backgroundColor: '#D2B48C',
    borderColor: '#D2B48C',
  },
  chipText: {
    color: '#8B7355',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedChipText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5D4E37',
  },
  seeAllText: {
    fontSize: 14,
    color: '#CD853F',
    fontWeight: '600',
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  cardWrapper: {
    width: cardWidth,
  },
  storyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    shadowColor: '#D2B48C',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 160,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  newBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#5D4E37',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#5D4E37',
    marginBottom: 4,
    lineHeight: 20,
  },
  cardAuthor: {
    fontSize: 12,
    color: '#CD853F',
    marginBottom: 8,
    fontWeight: '500',
  },
  cardDescription: {
    fontSize: 13,
    color: '#8B7355',
    lineHeight: 18,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readTimeText: {
    fontSize: 11,
    color: '#8B7355',
    marginLeft: 4,
    fontWeight: '500',
  },
  tagsContainer: {
    backgroundColor: '#F5F5DC',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 10,
    color: '#8B7355',
    fontWeight: '600',
  },
  fabContainer: {
    position: 'absolute',
    right: 20,
    bottom: 30,
  },
  customFAB: {
    width: 56,
    height: 56,
    borderRadius: 28,
    elevation: 8,
    shadowColor: '#CD853F',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});