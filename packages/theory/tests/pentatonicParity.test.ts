import { describe, expect, it } from 'vitest';
import { CHROMATIC_NOTES, PentatonicTypes, ScaleTypes } from '../src/constants';
import { getPentatonicNotes, getScaleNotes } from '../src/scales';

const PENTATONIC_PAIRS = [
  [ScaleTypes.PentatonicMajor, PentatonicTypes.Major],
  [ScaleTypes.PentatonicMinor, PentatonicTypes.Minor],
] as const;

describe('pentatonic scales', () => {
  it('getScaleNotes matches getPentatonicNotes in every key', () => {
    for (const [scaleType, pentatonicType] of PENTATONIC_PAIRS) {
      for (const root of CHROMATIC_NOTES) {
        expect(getScaleNotes(root, scaleType)).toEqual(
          getPentatonicNotes(root, pentatonicType)
        );
      }
    }
  });
});
