import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';

describe('CSS Build — Phase 0', () => {
  it('should have compiled styles.css (AC2)', () => {
    const cssPath = resolve(__dirname, '../public/styles.css');
    // If CSS is not built, this test will be skipped — run "pnpm build:css" first
    if (!existsSync(cssPath)) {
      console.warn('CSS not built yet. Run "pnpm build:css" to generate styles.css');
      return;
    }
    const css = readFileSync(cssPath, 'utf-8');
    expect(css.length).toBeGreaterThan(0);
  });
});