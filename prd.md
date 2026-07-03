# Product Requirements Document (PRD)

## Project: Aroma Menu Editor & Live Preview Webpage

### 1. Overview
The Aroma Menu Editor is an interactive, real-time split-screen web application.
- **Left Panel (Editor)**: Allows the administrator to add, edit, delete, reorder, and toggle availability of categories and dishes. It also allows adding item variants (e.g., Half/Full or Veg/Chicken/Egg/Mix) and descriptions.
- **Right Panel (Live Preview)**: Displays a highly accurate, pixel-perfect visual replica of the original 8-page `Aroma-3.pdf` menu that updates instantly as edits are made.
- **PDF Export**: Allows the administrator to download or print the entire edited menu as a high-quality, multi-page PDF matching the original design.

---

### 2. Core Features

#### A. Split-Screen Layout
- **Left Panel (Editor - 45% width)**:
  - Category manager: List of categories with sorting, add, edit name, delete.
  - Dish manager: Filter dishes by selected category. Add new dishes, edit name, description, veg/non-veg status, base price, and custom price variants.
  - Toggle availability: A quick toggle to mark dishes as sold out/available.
  - Live sync: All changes auto-save/sync to the database.
- **Right Panel (Live Preview - 55% width)**:
  - Live, real-time rendering of the 8-page menu using the exact design system.
  - Zoom controls (zoom in, zoom out, fit to screen) and page pagination indicators (Page 1 of 8, etc.).
  - Responsive preview scaling to fit the panel without clipping.

#### B. Supabase Integration
- **Real-time updates**: Real-time subscriptions or optimistic UI updates using Zustand so edits reflect instantly.
- **Table Schema**:
  - `public.categories` table: Manage menu sections.
  - `public.dishes` table: Manage food items with pricing, descriptions, is_veg status, availability, and jsonb variants.

#### C. Exact PDF Design & Fonts matching
- **Page 1 (Cover Page)**:
  - Central Maroon/Burgundy background banner.
  - Large golden/yellow font for "AROMA CAFE & RESTAURANT".
  - White "MENU" title styled with elegant graphic divider.
  - Creamy off-white outer background with floating food ingredients (mint leaves, red chili peppers, onions, carrots).
  - Footer with social media logo, address, and Zomato/Swiggy delivery partners.
- **Pages 2-7 (Inside Pages)**:
  - Light beige/cream background (`#FFF9F2`).
  - Dark burgundy category headers (`#911C1C` or `#800000`).
  - Thin golden/orange boundary boxes (`#C89F3E` or `#D4AF37`) wrapping each category.
  - Items list: Bold serif font for dish names, right-aligned bold prices.
  - Veg / Non-Veg dot badges (green circle in a green square for veg, red circle in a red square for non-veg).
  - Food container waves/illustrations at the top margins.
  - Footer with dark brown/black banner showing address, contact numbers, and delivery information.
- **Page 8 (Feedback Page)**:
  - Display customer reviews and feedback cards formatted in a grid matching the PDF layout.

#### D. PDF Generation & Printing
- Integrated library (`html2pdf.js`) to capture the right-side Live Demo DOM pages and compile them into a high-quality, multi-page PDF.
- CSS print stylesheets and `@media print` rules to ensure that output pages match the exact dimensions (A4 or US Letter ratio) with no overlaps or cutoffs.

---

### 3. Technology Stack & Packages
- **Frontend Framework**: Next.js 16.2 (App Router)
- **Styling**: Tailwind CSS v4, custom CSS variables for color tokens.
- **State Management**: Zustand
- **Database / Backend**: Supabase
- **PDF Export Library**: `html2pdf.js` (uses `html2canvas` and `jspdf` for high fidelity rendering)
- **Iconography**: Lucide React

---

### 4. Database Schema Details

#### `public.categories`
- `id` (uuid, primary key)
- `name` (text, not null)
- `order_index` (integer, default 0)
- `created_at` (timestamp with time zone, default now())

#### `public.dishes`
- `id` (uuid, primary key)
- `category_id` (uuid, foreign key referencing categories.id on delete cascade)
- `name` (text, not null)
- `description` (text, nullable)
- `price` (numeric, nullable)
- `variants` (jsonb, nullable, structure: `[{"name": "Half", "price": 149}, {"name": "Full", "price": 339}]` or `[{"name": "Veg", "price": 120}, ...]`)
- `image_url` (text, nullable)
- `is_available` (boolean, default true)
- `is_veg` (boolean, nullable - true: Veg, false: Non-Veg, null: Neutral/Drinks)
- `order_index` (integer, default 0)
- `created_at` (timestamp with time zone, default now())

---

### 5. Non-Functional Requirements
- **Performance**: Zero-lag typing and slider updates. Form inputs on the left must reflect in the right-side preview instantly (under 50ms) using optimized state updates.
- **Fidelity**: The printed PDF must match the webpage's right-side demo layout exactly.
- **Offline / Optimistic UI**: Changes on the left should apply immediately in the local Zustand store state, and then sync to Supabase in the background with automatic error handling.
