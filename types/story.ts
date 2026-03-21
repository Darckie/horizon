// // types/story.ts
export type StoryTextBlock = {
  id: string;
  type: 'text';
  text: string;
};

export type StoryImageBlock = {
  id: string;
  type: 'image';
  url: string;
  alt?: string;
  credit?: string;
};

export type StoryBlock = StoryTextBlock | StoryImageBlock;

export type Story = {
  id: string;
  title: string;
  description?: string;
  tags?: string[];
  coverImage?: string; // remote URL or local URI
  author?: string;
  createdAt?: string;
  rating?: number;
  readTime: string;
  isNew: boolean;
  status?: 'draft' | 'published';
  blocks?: StoryBlock[];
};
