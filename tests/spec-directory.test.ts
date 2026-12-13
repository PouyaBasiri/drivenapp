import { existsSync } from 'fs';
import { resolve } from 'path';

describe('Spec Directory — Phase 0', () => {
  const requiredDirs = [
    '01-landing-page',
    '02-skill-list',
    '03-skill-single',
    '04-auth',
    '05-user-panel',
    '06-admin-panel',
    'data-models',
  ];

  for (const dir of requiredDirs) {
    it(`should have specs/${dir}/ directory (AC8)`, () => {
      const dirPath = resolve(__dirname, `../specs/${dir}`);
      expect(existsSync(dirPath)).toBe(true);
    });
  }
});