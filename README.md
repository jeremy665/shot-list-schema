# shot-list-schema

Zero-dependency TypeScript/ESM schema, validator, shoot-time estimator, and CSV/Markdown exporter for film and video shot lists.

Built alongside the free browser shot-list builder at [shotlisttemplate.com](https://shotlisttemplate.com).

## Install

```bash
npm install shot-list-schema
```

## Usage

```js
import { validateShotList, shotListToCsv, shotListToMarkdown } from 'shot-list-schema';

const result = validateShotList([
  { scene: 1, shot: 'A', size: 'WS', movement: 'Static', lensMm: 24, durationSec: 6, setupMin: 20, description: 'Establishing shot of workshop' },
  { scene: 1, shot: 'B', size: 'CU', movement: 'Dolly In', lensMm: 85, durationSec: 8, setupMin: 15, description: 'Hands assembling product' },
]);

console.log(result.summary); // { shotCount: 2, sceneCount: 1, totalRuntimeSec: 14, ... }
console.log(shotListToMarkdown(result.shots));
```

## License

MIT
