import { describe, it, expect } from 'vitest';
import { ROADMAP_PHASES, ALL_TOPICS, TOPICS_BY_ID, CAPSTONE_PROJECTS } from '../index';

describe('iOS Roadmap Curriculum Integrity', () => {
  it('contains all 12 roadmap phases in order and omits Objective-C track', () => {
    expect(ROADMAP_PHASES).toHaveLength(12);
    ROADMAP_PHASES.forEach((phase, index) => {
      expect(phase.order).toBe(index + 1);
      expect(phase.topicIds.length).toBeGreaterThan(0);
    });

    const hasObjCTopic = ALL_TOPICS.some(
      (t) =>
        t.id.includes('objective-c') ||
        t.title.toLowerCase().includes('objective-c') ||
        t.roadmapNodes.some((n) => n.toLowerCase().includes('objective-c'))
    );
    expect(hasObjCTopic).toBe(false);
  });

  it('has unique topic IDs and consistent phase references', () => {
    const ids = ALL_TOPICS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);

    const phaseTopicIds = ROADMAP_PHASES.flatMap((p) => p.topicIds);
    expect(phaseTopicIds.length).toBe(ALL_TOPICS.length);

    for (const topic of ALL_TOPICS) {
      const parentPhase = ROADMAP_PHASES.find((p) => p.id === topic.phaseId);
      expect(parentPhase).toBeDefined();
      expect(parentPhase?.topicIds).toContain(topic.id);
    }
  });

  it('ensures every topic has complete key points, examples, pitfalls, bug-hunt, lab, quiz and verified https sources', () => {
    for (const topic of ALL_TOPICS) {
      expect(topic.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(topic.examples.length).toBeGreaterThanOrEqual(1);
      expect(topic.pitfalls.length).toBeGreaterThanOrEqual(1);

      const correctBugOptions = topic.bugHunt.options.filter((o) => o.isCorrect);
      expect(correctBugOptions).toHaveLength(1);

      expect(topic.xcodeLab.steps.length).toBeGreaterThanOrEqual(3);
      expect(topic.xcodeLab.acceptanceCriteria.length).toBeGreaterThanOrEqual(1);

      expect(topic.quiz.length).toBeGreaterThanOrEqual(2);
      for (const q of topic.quiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }

      expect(topic.sources.length).toBeGreaterThanOrEqual(2);
      const hasPrimaryOfficial = topic.sources.some(
        (s) => s.kind === 'official' || s.kind === 'wwdc' || s.kind === 'repo'
      );
      expect(hasPrimaryOfficial).toBe(true);
      for (const s of topic.sources) {
        expect(s.url.startsWith('https://')).toBe(true);
      }
    }
  });

  it('ensures core Swift and SwiftUI lessons include step-by-step narrative concepts', () => {
    const coreNarrativeIds = [
      'swift-variables-types-control',
      'swift-functions-optionals-closures',
      'swift-oop-protocols-generics',
      'memory-management-arc',
      'swiftui-components-layout',
      'swiftui-basics-state',
      'swiftui-navigation',
    ];
    for (const id of coreNarrativeIds) {
      const topic = TOPICS_BY_ID[id];
      expect(topic).toBeDefined();
      expect(topic.concepts?.length).toBeGreaterThanOrEqual(2);
      for (const section of topic.concepts ?? []) {
        expect(section.narrative.length).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('ensures capstone projects reference existing topics', () => {
    expect(CAPSTONE_PROJECTS).toHaveLength(3);
    for (const project of CAPSTONE_PROJECTS) {
      expect(project.relatedTopicIds.length).toBeGreaterThanOrEqual(3);
      for (const id of project.relatedTopicIds) {
        expect(TOPICS_BY_ID[id]).toBeDefined();
      }
    }
  });
});
