export const SHOT_SIZES: readonly string[];
export const CAMERA_MOVEMENTS: readonly string[];

export interface ShotInput {
  scene: string | number;
  shot: string;
  size: string;
  movement?: string;
  lensMm?: number;
  durationSec?: number;
  setupMin?: number;
  description: string;
  audio?: string;
}

export interface NormalizedShot extends Required<Omit<ShotInput, 'scene'>> {
  scene: string;
  code: string;
}

export interface ShotListValidation {
  valid: boolean;
  errors: string[];
  shots: NormalizedShot[];
  summary: {
    shotCount: number;
    sceneCount: number;
    totalRuntimeSec: number;
    totalSetupMin: number;
    estimatedShootHours: number;
  };
}

export function validateShotList(shots: ShotInput[]): ShotListValidation;
export function shotListToCsv(shots: NormalizedShot[]): string;
export function shotListToMarkdown(shots: NormalizedShot[]): string;
