// screens/CreateStoryScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { StoryBlock } from '../types/story';
import { createStory } from '../services/storyService';
import { continueStory, improveWriting, changeTone, generateIdea } from '../services/aiService';
import { searchImages, ImageSearchItem } from '../services/imageService';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'CreateStory'>;
const { width } = Dimensions.get('window');
const SAFE = StatusBar.currentHeight || 44;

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

const GENRES = [
  { label: 'Animals',   emoji: '🦋', color: C.pink,   pale: C.pinkPale   },
  { label: 'Adventure', emoji: '🎈', color: C.orange, pale: C.orangePale },
  { label: 'Magic',     emoji: '🔮', color: C.purple, pale: C.purplePale },
  { label: 'Calming',   emoji: '🌸', color: C.green,  pale: C.greenPale  },
  { label: 'Ocean',     emoji: '🐬', color: C.blue,   pale: C.bluePale   },
  { label: 'Space',     emoji: '🚀', color: C.yellow, pale: C.yellowPale },
];

// ─── Input Field ──────────────────────────────────────────────────────────────
function Field({
  icon, label, placeholder, value, onChangeText, multiline = false,
}: { icon: React.ComponentProps<typeof Icon>['name']; label: string; placeholder: string; value: string; onChangeText: (v: string) => void; multiline?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={F.wrap}>
      <Text style={F.label}>{label}</Text>
      <View style={[F.inputWrap, focused && F.inputFocused]}>
        <Icon name={icon} size={18} color={focused ? C.orange : C.textLight} style={F.icon} />
        <TextInput
          style={[F.input, multiline && F.multiline]}
          placeholder={placeholder}
          placeholderTextColor={C.textLight}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          selectionColor={C.orange}
        />
      </View>
    </View>
  );
}

const F = StyleSheet.create({
  wrap: { marginBottom: 18 },
  label: { fontSize: 13, fontWeight: '700', color: C.textMed, letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 8 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: C.surface, borderRadius: 16,
    paddingHorizontal: 14, paddingVertical: 14,
    borderWidth: 1.5, borderColor: 'rgba(180,150,110,0.2)',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  inputFocused: { borderColor: C.orange, shadowColor: C.orange, shadowOpacity: 0.18 },
  icon: { marginRight: 10, marginTop: 1 },
  input: { flex: 1, fontSize: 15, color: C.text, fontWeight: '500' },
  multiline: { minHeight: 120, lineHeight: 22 },
});

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function CreateStoryScreen() {
  const navigation = useNavigation<NavProp>();
  const [title, setTitle]           = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri]     = useState<string | null>(null);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [ageGroup, setAgeGroup]     = useState<string>('');
  const [readTime, setReadTime]     = useState('');
  const [keyword, setKeyword] = useState('');
  const [images, setImages] = useState<ImageSearchItem[]>([]);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [storyBlocks, setStoryBlocks] = useState<StoryBlock[]>([
    { id: 't1', type: 'text', text: '' },
  ]);

  const AGE_GROUPS = ['2–4', '5–7', '8–10', '11–13'];

  const saveScale = useRef(new Animated.Value(1)).current;

  const toggleGenre = (label: string) => {
    setSelectedGenres(prev =>
      prev.includes(label) ? prev.filter(g => g !== label) : [...prev, label]
    );
  };

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) { alert('Permission needed to access photos'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.85, allowsEditing: true, aspect: [3, 2] });
    if (!result.canceled && result.assets?.length) setImageUri(result.assets[0].uri);
  };

  const handleSave = () => {
    Animated.sequence([
      Animated.spring(saveScale, { toValue: 0.94, useNativeDriver: true, speed: 30 }),
      Animated.spring(saveScale, { toValue: 1,    useNativeDriver: true, speed: 30 }),
    ]).start();
    const text = storyBlocks
      .map((b) => (b.type === 'text' ? b.text : ''))
      .join('\n\n')
      .trim();

    if (!title.trim() || text.length < 100) {
      Alert.alert('Validation', 'Add a title and at least 100 words before publishing.');
      return;
    }

    createStory({
      userId: '000000000000000000000001',
      title: title.trim(),
      description: description.trim(),
      tags: selectedGenres,
      coverImage: imageUri ?? undefined,
      status: 'published',
      blocks: storyBlocks,
    })
      .then(() => {
        Alert.alert('Success', 'Story published successfully.');
        navigation.goBack();
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : 'Failed to save story.';
        Alert.alert('Save failed', message);
      });
  };

  const textBlock = storyBlocks.find((b): b is Extract<StoryBlock, { type: 'text' }> => b.type === 'text');

  const setMainText = (value: string) => {
    setStoryBlocks((prev) => prev.map((b) => (b.type === 'text' ? { ...b, text: value } : b)));
  };

  const runAiAction = async (action: 'continue' | 'improve' | 'tone' | 'ideas') => {
    const currentText = textBlock?.text?.trim() || '';
    setBusyAction(action);
    try {
      let result = '';
      if (action === 'continue') result = await continueStory(currentText);
      if (action === 'improve') result = await improveWriting(currentText);
      if (action === 'tone') result = await changeTone(currentText, 'horror');
      if (action === 'ideas') result = await generateIdea(title || 'short fantasy story');
      setMainText(result);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'AI action failed';
      Alert.alert('AI Error', message);
    } finally {
      setBusyAction(null);
    }
  };

  const handleImageSearch = async () => {
    if (!keyword.trim()) return;
    setBusyAction('images');
    try {
      const results = await searchImages(keyword);
      setImages(results);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Image search failed';
      Alert.alert('Image Search', message);
    } finally {
      setBusyAction(null);
    }
  };

  const insertImageBlock = (item: ImageSearchItem) => {
    setStoryBlocks((prev) => [
      ...prev,
      { id: `img-${Date.now()}`, type: 'image', url: item.fullUrl, alt: item.alt, credit: item.author },
    ]);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={CS.container}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

        {/* BG orbs */}
        <View style={CS.orb1} pointerEvents="none" />
        <View style={CS.orb2} pointerEvents="none" />

        {/* ── Header ── */}
        <View style={CS.header}>
          <TouchableOpacity style={CS.backBtn} onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={22} color={C.text} />
          </TouchableOpacity>
          <View>
            <Text style={CS.headerEye}>NEW STORY ✦</Text>
            <Text style={CS.headerTitle}>Create</Text>
          </View>
          <View style={{ width: 46 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={CS.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Cover image picker ── */}
          <TouchableOpacity style={CS.coverPicker} onPress={pickImage} activeOpacity={0.88}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={CS.coverImg} resizeMode="cover" />
            ) : (
              <LinearGradient colors={[C.orangePale, '#FFD4A0']} style={CS.coverPlaceholder}>
                <View style={CS.coverIconRing}>
                  <Icon name="image-plus" size={28} color={C.orange} />
                </View>
                <Text style={CS.coverPickerTitle}>Add Cover Art</Text>
                <Text style={CS.coverPickerSub}>Tap to pick an illustration</Text>
              </LinearGradient>
            )}
            {imageUri && (
              <View style={CS.coverEditBadge}>
                <BlurView intensity={50} tint="light" style={StyleSheet.absoluteFillObject} />
                <Icon name="pencil" size={16} color={C.text} />
              </View>
            )}
          </TouchableOpacity>

          {/* ── Form fields ── */}
          <View style={CS.form}>
            <Field icon="format-title"   label="Story Title"   placeholder="Give your story a great title…" value={title}       onChangeText={setTitle} />
            <Field icon="text-short"     label="Description"   placeholder="A short teaser for your story…"  value={description} onChangeText={setDescription} />

            {/* Age group selector */}
            <Text style={F.label}>Age Group</Text>
            <View style={CS.chipRow}>
              {AGE_GROUPS.map(ag => (
                <TouchableOpacity
                  key={ag}
                  style={[CS.ageChip, ageGroup === ag && CS.ageChipActive]}
                  onPress={() => setAgeGroup(ageGroup === ag ? '' : ag)}
                >
                  <Text style={[CS.ageChipTxt, ageGroup === ag && CS.ageChipTxtActive]}>{ag} yrs</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Genre selector */}
            <Text style={[F.label, { marginTop: 18 }]}>Genres</Text>
            <View style={CS.genreGrid}>
              {GENRES.map(g => {
                const active = selectedGenres.includes(g.label);
                return (
                  <TouchableOpacity
                    key={g.label}
                    style={[CS.genreChip, { backgroundColor: active ? g.color : g.pale, borderColor: active ? g.color : 'transparent' }]}
                    onPress={() => toggleGenre(g.label)}
                    activeOpacity={0.8}
                  >
                    <Text style={{ fontSize: 16 }}>{g.emoji}</Text>
                    <Text style={[CS.genreLabel, { color: active ? 'white' : g.color }]}>{g.label}</Text>
                    {active && <Icon name="check" size={13} color="white" style={{ marginLeft: 2 }} />}
                  </TouchableOpacity>
                );
              })}
            </View>

            <Field icon="clock-outline" label="Read Time" placeholder="e.g. 10 min" value={readTime} onChangeText={setReadTime} />
            <Field icon="book-open-outline" label="Story Content" placeholder="Write your story here…" value={textBlock?.text ?? ''} onChangeText={setMainText} multiline />

            <Text style={[F.label, { marginTop: 6 }]}>AI Assist</Text>
            <View style={CS.aiRow}>
              {[
                { key: 'continue', label: 'Continue' },
                { key: 'improve', label: 'Improve' },
                { key: 'tone', label: 'Horror Tone' },
                { key: 'ideas', label: 'Generate Idea' },
              ].map((item) => (
                <TouchableOpacity key={item.key} style={CS.aiChip} onPress={() => runAiAction(item.key as 'continue' | 'improve' | 'tone' | 'ideas')}>
                  {busyAction === item.key ? (
                    <ActivityIndicator size="small" color={C.orange} />
                  ) : (
                    <Text style={CS.aiChipText}>{item.label}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[F.label, { marginTop: 8 }]}>Search Images (Pexels)</Text>
            <View style={CS.imageSearchWrap}>
              <TextInput
                style={CS.imageSearchInput}
                placeholder="e.g. moonlight forest"
                placeholderTextColor={C.textLight}
                value={keyword}
                onChangeText={setKeyword}
              />
              <TouchableOpacity style={CS.imageSearchBtn} onPress={handleImageSearch}>
                {busyAction === 'images' ? <ActivityIndicator size="small" color="white" /> : <Icon name="magnify" size={18} color="white" />}
              </TouchableOpacity>
            </View>

            <View style={CS.imageGrid}>
              {images.map((img) => (
                <TouchableOpacity key={img.id} onPress={() => insertImageBlock(img)} activeOpacity={0.85} style={CS.gridItem}>
                  <Image source={{ uri: img.thumbUrl }} style={CS.gridImage} />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* ── Save button ── */}
          <Animated.View style={[CS.saveWrap, { transform: [{ scale: saveScale }] }]}>
            <TouchableOpacity
              style={CS.saveBtn}
              onPress={handleSave}
              activeOpacity={0.9}
            >
              <LinearGradient colors={[C.orange, '#C05510']} style={CS.saveBtnGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Icon name="feather" size={20} color="white" />
                <Text style={CS.saveBtnTxt}>Publish Story</Text>
                <View style={CS.saveBtnArrow}>
                  <Icon name="arrow-right" size={16} color={C.orange} />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Draft option */}
          <TouchableOpacity style={CS.draftBtn}>
            <Icon name="content-save-outline" size={18} color={C.textLight} />
            <Text style={CS.draftTxt}>Save as Draft</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const CS = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },

  orb1: { position: 'absolute', top: -60, right: -60, width: 180, height: 180, borderRadius: 90, backgroundColor: C.orangePale, opacity: 0.55 },
  orb2: { position: 'absolute', top: 280, left: -60, width: 160, height: 160, borderRadius: 80, backgroundColor: C.purplePale, opacity: 0.45 },

  // Header
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end',
    paddingHorizontal: 20, paddingTop: SAFE + 16, marginBottom: 24,
  },
  backBtn: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.surface,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 10, elevation: 5,
  },
  headerEye: { fontSize: 11, color: C.textLight, fontWeight: '700', letterSpacing: 1.5, marginBottom: 3, textAlign: 'center' },
  headerTitle: { fontSize: 32, fontWeight: '900', color: C.text, letterSpacing: -0.5, textAlign: 'center' },

  scroll: { paddingBottom: 48 },

  // Cover
  coverPicker: {
    marginHorizontal: 20, borderRadius: 24, overflow: 'hidden', marginBottom: 28, height: 200,
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.18, shadowRadius: 18, elevation: 10,
  },
  coverImg: { width: '100%', height: '100%' },
  coverPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 },
  coverIconRing: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 4,
  },
  coverPickerTitle: { fontSize: 17, fontWeight: '800', color: C.text, letterSpacing: -0.2 },
  coverPickerSub: { fontSize: 13, fontWeight: '500', color: C.textMed },
  coverEditBadge: {
    position: 'absolute', top: 14, right: 14,
    width: 36, height: 36, borderRadius: 18, overflow: 'hidden',
    justifyContent: 'center', alignItems: 'center',
  },

  // Form
  form: { paddingHorizontal: 20 },

  chipRow: { flexDirection: 'row', gap: 10, marginBottom: 4, flexWrap: 'wrap' },
  ageChip: {
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 9,
    backgroundColor: C.surface,
    borderWidth: 1.5, borderColor: 'rgba(180,150,110,0.2)',
    shadowColor: C.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2,
  },
  ageChipActive: { backgroundColor: C.orange, borderColor: C.orange },
  ageChipTxt: { fontSize: 13, fontWeight: '700', color: C.textMed },
  ageChipTxtActive: { color: 'white' },

  genreGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 18 },
  genreChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8,
    borderWidth: 1.5,
  },
  genreLabel: { fontSize: 13, fontWeight: '700' },
  aiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  aiChip: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: 'rgba(180,150,110,0.25)',
    minWidth: 108,
    alignItems: 'center',
  },
  aiChipText: { fontSize: 12, fontWeight: '700', color: C.textMed },
  imageSearchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  imageSearchInput: {
    flex: 1,
    backgroundColor: C.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(180,150,110,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: C.text,
  },
  imageSearchBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: C.orange,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  gridItem: {
    width: (width - 56) / 3,
    height: (width - 56) / 3,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gridImage: { width: '100%', height: '100%' },

  // Save
  saveWrap: { marginHorizontal: 20, marginTop: 8, marginBottom: 12 },
  saveBtn: {
    borderRadius: 22, overflow: 'hidden',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.38, shadowRadius: 18, elevation: 12,
  },
  saveBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 18 },
  saveBtnTxt: { fontSize: 17, fontWeight: '800', color: 'white', letterSpacing: -0.2 },
  saveBtnArrow: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: 'white',
    justifyContent: 'center', alignItems: 'center',
  },

  draftBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: 14,
  },
  draftTxt: { fontSize: 14, fontWeight: '600', color: C.textLight },
});