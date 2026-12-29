// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { createDrivePresets } from '../../../src/sims/shared/drive-presets';
import { driveNoteIT } from '../../../src/sims/shared/drive';
import { DEFAULT_BATTERY, DEFAULT_DRIVE } from '../../../src/physics';
import { PRESETS } from '../../../src/sims/kers-braking/model';
import { ribbonScale } from '../../../src/sims/mguk-teardown/stage';

// uPlot (pulled in by drive.ts) reads matchMedia at import time.
vi.hoisted(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }));
});

const pct = (x: number): string => `${Math.round(x * 100)}\u00A0%`;

describe('drive model note', () => {
  it('quotes the efficiencies the model really uses', () => {
    const note = driveNoteIT(false);
    expect(note).toContain(`rendimento macchina ${pct(DEFAULT_DRIVE.efficiency)}`);
    expect(note).toContain(`batteria ${pct(DEFAULT_BATTERY.chargeEfficiency)}`);
    expect(note).not.toMatch(/90[\s\u00A0]%/);
    const withPresets = driveNoteIT(true);
    for (const preset of PRESETS)
      expect(withPresets).toContain(`${pct(preset.values.eta)} nel preset ${preset.id}`);
  });
});

describe('drive preset pressed state', () => {
  it('needs both the power and the efficiency of the preset', () => {
    const presets = createDrivePresets(() => {});
    const pressed = (): string[] =>
      [...presets.element.querySelectorAll('[aria-pressed="true"]')].map(
        (n) => (n as HTMLElement).dataset['preset'] ?? '',
      );
    presets.updatePower(120, 0.95);
    expect(pressed()).toEqual(['2025']);
    presets.updatePower(120, 0.97);
    expect(pressed()).toEqual([]);
    presets.updatePower(350, 0.97);
    expect(pressed()).toEqual(['2026']);
    presets.updatePower(350, 0.95);
    expect(pressed()).toEqual([]);
    presets.dispose();
  });
});

describe('teardown ribbon calibration', () => {
  it('keeps thickness ∝ P down to Pmax / 8', () => {
    const { widthPerWatt, minRadius } = ribbonScale(120e3);
    const radius = (share: number): number => Math.max(minRadius, share * 120e3 * widthPerWatt);
    for (const share of [0.25, 0.4, 0.5]) expect(radius(share)).toBeCloseTo(radius(1) * share, 12);
  });
});
