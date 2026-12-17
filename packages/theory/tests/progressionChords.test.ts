import { describe, expect, it } from 'vitest';
import { getChordByDegree } from '../src/chords';
import {
  CHROMATIC_NOTES,
  Modes,
  Notes,
  ProgressionIds,
} from '../src/constants';
import {
  PROGRESSION_DEFINITIONS,
  getProgressionInKey,
} from '../src/progressions';

describe('getProgressionInKey across the catalog', () => {
  it('matches getChordByDegree for every progression in every key', () => {
    for (const id of Object.values(ProgressionIds)) {
      for (const root of CHROMATIC_NOTES) {
        expect(getProgressionInKey(id, root)).toEqual(
          PROGRESSION_DEFINITIONS[id].degrees.map((degree) =>
            getChordByDegree(degree, root, Modes.Ionian)
          )
        );
      }
    }
  });

  it('returns a separate object for each repeated degree', () => {
    const chords = getProgressionInKey(ProgressionIds.TwelveBarBlues, Notes.C);
    expect(new Set(chords).size).toBe(chords.length);
  });
});
