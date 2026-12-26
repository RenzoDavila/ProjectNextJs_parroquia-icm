// Next.js Instrumentation — runs once when the server starts.
// This ensures .env.local is loaded before any DB connections,
// especially in standalone mode where Next.js may not auto-load it.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const [{ default: dotenv }, { existsSync }, { resolve }] = await Promise.all([
      import('dotenv'),
      import('fs'),
      import('path'),
    ]);
    const envFile = process.env.NODE_ENV === 'production'
      ? '.env.production'
      : '.env.local';
    const envPath = resolve(process.cwd(), envFile);

    if (existsSync(envPath)) {
      const result = dotenv.config({ path: envPath });
      if (result.error) {
        throw result.error;
      }
    }
  }
}
