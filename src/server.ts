import app from './app';
import { config } from './config';
import { validateEnvironment } from './config/validate';

// Validate environment setup
validateEnvironment();

app.listen(config.port, () => {
  console.log(`🚀 Server running on http://localhost:${config.port}`);
  console.log(`📦 Environment: ${config.nodeEnv}`);
});

export default app;