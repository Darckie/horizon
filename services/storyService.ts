import { api } from './api';
import { Story, StoryBlock } from '../types/story';

export type CreateStoryPayload = {
  userId: string;
  title: string;
  description?: string;
  tags?: string[];
  blocks: StoryBlock[];
  status?: 'draft' | 'published';
  coverImage?: string;
};

export async function fetchStories(userId: string) {
  const { data } = await api.get<{ stories: Story[] }>('/stories', { params: { userId } });
  return data.stories;
}

export async function fetchStoryById(id: string) {
  const { data } = await api.get<{ story: Story }>(`/stories/${id}`);
  return data.story;
}

export async function createStory(payload: CreateStoryPayload) {
  const { data } = await api.post<{ story: Story }>('/stories', payload);
  return data.story;
}

export async function updateStory(id: string, payload: Partial<CreateStoryPayload>) {
  const { data } = await api.put<{ story: Story }>(`/stories/${id}`, payload);
  return data.story;
}

export async function deleteStory(id: string) {
  await api.delete(`/stories/${id}`);
}
