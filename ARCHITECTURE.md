# Micro-Frontend Architecture Diagram

## System Architecture

```
                    ┌─────────────────────────────────────────┐
                    │         Browser Window                   │
                    │  http://localhost:9000                   │
                    └──────────────┬──────────────────────────┘
                                   │
                    ┌──────────────▼──────────────────────────┐
                    │      Root Config Application             │
                    │      (Shell / Orchestrator)              │
                    │                                          │
                    │  ┌────────────────────────────────────┐ │
                    │  │  Single-SPA Framework              │ │
                    │  │  - Application registration        │ │
                    │  │  - Routing & navigation            │ │
                    │  │  - Lifecycle management            │ │
                    │  └────────────────────────────────────┘ │
                    │                                          │
                    │  ┌────────────────────────────────────┐ │
                    │  │  SystemJS Import Map               │ │
                    │  │  - Module resolution               │ │
                    │  │  - Shared dependencies (React)     │ │
                    │  │  - Micro-app URLs                  │ │
                    │  └────────────────────────────────────┘ │
                    │                                          │
                    │  ┌────────────────────────────────────┐ │
                    │  │  Authentication Service            │ │
                    │  │  - Mock login/logout               │ │
                    │  │  - User state management           │ │
                    │  │  - Auth change listeners           │ │
                    │  └────────────────────────────────────┘ │
                    │                                          │
                    │  ┌────────────────────────────────────┐ │
                    │  │  Global Navigation                 │ │
                    │  │  - Route links                     │ │
                    │  │  - User menu                       │ │
                    │  │  - Theme toggle                    │ │
                    │  └────────────────────────────────────┘ │
                    └──────┬────────┬─────────┬──────────────┘
                           │        │         │
        ┌──────────────────┘        │         └─────────────────┐
        │                           │                           │
┌───────▼────────┐        ┌────────▼────────┐        ┌────────▼────────┐
│   Dashboard    │        │    Products     │        │    Settings     │
│  Micro-App     │        │   Micro-App     │        │   Micro-App     │
│                │        │                 │        │                 │
│  Port: 3001    │        │   Port: 3002    │        │   Port: 3003    │
│                │        │                 │        │                 │
│  Routes:       │        │   Routes:       │        │   Routes:       │
│  - /           │        │   - /products   │        │   - /settings   │
│  - /dashboard  │        │                 │        │                 │
│                │        │                 │        │                 │
│  Features:     │        │   Features:     │        │   Features:     │
│  • Stats       │        │   • Catalog     │        │   • Prefs       │
│  • Activity    │        │   • Search      │        │   • Privacy     │
│  • User info   │        │   • Filters     │        │   • Theme       │
│  • Actions     │        │   • Details     │        │   • Account     │
└────────┬───────┘        └────────┬────────┘        └────────┬────────┘
         │                         │                          │
         │                         │                          │
         └─────────────────────────┼──────────────────────────┘
                                   │
                        ┌──────────▼──────────┐
                        │   Shared Utils      │
                        │   Library           │
                        │                     │
                        │   Port: 4000        │
                        │                     │
                        │   Exports:          │
                        │   • Event Bus       │
                        │   • State Manager   │
                        │   • Utilities       │
                        │     - Formatting    │
                        │     - Validation    │
                        │     - Storage       │
                        │     - Helpers       │
                        └─────────────────────┘
```

## Communication Flow

```
┌────────────────────────────────────────────────────────────┐
│                      Event Flow                             │
└────────────────────────────────────────────────────────────┘

1. User Authentication:
   ┌──────┐    login()    ┌──────────┐    notify    ┌──────────┐
   │ User │──────────────>│  Auth    │─────────────>│  All     │
   │      │               │ Service  │              │  Apps    │
   └──────┘               └──────────┘              └──────────┘

2. Theme Change:
   ┌──────┐   toggle()    ┌──────────┐   dispatch   ┌──────────┐
   │ User │──────────────>│  Root    │─────────────>│  Event   │
   │      │               │  Config  │   'theme-    │          │
   └──────┘               └──────────┘   changed'   └─────┬────┘
                                                           │
                              ┌────────────────────────────┘
                              │
                    ┌─────────▼──────────┐
                    │  All Apps Listen   │
                    │  & Update Styles   │
                    └────────────────────┘

3. Inter-App Communication:
   ┌──────────┐   emit()     ┌──────────┐    on()    ┌──────────┐
   │  App A   │─────────────>│  Event   │───────────>│  App B   │
   │          │  'event'     │  Bus     │  listener  │          │
   └──────────┘              └──────────┘            └──────────┘

4. Shared State:
   ┌──────────┐    set()     ┌──────────┐  subscribe ┌──────────┐
   │  Any App │─────────────>│  State   │───────────>│  Any App │
   │          │   'key'      │ Manager  │   'key'    │          │
   └──────────┘              └──────────┘            └──────────┘
```

## Module Loading Sequence

```
┌─────────────────────────────────────────────────────────────┐
│                  Application Bootstrap                       │
└─────────────────────────────────────────────────────────────┘

1. Browser loads http://localhost:9000
   │
   ├─> Load index.ejs HTML
   │   ├─> Parse SystemJS import map
   │   └─> Load SystemJS library from CDN
   │
2. SystemJS imports @micro-frontends/root-config
   │
   ├─> Execute root-config.js
   │   ├─> Import single-spa
   │   ├─> Import single-spa-layout
   │   ├─> Parse layout template
   │   ├─> Register applications
   │   └─> Start single-spa
   │
3. User navigates to /dashboard
   │
   ├─> Single-SPA checks activity function
   │   └─> Dashboard should be active
   │
   ├─> SystemJS imports @micro-frontends/dashboard
   │   ├─> Load dashboard bundle from localhost:3001
   │   ├─> Resolve React (already loaded from CDN)
   │   └─> Execute dashboard code
   │
   ├─> Call dashboard.bootstrap()
   │   └─> One-time initialization
   │
   └─> Call dashboard.mount()
       └─> Render React app to DOM

4. User navigates to /products
   │
   ├─> Call dashboard.unmount()
   │   └─> Cleanup dashboard React app
   │
   ├─> SystemJS imports @micro-frontends/products (lazy)
   │
   ├─> Call products.bootstrap()
   │
   └─> Call products.mount()
       └─> Render products React app
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                    Technology Layers                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      Browser Runtime                         │
│  - Modern ES6+ JavaScript                                    │
│  - CSS3 with custom properties                               │
│  - LocalStorage for persistence                              │
└─────────────────────────────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                 Orchestration Layer                          │
│  - Single-SPA (v5.9.5)      - Application lifecycle         │
│  - Single-SPA Layout        - Declarative routing           │
│  - SystemJS (v6.14.2)       - Module loading                │
└─────────────────────────────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                  Framework Layer                             │
│  - React 18.2.0             - Shared from CDN               │
│  - React-DOM 18.2.0         - Shared from CDN               │
│  - Single-SPA-React         - React adapter                 │
└─────────────────────────────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                  Application Layer                           │
│  - Root Config (Shell)                                       │
│  - Dashboard Micro-App                                       │
│  - Products Micro-App                                        │
│  - Settings Micro-App                                        │
│  - Shared Utils Library                                      │
└─────────────────────────────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                    Build Layer                               │
│  - Webpack 5                - Module bundling               │
│  - Babel                    - JavaScript transpilation      │
│  - Webpack Dev Server       - Development server            │
│  - CSS Loader               - Style handling                │
└─────────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Production Deployment                      │
└─────────────────────────────────────────────────────────────┘

                    ┌─────────────────┐
                    │   CDN / Edge    │
                    │   - React       │
                    │   - React-DOM   │
                    │   - Single-SPA  │
                    └─────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                      Static Hosting                          │
│                   (S3, Netlify, Vercel)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  /                          → root-config/dist/              │
│  /root-config.js           → root-config bundle              │
│                                                               │
│  /dashboard.js             → app-dashboard/dist/             │
│  /products.js              → app-products/dist/              │
│  /settings.js              → app-settings/dist/              │
│  /shared-utils.js          → shared-utils/dist/              │
│                                                               │
└─────────────────────────────────────────────────────────────┘

Benefits:
✓ Independent deployments - Update one app without touching others
✓ Cached shared dependencies - React loaded once
✓ Lazy loading - Only load apps when needed
✓ Team autonomy - Different teams can own different apps
✓ Technology flexibility - Can use different React versions per app
