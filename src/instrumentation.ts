// Next.js Instrumentation — runs once when the server starts.
// This ensures .env.local is loaded before any DB connections,
// especially in standalone mode where Next.js may not auto-load it.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Only load dotenv in the Node.js runtime (not Edge)
    const dotenv = await import('dotenv');
    dotenv.config();
  }
}
