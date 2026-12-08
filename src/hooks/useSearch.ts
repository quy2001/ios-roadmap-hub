import { useMemo } from 'react';
import type { RoadmapTopic, TopicTrack } from '../types/roadmap';

export function useTopicFilter(
  topics: RoadmapTopic[],
  query: string,
  trackFilter: TopicTrack | 'all'
) {
  return useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return topics.filter((topic) => {
      if (trackFilter !== 'all' && topic.track !== trackFilter) {
        return false;
      }
      if (!normalized) return true;

      const searchableParts = [
        topic.title,
        topic.englishTitle,
        topic.summary,
        ...topic.roadmapNodes,
        ...topic.keyPoints,
        topic.flutterBridge?.equivalent ?? '',
        ...(topic.flutterBridge?.keyDifferences ?? []),
        ...topic.pitfalls.map((p) => `${p.title} ${p.symptom} ${p.rootCause}`),
        ...topic.examples.map((e) => `${e.title} ${e.goodCode}`),
      ];

      return searchableParts.some((part) => part.toLowerCase().includes(normalized));
    });
  }, [topics, query, trackFilter]);
}
