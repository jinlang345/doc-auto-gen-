import { describe, it, expect } from 'vitest';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import * as fs from 'fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));

await describe('doc-auto-gen', () => {
  it('generates basic documentation', async () => {
    const doc = await import('./index.ts');
    
    expect(doc.generateDocs).toBeTypeOf('function');
  });
});
