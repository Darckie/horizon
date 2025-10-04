// // types/story.ts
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
};
