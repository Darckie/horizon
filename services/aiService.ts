import { api } from './api';

type AiRequest = {
  content?: string;
  tone?: string;
  prompt?: string;
};

type AiResponse = {
  result: string;
};

async function callAi(path: string, payload: AiRequest) {
  const { data } = await api.post<AiResponse>(path, payload);
  return data.result;
}

export function continueStory(content: string) {
  return callAi('/ai/continue', { content });
}

export function improveWriting(content: string) {
  return callAi('/ai/improve', { content });
}

export function changeTone(content: string, tone: string) {
  return callAi('/ai/tone', { content, tone });
}

export function generateIdea(prompt: string) {
  return callAi('/ai/ideas', { prompt });
}
