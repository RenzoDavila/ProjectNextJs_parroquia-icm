module.exports = [
"[project]/src/instrumentation.ts [instrumentation] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Next.js Instrumentation — runs once when the server starts.
// This ensures .env.local is loaded before any DB connections,
// especially in standalone mode where Next.js may not auto-load it.
__turbopack_context__.s([
    "register",
    ()=>register
]);
async function register() {
    if ("TURBOPACK compile-time truthy", 1) {
        const [{ default: dotenv }, { existsSync }, { resolve }] = await Promise.all([
            __turbopack_context__.A("[project]/node_modules/dotenv/lib/main.js [instrumentation] (ecmascript, async loader)"),
            __turbopack_context__.A("[externals]/fs [external] (fs, cjs, async loader)"),
            __turbopack_context__.A("[externals]/path [external] (path, cjs, async loader)")
        ]);
        const envFile = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : '.env.local';
        const envPath = resolve(process.cwd(), envFile);
        if (existsSync(envPath)) {
            const result = dotenv.config({
                path: envPath
            });
            if (result.error) {
                throw result.error;
            }
        }
    }
}
}),
];

//# sourceMappingURL=src_instrumentation_ts_18ea1a8f._.js.map