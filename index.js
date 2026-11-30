export const SHOT_SIZES = ['EWS', 'WS', 'MWS', 'MS', 'MCU', 'CU', 'ECU', 'OTS', 'POV', 'INSERT'];
export const CAMERA_MOVEMENTS = ['Static', 'Pan', 'Tilt', 'Dolly In', 'Dolly Out', 'Track', 'Handheld', 'Gimbal', 'Crane', 'Drone'];

/**
 * Validate and normalize an array of film/video production shots.
 * @param {Array<object>} shots
 */
export function validateShotList(shots) {
  if (!Array.isArray(shots)) throw new TypeError('shots must be an array');
  const errors = [];
  const normalized = shots.map((s, idx) => {
    const row = idx + 1;
    const scene = String(s?.scene ?? '1').trim();
    const shot = String(s?.shot ?? String.fromCharCode(65 + (idx % 26))).trim();
    const size = String(s?.size ?? 'MS').toUpperCase().trim();
    const movement = String(s?.movement ?? 'Static').trim();
    const lensMm = Number(s?.lensMm ?? 35);
    const durationSec = Number(s?.durationSec ?? 5);
    const setupMin = Number(s?.setupMin ?? 15);
    const description = String(s?.description ?? '').trim();
    const audio = String(s?.audio ?? 'Boom + Lav').trim();

    if (!SHOT_SIZES.includes(size)) errors.push(`Row ${row}: unknown shot size "${size}"`);
    if (!Number.isFinite(durationSec) || durationSec <= 0) errors.push(`Row ${row}: durationSec must be > 0`);
    if (!Number.isFinite(setupMin) || setupMin < 0) errors.push(`Row ${row}: setupMin must be >= 0`);
    if (!description) errors.push(`Row ${row}: description is required`);

    return { scene, shot, code: `${scene}${shot}`, size, movement, lensMm, durationSec, setupMin, description, audio };
  });

  const totalRuntimeSec = normalized.reduce((a, s) => a + s.durationSec, 0);
  const totalSetupMin = normalized.reduce((a, s) => a + s.setupMin, 0);
  const byScene = {};
  for (const s of normalized) {
    byScene[s.scene] = (byScene[s.scene] || 0) + 1;
  }

  return {
    valid: errors.length === 0,
    errors,
    shots: normalized,
    summary: {
      shotCount: normalized.length,
      sceneCount: Object.keys(byScene).length,
      totalRuntimeSec,
      totalSetupMin,
      estimatedShootHours: Number(((totalSetupMin + totalRuntimeSec / 60) / 60).toFixed(2)),
    },
  };
}

export function shotListToCsv(shots) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const header = ['Shot', 'Scene', 'Size', 'Movement', 'Lens (mm)', 'Duration (s)', 'Setup (min)', 'Description', 'Audio'];
  const rows = shots.map((s) => [s.code || `${s.scene}${s.shot}`, s.scene, s.size, s.movement, s.lensMm, s.durationSec, s.setupMin, s.description, s.audio]);
  return [header, ...rows].map((r) => r.map(esc).join(',')).join('\n') + '\n';
}

export function shotListToMarkdown(shots) {
  const lines = [
    '| Shot | Size | Move | Lens | Dur | Description | Audio |',
    '| --- | --- | --- | ---: | ---: | --- | --- |',
  ];
  for (const s of shots) {
    lines.push(`| ${s.code || s.scene + s.shot} | ${s.size} | ${s.movement} | ${s.lensMm}mm | ${s.durationSec}s | ${String(s.description).replace(/\|/g, '/')} | ${s.audio} |`);
  }
  return lines.join('\n') + '\n';
}
