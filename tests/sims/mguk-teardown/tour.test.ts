// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTour, PART_INFO } from '../../../src/sims/mguk-teardown/tour';

describe('teardown tour', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('steps through the parts, holds its place while the tab is hidden, and stops', () => {
    vi.useFakeTimers();
    const steps: string[] = [];
    const states: boolean[] = [];
    const tour = createTour({
      onStep: (id) => steps.push(id),
      onState: (on) => states.push(on),
      stepMs: 100,
    });
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    tour.start();
    vi.advanceTimersByTime(100);
    hidden.mockReturnValue(true);
    vi.advanceTimersByTime(500);
    hidden.mockReturnValue(false);
    vi.advanceTimersByTime(100);
    expect(steps).toEqual(PART_INFO.slice(0, 3).map((p) => p.id));
    tour.stop();
    vi.advanceTimersByTime(500);
    expect(steps).toHaveLength(3);
    expect(states).toEqual([true, false]);
    tour.dispose();
  });
});
