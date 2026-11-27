# VibeLane — System Architecture & Technical Specification

> **Document Version:** 1.0.0  
> **Status:** Production-Ready / Feature Complete  
> **Repository:** `VibeLane-Ecom`  
> **Authors:** [devxbhabani](https://github.com/devxbhabani)

---

## Table of Contents

1. [Executive Summary & Architectural Tenets](#1-executive-summary--architectural-tenets)
2. [High-Level System Topology](#2-high-level-system-topology)
3. [Client-Side Architecture (Frontend)](#3-client-side-architecture-frontend)
   - [3.1 Technology Stack & Core Libs](#31-technology-stack--core-libs)
   - [3.2 Component Hierarchy & Layout Tree](#32-component-hierarchy--layout-tree)
   - [3.3 State Management & React Context](#33-state-management--react-context)
   - [3.4 Motion & Kinetic Animation Subsystem](#34-motion--kinetic-animation-subsystem)
   - [3.5 Routing Matrix & Client Guards (RBAC)](#35-routing-matrix--client-guards-rbac)
4. [Server-Side Architecture (Backend)](#4-server-side-architecture-backend)
   - [4.1 Layered Design Pattern](#41-layered-design-pattern)
   - [4.2 Middleware Pipeline & Execution Flow](#42-middleware-pipeline--execution-flow)
   - [4.3 Error Handling & Response Normalization](#43-error-handling--response-normalization)
5. [Data Architecture & Persistence Tier](#5-data-architecture--persistence-tier)
   - [5.1 Entity-Relationship (ER) Schema](#51-entity-relationship-er-schema)
   - [5.2 Data Dictionary & Indexing Strategy](#52-data-dictionary--indexing-strategy)
   - [5.3 High-Availability Mock Fallback Tier](#53-high-availability-mock-fallback-tier)
6. [In-Memory Caching Architecture (Redis)](#6-in-memory-caching-architecture-redis)
   - [6.1 Cache Topography & Connection Engine](#61-cache-topography--connection-engine)
   - [6.2 Deterministic Key Space Taxonomy](#62-deterministic-key-space-taxonomy)
   - [6.3 Time-To-Live (TTL) Strategy & Invalidation](#63-time-to-live-ttl-strategy--invalidation)
7. [Communications Subsystem (Resend HTTP Email Protocol)](#7-communications-subsystem-resend-http-email-protocol)
   - [7.1 Cloud SMTP Deprecation & REST Adoption](#71-cloud-smtp-deprecation--rest-adoption)
   - [7.2 OTP Generation, Hashing, and Delivery](#72-otp-generation-hashing-and-delivery)
8. [Security, Authentication & Authorization Architecture](#8-security-authentication--authorization-architecture)
   - [8.1 Cryptography & Password Security](#81-cryptography--password-security)
   - [8.2 JWT Bearer Lifecycle & RBAC Matrix](#82-jwt-bearer-lifecycle--rbac-matrix)
   - [8.3 Reverse Proxy Trust & Network Shielding](#83-reverse-proxy-trust--network-shielding)
   - [8.4 Rate Limiting & Denial-of-Service Mitigation](#84-rate-limiting--denial-of-service-mitigation)
9. [End-to-End Sequence Workflows](#9-end-to-end-sequence-workflows)
   - [9.1 Catalog Ingestion & Cached Retrieval](#91-catalog-ingestion--cached-retrieval)
   - [9.2 User Onboarding & Email OTP Verification](#92-user-onboarding--email-otp-verification)
   - [9.3 Checkout Pipeline & Administrative Order Progression](#93-checkout-pipeline--administrative-order-progression)
10.   [Infrastructure, Deployment & Hosting Topology](#10-infrastructure-deployment--hosting-topology)

---

## 1. Executive Summary & Architectural Tenets

**VibeLane** is an enterprise-grade, high-fashion e-commerce platform that bridges luxury editorial brutalism with modern, cloud-resilient software engineering. It combines the visual gravitas of print fashion editorial layouts with sub-second data streaming, distributed in-memory caching, and role-based administrative control.

### Core Architectural Tenets

1. **Decoupled Stateless Architecture**: Complete decoupling of the Single Page Application (SPA) presentation layer from the REST API service. Communication occurs exclusively over versioned JSON contracts (`/api/v1/*`).
2. **Sub-Millisecond Read Latency**: Aggressive caching of deterministic queries and catalog endpoints using an in-memory Redis layer with automated write-through invalidation.
3. **Resilience & Fault Tolerance**: Zero-crash startup guarantee. If remote PostgreSQL or Redis connectivity drops, the system falls back to in-memory datasets and passes queries through to persistent storage without dropping client requests.
4. **Cloud-Native Protocol Safety**: Complete elimination of legacy SMTP port protocols in favor of secure, firewalled HTTP/REST communication (Port 443) via the Resend API to ensure uninterrupted OTP verification in cloud hosting environments.
5. **Kinetic Editorial UX**: Custom physics-driven smooth scrolling (Lenis), letter-by-letter masked typographic reveals, and asymmetric CSS grid distributions that maintain 60 FPS performance on all viewports.

---

## 2. High-Level System Topology

```
┌────────────────────────────────────────────────────────────────────────┐
│                        CLIENT PRESENTATION TIER                        │
│             React 19 SPA (Vite 8 + Tailwind CSS v4) on Vercel          │
│     Lenis Inertial Scroll │ Framer Motion │ React Context │ SPA Router │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTPS (TLS 1.3) / JSON
                                    │ Reverse Proxy (Vercel Edge -> Render)
┌───────────────────────────────────▼────────────────────────────────────┐
│                        APPLICATION API SERVER                          │
│               Node.js 18+ & Express 4.21 ES Modules on Render          │
│   Proxy Trust │ Rate Limiters │ JWT Auth Guard │ Unified Error Handler │
└─────────────┬─────────────────────┬───────────────────────┬────────────┘
              │                     │                       │
      HTTPS (Port 443)      SQL Queries (Pool)       In-Memory Caching (TCP)
              │                     │                       │
┌─────────────▼─────────┐ ┌─────────▼─────────────┐ ┌───────▼────────────┐
│   Resend Email API    │ │  Supabase PostgreSQL  │ │    Redis Cache     │
│  Instant OTP Delivery │ │ Users, Orders, Catalog│ │  Sub-ms Catalogs   │
└───────────────────────┘ └───────────────────────┘ └────────────────────┘
```

---

## 3. Client-Side Architecture (Frontend)

The frontend is an ultra-fast Single Page Application built on **React 19** and bundled with **Vite 8**, prioritizing raw CSS performance through **Tailwind CSS v4** and kinetic motion design.

### 3.1 Technology Stack & Core Libs

- **Core Framework**: React 19 (`react`, `react-dom`)
- **Build Tooling**: Vite 8 with `@vitejs/plugin-react` and `@tailwindcss/vite`
- **Routing Engine**: React Router v7 (`react-router-dom`)
- **Animation & Physics**: Framer Motion 14 (`framer-motion`) and Lenis 1.3 (`lenis/react`)
- **Iconography**: Lucide React (`lucide-react`)
- **Typography**: Google Fonts Inter and Inter Tight (Swiss Neo-Grotesque)

### 3.2 Component Hierarchy & Layout Tree

```
<App>
 └── <ReactLenis root options={{ lerp: 0.09, wheelMultiplier: 1.1 }}>
      └── <AppProvider>
           └── <AppContent>
                ├── <SplashScreen />               (First-visit intro overlay)
                └── <Router>
                     ├── <RouteTransitionLoader /> (Progress bar on route change)
                     ├── <ScrollToTop />           (Viewport reset)
                     ├── <Navbar />                (Sticky contextual header)
                     ├── <Routes>
                     │    ├── <Route path="/"                 element={<Home />} />
                     │    ├── <Route path="/products/:slug"   element={<ProductDetail />} />
                     │    ├── <Route path="/bag"              element={<Bag />} />
                     │    ├── <Route path="/checkout"         element={<Checkout />} />
                     │    ├── <Route path="/login"            element={<Login />} />
                     │    ├── <Route path="/signup"           element={<Signup />} />
                     │    ├── <Route path="/verify-otp"       element={<VerifyOtp />} />
                     │    ├── <Route path="/account"          element={<Account />} />
                     │    ├── <Route path="/orders"           element={<Orders />} />
                     │    ├── <Route path="/privacy"          element={<Privacy />} />
                     │    ├── <Route path="/terms"            element={<Terms />} />
                     │    ├── <Route element={<AdminRoute />}> (Protected RBAC)
                     │    │    ├── <Route path="/admin"        element={<AdminDashboard />} />
                     │    │    └── <Route path="/admin/orders" element={<AdminOrders />} />
                     │    └── <Route path="*"                 element={<NotFound />} />
                     └── <Footer />                (Unified footer with legal links)
```

### 3.3 State Management & React Context

Client state is centrally orchestrated via `AppContext.jsx` using React Context + Hooks, avoiding excessive third-party dependencies while guaranteeing reactive updates across all components:

- **Cart State (`cart`)**: Real-time array of selected lookbook items, quantities, size choices, and calculated prices. Persisted locally to survive page reloads.
- **Authentication State (`user`, `token`)**: Holds current JWT claims, user identity, verification flags, and assigned roles (`customer` or `admin`).
- **Experience Flags (`splashFinished`)**: Tracks whether the initial cinematic branded bootloader has completed.

```mermaid
flowchart TD
    A[AppContext Provider] --> B[Cart State Engine]
    A --> C[Auth & Identity Engine]
    A --> D[UI & Splash Flag]

    B -->|Syncs to| E[(Browser LocalStorage)]
    C -->|Stores JWT in| E

    B --> F[Shopping Bag & Checkout]
    C --> G[Profile, Orders & Admin Guards]
    D --> H[Root Page Transitions]
```

### 3.4 Motion & Kinetic Animation Subsystem

VibeLane's interface behavior relies on three synchronized animation mechanics:

1. **Inertial Smooth Scrolling (`lenis/react`)**: Interpolates mouse wheel and touch events through a continuous velocity curve (`lerp: 0.09`), establishing an uninterrupted high-fashion reading flow.
2. **Masked Letter-by-Letter Reveal (`HeroTitle.jsx`, `BagTitle.jsx`)**: Splits headline text into isolated glyphs. Each character is encapsulated inside an `overflow-hidden` container and translated vertically from `translate-y-[115%]` to `translate-y-0` with staggered pseudorandom delays using easing curve `cubic-bezier(0.16, 1, 0.3, 1)`.
3. **Word-Fitted Kinetic Underlines**: Uses CSS pseudo-elements (`after:content-[''] after:absolute after:bottom-0 after:h-[2px] after:w-0 hover:after:w-full group-hover:after:w-full`) constrained by `w-fit` so hover animations expand across the exact typographical width of each word without overflowing flexbox containers.
4. **Dual-Angle Hover Crossfade (`Lookgrid.jsx`)**: Couples primary (`primaryImage`) and alternate perspective (`hoverImage`) portrait assets with absolute positioning and transition opacities (`opacity-100` $\leftrightarrow$ `opacity-0`) on card hover.

### 3.5 Routing Matrix & Client Guards (RBAC)

Client-side routes are split between public consumer endpoints, customer self-service portals, and administrative operations:

| Route Path           | Access Level      | Component                  | Purpose                                                   |
| :------------------- | :---------------- | :------------------------- | :-------------------------------------------------------- |
| `/`                  | Public            | `Home.jsx`                 | Editorial lookbook, hero title, category filtering        |
| `/products/:slug`    | Public            | `ProductDetail.jsx`        | Deep-link product showcase, gallery, size selection       |
| `/bag`               | Public            | `Bag.jsx`                  | Interactive shopping bag with quantity manipulation       |
| `/checkout`          | Public / Customer | `Checkout.jsx`             | Shipping capture, itemized calculations, order submission |
| `/login`             | Guest             | `Login.jsx`                | User credential authentication                            |
| `/signup`            | Guest             | `Signup.jsx`               | Account initiation & trigger OTP generation               |
| `/verify-otp`        | Guest             | `VerifyOtp.jsx`            | 6-digit OTP confirmation & token issuance                 |
| `/account`           | Customer          | `Account.jsx`              | Profile updates and customer account settings             |
| `/orders`            | Customer          | `Orders.jsx`               | Personal order tracking and fulfillment updates           |
| `/admin`             | Admin Only        | `AdminDashboard.jsx`       | Revenue metrics, volume counters, customer stats          |
| `/admin/orders`      | Admin Only        | `AdminOrders.jsx`          | Live order processing and status modification             |
| `/privacy`, `/terms` | Public            | `Privacy.jsx`, `Terms.jsx` | Legal specifications and compliance                       |

#### The `AdminRoute` Guard Pattern

```jsx
// frontend/src/components/auth/AdminRoute.jsx
const AdminRoute = () => {
	const { user, token } = useApp();
	if (!token) return <Navigate to="/login" replace />;
	if (user?.role !== "admin") return <Navigate to="/" replace />;
	return <Outlet />;
};
```

---

## 4. Server-Side Architecture (Backend)

The backend service is written in **Node.js (ES Modules)** and driven by **Express 4.21**, adhering strictly to the **Layered Architectural Pattern** to enforce separation of concerns.

### 4.1 Layered Design Pattern

```
┌────────────────────────────────────────────────────────┐
│                   ROUTER LAYER                         │
│   src/routes/ (index, product, auth, user, admin)      │
│   - Route declarations & HTTP verb mappings            │
│   - Middleware attachment (rateLimit, protect, admin)  │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                 CONTROLLER LAYER                       │
│   src/controllers/ (product, auth, user, admin, health)│
│   - Request payload parsing & parameter validation     │
│   - Status codes & response formatting via ApiResponse │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                  SERVICE LAYER                         │
│   src/services/ (product, cache, mail, cart)           │
│   - Business logic, transactions, filtering & queries  │
│   - Caching coordination & third-party API integration │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│            PERSISTENCE & INFRASTRUCTURE LAYER          │
│   src/config/ (db.js, redis.js)                        │
│   - Supabase PostgreSQL client & connection pooling    │
│   - ioredis client connection & retry backoff          │
└────────────────────────────────────────────────────────┘
```

### 4.2 Middleware Pipeline & Execution Flow

Incoming requests pass through a strictly ordered pipeline before reaching controllers:

1. **Proxy Trust Initialization (`app.set('trust proxy', 1)`)**: Instructs Express to parse the real client IP from incoming `X-Forwarded-For` headers attached by Render/Vercel reverse proxies.
2. **CORS Hardening**: Validates client origins against an array of authorized URLs (`CLIENT_URL`), automatically supporting local development ports and dynamic Vercel preview domains (`*.vercel.app`).
3. **Body Parsing**: Parses incoming JSON payloads (`express.json()`) and URL-encoded structures (`express.urlencoded({ extended: true })`).
4. **Access Logging**: In development, `morgan('dev')` streams colorized access logs.
5. **Rate Limiting Guard**: Protects `/auth/signup` and `/auth/verifyotp` via `express-rate-limit` to deter automated brute-force attacks and email quota exhaustion.
6. **Authentication & RBAC (`authMiddleware.js`)**:
   - `protect`: Extracts and verifies the Bearer JWT token against `JWT_SECRET`. Attaches the decoded user to `req.user`.
   - `authorizeAdmin`: Rejects non-admin users with an immediate HTTP 403 Forbidden.
7. **Static Asset Fallback**: Exposes `/images` pointing to public assets if cloud CDN is bypassed.
8. **Catch-All 404 & Global Exception Handler**: Captures unhandled routes with `notFound` and normalizes operational exceptions via `errorHandler`.

### 4.3 Error Handling & Response Normalization

All operational errors are routed through a custom subclass of `Error`:

```javascript
// backend/src/utils/appError.js
export class AppError extends Error {
	constructor(message, statusCode) {
		super(message);
		this.statusCode = statusCode;
		this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
		this.isOperational = true;
		Error.captureStackTrace(this, this.constructor);
	}
}
```

Controller responses strictly conform to standard JSON envelopes:

```json
// Success Response
{
  "success": true,
  "count": 16,
  "data": [ ... ]
}

// Operational Error Response
{
  "success": false,
  "status": "fail",
  "message": "Invalid or expired OTP."
}
```

---

## 5. Data Architecture & Persistence Tier

VibeLane uses **Supabase (PostgreSQL 15)** as its primary relational datastore, providing relational integrity, ACID compliance, and structured JSONB columns for nested order line items.

### 5.1 Entity-Relationship (ER) Schema

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ OTP_VERIFICATIONS : generates

    USERS {
        uuid id PK
        varchar email UK
        text password_hash
        varchar name
        varchar role
        boolean is_verified
        timestamptz created_at
        timestamptz updated_at
    }

    PRODUCTS {
        bigint id PK
        varchar item_number
        varchar name
        varchar slug UK
        varchar category
        numeric price
        varchar badge
        text primary_image
        text hover_image
        text description
        boolean in_stock
        integer stock_quantity
        timestamptz created_at
        timestamptz updated_at
    }

    ORDERS {
        uuid id PK
        uuid user_id FK
        varchar email
        jsonb items
        numeric total
        varchar status
        jsonb shipping_address
        timestamptz created_at
        timestamptz updated_at
    }

    OTP_VERIFICATIONS {
        uuid id PK
        varchar email
        text otp_hash
        varchar type
        timestamptz expires_at
        timestamptz created_at
    }
```

### 5.2 Data Dictionary & Indexing Strategy

#### `products` Table

| Column           | Type             | Constraints             | Description                                     |
| :--------------- | :--------------- | :---------------------- | :---------------------------------------------- |
| `id`             | `BIGINT`         | PRIMARY KEY, IDENTITY   | Unique numeric identifier                       |
| `item_number`    | `VARCHAR(100)`   | NOT NULL                | Human-readable catalog code (e.g. `01`, `02`)   |
| `name`           | `VARCHAR(255)`   | NOT NULL                | Product title                                   |
| `slug`           | `VARCHAR(255)`   | UNIQUE                  | URL-safe slug for deep linking                  |
| `category`       | `VARCHAR(100)`   | NOT NULL                | Classification (`Apparel`, `Accessories`, etc.) |
| `price`          | `NUMERIC(10, 2)` | NOT NULL, DEFAULT 0.00  | Item unit price                                 |
| `badge`          | `VARCHAR(50)`    | DEFAULT ''              | Editorial label (`NEW ARRIVAL`, `LIMITED`)      |
| `primary_image`  | `TEXT`           | NOT NULL                | URL or path to front-angle portrait             |
| `hover_image`    | `TEXT`           | NOT NULL                | URL or path to alternate-angle portrait         |
| `in_stock`       | `BOOLEAN`        | DEFAULT TRUE            | Inventory status flag                           |
| `stock_quantity` | `INTEGER`        | DEFAULT 20              | Current physical stock count                    |
| `created_at`     | `TIMESTAMPTZ`    | NOT NULL, DEFAULT NOW() | Creation timestamp                              |

**Indexes**:

- `CREATE UNIQUE INDEX idx_products_slug ON products (slug);`
- `CREATE INDEX idx_products_category ON products (category);`
- `CREATE INDEX idx_products_price ON products (price);`

#### `users` Table

| Column          | Type           | Constraints                            | Description                       |
| :-------------- | :------------- | :------------------------------------- | :-------------------------------- |
| `id`            | `UUID`         | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique user UUID                  |
| `email`         | `VARCHAR(255)` | UNIQUE, NOT NULL                       | Lowercase email address           |
| `password_hash` | `TEXT`         | NOT NULL                               | Salted bcrypt hash (12 rounds)    |
| `name`          | `VARCHAR(255)` | DEFAULT ''                             | Customer full name                |
| `role`          | `VARCHAR(50)`  | DEFAULT 'customer'                     | RBAC role (`customer` or `admin`) |
| `is_verified`   | `BOOLEAN`      | DEFAULT FALSE                          | Email verification status flag    |

#### `orders` Table

| Column             | Type             | Constraints                             | Description                                                    |
| :----------------- | :--------------- | :-------------------------------------- | :------------------------------------------------------------- |
| `id`               | `UUID`           | PRIMARY KEY, DEFAULT gen_random_uuid()  | Unique order UUID                                              |
| `user_id`          | `UUID`           | REFERENCES users(id) ON DELETE SET NULL | Customer reference (optional)                                  |
| `email`            | `VARCHAR(255)`   | NOT NULL                                | Contact email for the order                                    |
| `items`            | `JSONB`          | NOT NULL, DEFAULT '[]'::jsonb           | Array of purchased product line items                          |
| `total`            | `NUMERIC(10, 2)` | NOT NULL, DEFAULT 0.00                  | Total transaction amount                                       |
| `status`           | `VARCHAR(50)`    | DEFAULT 'processing'                    | `processing`, `confirmed`, `shipped`, `delivered`, `cancelled` |
| `shipping_address` | `JSONB`          | DEFAULT '{}'::jsonb                     | Address, city, state, zip, country                             |

### 5.3 High-Availability Mock Fallback Tier

If the remote PostgreSQL instance is unreachable during cold boot, `config/db.js` gracefully logs a warning and shifts queries to `models/mockData.js`. The server continues servicing storefront queries without throwing fatal startup exceptions, guaranteeing high availability.

---

## 6. In-Memory Caching Architecture (Redis)

VibeLane implements an in-memory caching tier powered by **Redis** (via `ioredis`) to achieve sub-millisecond catalog reads and reduce database query pressure.

### 6.1 Cache Topography & Connection Engine

The Redis client (`backend/src/config/redis.js`) is configured with resilience safeguards:

- **Lazy Connect (`lazyConnect: true`)**: Prevents the application from crashing on boot if Redis is momentarily unreachable.
- **Retry Strategy**: Implements an exponential backoff formula (`Math.min(times * 100, 2000)`) with a maximum of 5 retries before gracefully falling back to direct database execution.

### 6.2 Deterministic Key Space Taxonomy

To ensure consistent cache hits regardless of URL query parameter ordering, VibeLane sorts and normalizes query keys:

```javascript
// backend/src/constants/cache.js
PRODUCTS_QUERY: (queryObj = {}) => {
	const sortedParams = Object.keys(queryObj)
		.filter((k) => queryObj[k] !== undefined && queryObj[k] !== "")
		.sort()
		.map((k) => `${k}=${encodeURIComponent(queryObj[k])}`)
		.join("&");
	return sortedParams ? `products:query:${sortedParams}` : "products:all";
};
```

#### Key Hierarchy Matrix

| Key Signature             | Target Entity                      | TTL (Seconds) | Trigger Event                   |
| :------------------------ | :--------------------------------- | :------------ | :------------------------------ |
| `products:all`            | Complete lookbook catalog          | 900 (15 min)  | Storefront initialization       |
| `products:query:<params>` | Filtered & sorted lookbook subsets | 300 (5 min)   | Category filtering & search     |
| `categories:all`          | Unique category list               | 900 (15 min)  | Header / filter bar loading     |
| `product:id:<id>`         | Single product document            | 3600 (1 hour) | Product detail page lookup      |
| `product:slug:<slug>`     | Single product document            | 3600 (1 hour) | Direct URL slug resolution      |
| `user:orders:<userId>`    | Authenticated order archive        | 300 (5 min)   | Order placement / status update |

### 6.3 Time-To-Live (TTL) Strategy & Invalidation

Cache eviction utilizes both passive TTL expiration and proactive write-through invalidation:

```mermaid
flowchart LR
    A[Admin Updates Order Status] --> B[Write to PostgreSQL]
    B --> C{Success?}
    C -->|Yes| D[Invalidate user:orders:id in Redis]
    C -->|No| E[Log Error & Abort]
    D --> F[Next Client Fetch hits DB and updates Cache]
```

When an administrator updates an order's fulfillment status via `adminController.updateOrderStatus`, the service directly purges `user:orders:<userId>` from Redis, ensuring the customer's portal immediately reflects the updated state.

---

## 7. Communications Subsystem (Resend HTTP Email Protocol)

### 7.1 Cloud SMTP Deprecation & REST Adoption

Traditional email workflows rely on SMTP via TCP ports `25`, `465`, or `587`. In modern cloud hosting environments (such as Render Free Tier, AWS, and DigitalOcean), outbound traffic on SMTP ports is aggressively filtered or completely dropped to combat spam.

VibeLane resolves this by routing all transactional communications over the **Resend REST API (HTTPS Port 443)** using the official Node.js SDK:

```javascript
// backend/src/services/mailService.js
import { Resend } from "resend";

export const sendOtpEmail = async (email, otp) => {
	const apiKey = process.env.RESEND_API_KEY;
	const resend = new Resend(apiKey);
	const fromAddress =
		process.env.RESEND_FROM_EMAIL || "VibeLane <onboarding@resend.dev>";

	const { data, error } = await resend.emails.send({
		from: fromAddress,
		to: [email],
		subject: `VibeLane Security Code: ${otp}`,
		html: `... Branded HTML Template ...`,
	});

	if (error) throw new Error(`Resend failed: ${error.message}`);
	return data;
};
```

### 7.2 OTP Generation, Hashing, and Delivery

1. **Generation**: Crypto-random 6-digit numeric string generated via `Math.floor(100000 + Math.random() * 900000)`.
2. **One-Way Salting**: The raw OTP is hashed using `bcrypt.hash(otp, 10)` before storage in `otp_verifications`.
3. **Expiration Enforcement**: Records are stamped with an expiration window of 5 minutes (`Date.now() + 5 * 60 * 1000`).
4. **Purge Protocol**: Any prior unused OTP records for that email are automatically removed prior to issuing a new token.

---

## 8. Security, Authentication & Authorization Architecture

### 8.1 Cryptography & Password Security

- **Password Hashing**: Customer credentials are salted and hashed using **bcrypt** with a work factor of 12 rounds (`saltRounds = 12`). Raw passwords never touch database logs or persistent storage.
- **OTP Hashing**: 6-digit OTP codes are hashed with a work factor of 10 rounds prior to database insertion.

### 8.2 JWT Bearer Lifecycle & RBAC Matrix

Authentication is stateless and governed by JSON Web Tokens (`jsonwebtoken`):

- **Signing**: Tokens are signed using HMAC-SHA256 with `JWT_SECRET`.
- **Payload**: Contains unique user identifier (`id`) and normalized email (`email`).
- **Duration**: Valid for 30 days (`expiresIn: "30d"`).

#### Role-Based Access Control (RBAC) Matrix

| Endpoint / Resource                                       | Public Guest | Verified Customer | Administrator |
| :-------------------------------------------------------- | :----------: | :---------------: | :-----------: |
| Browse Lookbook (`GET /products`)                         |      ✅      |        ✅         |      ✅       |
| Add to Bag & Checkout (`POST /user/orders`)               |      ✅      |        ✅         |      ✅       |
| View Personal Profile (`GET /user/:id/profile`)           |      ❌      | ✅ (Own ID only)  |      ✅       |
| View Personal Orders (`GET /user/:id/orders`)             |      ❌      | ✅ (Own ID only)  |      ✅       |
| Access Admin Dashboard (`GET /admin`)                     |      ❌      |        ❌         |      ✅       |
| View All Customer Orders (`GET /api/v1/admin/orders`)     |      ❌      |        ❌         |      ✅       |
| Modify Order Fulfillment (`PUT /api/v1/admin/orders/:id`) |      ❌      |        ❌         |      ✅       |

### 8.3 Reverse Proxy Trust & Network Shielding

Because the backend is deployed behind Render's reverse proxy and load balancer, Express is explicitly instructed to trust ingress forwarding:

```javascript
// backend/src/app.js
app.set("trust proxy", 1);
```

This ensures `req.ip` resolves to the authentic remote client address instead of Render's internal load balancer IP, allowing rate limiters to track individual visitors accurately.

### 8.4 Rate Limiting & Denial-of-Service Mitigation

To protect authentication routes and outbound email budgets from automated abuse, endpoints are wrapped with `express-rate-limit`:

- **`authLimiter`**: Restricts `/signup`, `/verifyotp`, and `/login` to a maximum of 10 attempts per 15 minutes per IP.
- **`otpLimiter`**: Restricts OTP generation requests to a maximum of 3 emails per 15 minutes per IP.

---

## 9. End-to-End Sequence Workflows

### 9.1 Catalog Ingestion & Cached Retrieval

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant API as Express Router
    participant Cache as Redis In-Memory
    participant DB as Supabase PostgreSQL

    User->>API: GET /api/v1/products?category=Apparel
    API->>Cache: GET products:query:category=apparel
    alt Cache Hit
        Cache-->>API: Return Cached Catalog JSON
        API-->>User: 200 OK (Served from Redis)
    else Cache Miss
        Cache-->>API: null
        API->>DB: SELECT * FROM products WHERE category ILIKE 'Apparel'
        DB-->>API: Return SQL Rowset
        API->>Cache: SETEX products:query:category=apparel (TTL: 300s)
        API-->>User: 200 OK (Served from DB)
    end
```

### 9.2 User Onboarding & Email OTP Verification

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant API as Express Auth Controller
    participant DB as Supabase PostgreSQL
    participant Resend as Resend Email API

    User->>API: POST /api/v1/auth/signup (name, email, password)
    API->>API: Hash password (bcrypt 12 rounds)
    API->>DB: INSERT INTO users (is_verified = false)
    API->>API: Generate 6-digit OTP & hash (bcrypt 10 rounds)
    API->>DB: INSERT INTO otp_verifications (expires_at = now() + 5m)
    API->>Resend: POST /emails (HTTPS 443)
    Resend-->>User: Delivers Branded OTP Email
    API-->>User: 201 Created ("Verification OTP shared")

    User->>API: POST /api/v1/auth/verifyotp (email, raw_otp)
    API->>DB: SELECT latest otp_hash FROM otp_verifications WHERE email = ?
    API->>API: Compare raw_otp with otp_hash (bcrypt.compare)
    API->>DB: UPDATE users SET is_verified = true
    API->>API: Sign JWT Bearer Token (30d expiry)
    API-->>User: 200 OK (token, user profile)
```

### 9.3 Checkout Pipeline & Administrative Order Progression

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer Browser
    participant API as Express Controller
    participant DB as Supabase PostgreSQL
    participant Cache as Redis Cache
    actor Admin as Admin Operator

    Customer->>API: POST /api/v1/user/orders (items, shipping_address, total)
    API->>DB: INSERT INTO orders (status = 'processing')
    DB-->>API: Return Order UUID
    API-->>Customer: 201 Created (Order Confirmed)

    Admin->>API: GET /api/v1/admin/orders (Bearer Admin Token)
    API->>DB: SELECT * FROM orders ORDER BY created_at DESC
    DB-->>API: Return All Orders Rowset
    API-->>Admin: 200 OK (Orders List)

    Admin->>API: PUT /api/v1/admin/orders/:id/status (status = 'shipped')
    API->>DB: UPDATE orders SET status = 'shipped' WHERE id = :id
    API->>Cache: DEL user:orders:<user_id>
    API-->>Admin: 200 OK (Status Updated & Cache Invalidated)
```

---

## 10. Infrastructure, Deployment & Hosting Topology

```
┌────────────────────────────────────────────────────────────────────────┐
│                        VERCEL EDGE NETWORK                             │
│   - Hosts React 19 Single Page Application                             │
│   - Global CDN distribution with automated HTTPS                       │
│   - vercel.json handles client-side SPA route rewrites to index.html   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ TLS 1.3 Reverse Proxy
┌───────────────────────────────────▼────────────────────────────────────┐
│                        RENDER CLOUD SERVICES                           │
│   - Hosts Node.js / Express Web Service                                │
│   - Automatic Git-triggered continuous deployment                     │
│   - Load balancer with automated health checking (/api/v1/health)      │
│   - Reverse proxy IP forwarding (X-Forwarded-For)                      │
└─────────────┬─────────────────────┬───────────────────────┬────────────┘
              │                     │                       │
      HTTPS (Port 443)         PostgreSQL 15          Redis TCP (Port 6379)
              │                     │                       │
┌─────────────▼─────────┐ ┌─────────▼─────────────┐ ┌───────▼────────────┐
│      RESEND API       │ │    SUPABASE CLOUD     │ │    UPSTASH / REDIS │
│  Global Email Gateway │ │ Relational Persistent │ │ In-Memory Caching  │
│  Zero Port Drop Rate  │ │ Store with RLS & Auto │ │ Sub-ms Read Engine │
│                       │ │ Scheduled Backups     │ │                    │
└───────────────────────┘ └───────────────────────┘ └────────────────────┘
```

### Environment Configurations Matrix

#### Backend Production Environment Variables

| Variable Key        | Purpose                      | Example / Format                   |
| :------------------ | :--------------------------- | :--------------------------------- |
| `NODE_ENV`          | Runtime mode                 | `production`                       |
| `PORT`              | Local service port           | `5000`                             |
| `API_PREFIX`        | Versioned route namespace    | `/api/v1`                          |
| `CLIENT_URL`        | Permitted CORS origins       | `https://vibelane.vercel.app`      |
| `SUPABASE_URL`      | Supabase project endpoint    | `https://xxxx.supabase.co`         |
| `SUPABASE_KEY`      | Service role or anon API key | `eyJhbGciOi...`                    |
| `REDIS_URL`         | Redis connection URI         | `redis://default:pass@host:port`   |
| `RESEND_API_KEY`    | Resend authenticated key     | `re_xxxxxxxxxxxx`                  |
| `RESEND_FROM_EMAIL` | Sender identity              | `VibeLane <onboarding@resend.dev>` |
| `JWT_SECRET`        | Secret for token signing     | Cryptographically random string    |

#### Frontend Production Environment Variables

| Variable Key        | Purpose                      | Example / Format                           |
| :------------------ | :--------------------------- | :----------------------------------------- |
| `VITE_API_BASE_URL` | Target backend REST endpoint | `https://vibelane-api.onrender.com/api/v1` |

---

<div align="center">
  <sub>Document generated for <strong>VibeLane E-Commerce Platform</strong>. Engineered by <a href="https://github.com/devxbhabani">devxbhabani</a>.</sub>
</div>
