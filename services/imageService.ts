import { api } from './api';

export type ImageSearchItem = {
  id: string;
  thumbUrl: string;
  fullUrl: string;
  alt?: string;
  author?: string;
};

export async function searchImages(query: string) {
  const { data } = await api.get<{ images: ImageSearchItem[] }>('/images/search', {
    params: { query },
  });
  return data.images;
}
