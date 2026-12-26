module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/constants.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Site Configuration
__turbopack_context__.s([
    "AUTH_CONFIG",
    ()=>AUTH_CONFIG,
    "EXTERNAL_LINKS",
    ()=>EXTERNAL_LINKS,
    "GROUP_CATEGORIES",
    ()=>GROUP_CATEGORIES,
    "HERO_SLIDES",
    ()=>HERO_SLIDES,
    "MASS_PRICING",
    ()=>MASS_PRICING,
    "MASS_SCHEDULE",
    ()=>MASS_SCHEDULE,
    "NAV_ITEMS",
    ()=>NAV_ITEMS,
    "OFFICE_HOURS",
    ()=>OFFICE_HOURS,
    "PAYMENT_INFO",
    ()=>PAYMENT_INFO,
    "SITE_CONFIG",
    ()=>SITE_CONFIG,
    "SOCIAL_LINKS",
    ()=>SOCIAL_LINKS
]);
const SITE_CONFIG = {
    name: "Parroquia del Inmaculado Corazón de María - Miraflores, Arequipa",
    shortName: "ParroquiaICM",
    description: "Administrada por los Misioneros Claretianos. Miraflores - Arequipa",
    phone: "(054) 222191",
    whatsapp: "932408576",
    email: "icmpamiraflores@gmail.com",
    address: "Calle Tacna 540 - A, Miraflores - Arequipa - Perú",
    postalBox: "550"
};
const SOCIAL_LINKS = {
    facebook: "https://www.facebook.com/profile.php?id=100064383386052",
    youtube: "#",
    instagram: "https://www.instagram.com/picmaqp",
    tiktok: "#",
    facebookLive: "https://web.facebook.com/parroquia.miraflores.arequipa/live/"
};
const NAV_ITEMS = [
    {
        name: "Inicio",
        href: "/"
    },
    {
        name: "Nosotros",
        href: "/nosotros"
    },
    {
        name: "Horarios",
        href: "/horarios"
    },
    {
        name: "Servicios",
        href: "/servicios"
    },
    {
        name: "Galería",
        href: "/galeria"
    },
    {
        name: "Contáctanos",
        href: "/contacto"
    }
];
const MASS_SCHEDULE = {
    weekdays: {
        morning: [
            "6:00 a.m.",
            "7:00 a.m.",
            "9:00 a.m."
        ],
        afternoon: [
            "7:00 p.m."
        ]
    },
    saturdays: {
        morning: [
            "6:00 a.m.",
            "7:00 a.m.",
            "9:00 a.m."
        ],
        afternoon: [
            "6:00 p.m."
        ]
    },
    sundays: {
        morning: [
            "7:00 a.m.",
            "9:00 a.m.",
            "11:00 a.m."
        ],
        afternoon: [
            "6:00 p.m."
        ]
    },
    chapels: {
        santaRosa: {
            name: "Capilla Sta. Rosa de Lima",
            address: "Jr. José Sabogal 1111 - Umacollo",
            weekdays: [
                "7:00 a.m.",
                "6:30 p.m."
            ],
            sundays: [
                "7:00 a.m.",
                "6:30 p.m."
            ]
        }
    }
};
const OFFICE_HOURS = {
    weekdays: {
        morning: {
            start: "8:00 a.m.",
            end: "12:30 p.m."
        },
        afternoon: {
            start: "4:00 p.m.",
            end: "6:30 p.m."
        }
    },
    saturday: {
        morning: {
            start: "9:00 a.m.",
            end: "12:00 m."
        }
    }
};
const MASS_PRICING = {
    simple: 30,
    novenario: 270,
    caboAno: 30,
    communal: 10,
    regular: 40,
    withGuitar: 60,
    withOrgan: 80,
    withOrganDuo: 90
};
const PAYMENT_INFO = {
    banco: "BCP",
    cuenta: "21598690368035",
    cci: "00221519869036803522",
    titular: "Parroquia Inmaculado Corazón de María",
    bcp: {
        accountNumber: "21598690368035",
        cci: "00221519869036803522",
        holder: "Parroquia Inmaculado Corazón de María"
    },
    paypal: "picmpaypal@gmail.com",
    yape: "964486230"
};
const GROUP_CATEGORIES = [
    {
        id: "parroquiales",
        name: "Grupos Parroquiales"
    },
    {
        id: "eclesiales",
        name: "Grupos Eclesiales"
    },
    {
        id: "congregacionales",
        name: "Grupos Congregacionales"
    }
];
const HERO_SLIDES = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?q=80&w=2000",
        title: "Parroquia:",
        subtitle: "Del Inmaculado Corazón de María",
        description: "Misioneros Claretianos - Miraflores, Arequipa"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2000",
        title: "Bienvenidos",
        subtitle: "A Nuestra Comunidad",
        description: "Un lugar de fe, esperanza y amor"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=2000",
        title: "Celebremos",
        subtitle: "Nuestra Fe Juntos",
        description: "Misas diarias y dominicales"
    }
];
const EXTERNAL_LINKS = {
    pastoral: {
        facebook: "https://www.facebook.com/304617059718037/",
        tiktok: "https://vm.tiktok.com/ZMeH3WUYy/",
        instagram: "https://instagram.com/pjvc.aqp"
    },
    peruBolivia: {
        website: "http://www.claretianosperubolivia.org",
        parroquias: "https://www.facebook.com/Red-de-Parroquias-Claretianas-PeruBolivia",
        juvenil: "https://www.facebook.com/cmfpjperubolivia/",
        familiar: "https://www.facebook.com/Pastoral-Familiar-Provincial-Claretiana",
        claretWay: "http://www.claret.org/es/claret_way-red-mundial-de-jovenes-claretianos"
    },
    interest: {
        vatican: "http://www.vatican.va/content/vatican/es.html",
        claretianos: "http://www.claret.org/es/",
        arzobispado: "http://www.arzobispadoarequipa.org.pe"
    }
};
// Authentication Configuration
function getJwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        console.warn('⚠️ ADVERTENCIA: JWT_SECRET no está configurado. Usando valor temporal para desarrollo.');
        return 'dev-only-secret-do-not-use-in-production';
    }
    return secret;
}
const AUTH_CONFIG = {
    // Lazy getter: solo se evalúa cuando se accede, no al importar el módulo.
    // Esto evita que el build de Next.js falle por falta de JWT_SECRET.
    get JWT_SECRET () {
        return getJwtSecret();
    },
    JWT_EXPIRES_IN: '7d',
    COOKIE_NAME: 'auth-token'
};
}),
"[project]/src/app/api/auth/me/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jsonwebtoken/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants.ts [app-route] (ecmascript)");
;
;
;
const dynamic = 'force-dynamic';
async function GET(request) {
    const COOKIE_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AUTH_CONFIG"].COOKIE_NAME;
    const JWT_SECRET = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AUTH_CONFIG"].JWT_SECRET;
    try {
        // Obtener token de la cookie
        const token = request.cookies.get(COOKIE_NAME)?.value;
        if (!token) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'No autorizado'
            }, {
                status: 401
            });
        }
        // Verificar token
        const decoded = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].verify(token, JWT_SECRET);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            user: {
                id: decoded.id,
                email: decoded.email,
                name: decoded.name,
                role: decoded.role
            }
        });
    } catch (error) {
        console.error('Error verificando token:', error);
        const response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Token inválido'
        }, {
            status: 401
        });
        response.cookies.delete(COOKIE_NAME);
        return response;
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__28784601._.js.map