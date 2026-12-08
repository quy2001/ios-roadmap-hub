import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { sanitizeProgressState, useLearningProgress } from '../useLearningProgress';

describe('useLearningProgress security & sanitization', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('rejects non-object payloads (arrays, primitives, null)', () => {
    expect(sanitizeProgressState(null)).toBeNull();
    expect(sanitizeProgressState('bad')).toBeNull();
    expect(sanitizeProgressState(123)).toBeNull();
    expect(sanitizeProgressState(['a', 'b'])).toBeNull();
  });

  it('strips invalid status values, corrupt quizScores, and prototype-pollution keys', () => {
    const raw = JSON.parse(`{
      "__proto__": {"polluted": true},
      "statuses": {
        "swift-variables-types-control": "completed",
        "bad-topic": "hacked_status"
      },
      "quizScores": {
        "swift-variables-types-control": {"score": 2, "total": 2},
        "invalid-score": {"score": 99, "total": 2},
        "zero-total": {"score": 0, "total": 0}
      },
      "notes": {
        "swift-variables-types-control": "Ghi chú hợp lệ",
        "bad-note": {"not": "a string"}
      },
      "theme": "neon-green",
      "showFlutterBridge": "not-boolean"
    }`);

    const clean = sanitizeProgressState(raw);
    expect(clean).not.toBeNull();
    expect(clean?.statuses).toEqual({ 'swift-variables-types-control': 'completed' });
    expect(clean?.quizScores).toEqual({
      'swift-variables-types-control': { score: 2, total: 2 },
    });
    expect(clean?.notes).toEqual({ 'swift-variables-types-control': 'Ghi chú hợp lệ' });
    expect(clean?.theme).toBe('dark');
    expect(clean?.showFlutterBridge).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(clean?.statuses, '__proto__')).toBe(false);
  });

  it('rejects oversized or malformed JSON in importProgress without crashing', () => {
    const { result } = renderHook(() => useLearningProgress());

    act(() => {
      expect(result.current.importProgress('not valid json')).toBe(false);
      expect(result.current.importProgress('[]')).toBe(false);
      expect(result.current.importProgress('{"a": "' + 'x'.repeat(2_000_050) + '"}')).toBe(false);
    });
  });
});
