import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { resolve } from 'path';

// Validate that the environment is set up correctly
export function validateEnvironment(): void {
  // Check that Prisma client is generated
  const prismaPath = resolve(__dirname, '../../node_modules/.prisma/client');
  if (!existsSync(prismaPath)) {
    console.log('Prisma client not found. Running prisma generate...');
    try {
      execSync('pnpm exec prisma generate', { stdio: 'inherit' });
    } catch {
      console.warn('Could not generate Prisma client. Run "pnpm exec prisma generate" manually.');
    }
  }

  // Check that public/styles.css exists
  const cssPath = resolve(__dirname, '../public/styles.css');
  if (!existsSync(cssPath)) {
    console.log('CSS not built. Run "pnpm build:css" to generate styles.');
  }
}