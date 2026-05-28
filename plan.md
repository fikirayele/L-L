# Implementation Plan - Likro & Lihtov ASBL Website

Create a modern, elegant, and professional NGO website for Likro & Lihtov ASBL. The site will be a React-based single-page application (SPA) with routing, focusing on clean design, internationalization (EN/FR), and a trustworthy humanitarian feel.

## Scope & Non-Goals
- **Scope**: Frontend development including homepage, navigation, contact page, and various content sections (About, Literacy, Program, Projects).
- **Non-Goals**: No backend database, no real email sending (client-side simulation only), no live payment gateway (mock donation flow only).

## Assumptions & Open Questions
- **Images**: High-quality placeholders from Unsplash/Pexels will be used.
- **Translations**: Basic EN/FR content will be provided/structured.
- **Persistence**: Any state (like language preference) will use `localStorage`.

## Affected Areas
- **Frontend**: All pages, components, and styling.
- **Routing**: React Router for page navigation.
- **Styling**: Tailwind CSS with custom theme (NGO colors).
- **UI Components**: Shadcn/UI for consistent, premium components.

## Implementation Phases

### Phase 1: Foundation & Setup
- **Goal**: Initialize project structure and core dependencies.
- **Owner**: `frontend_engineer`
- **Tasks**:
  - Install dependencies: `react-router-dom`, `framer-motion`, `lucide-react`, `react-hook-form`, `zod`, `i18next`, `react-i18next`.
  - Configure Tailwind with NGO color palette (Dark Green: `#064e3b`, Deep Blue: `#1e3a8a`, Gold: `#d4af37`).
  - Set up `i18next` for EN/FR support.
  - Define global typography and glassmorphism utilities in `index.css`.

### Phase 2: Navigation & Layout
- **Goal**: Create the persistent header, footer, and navigation system.
- **Owner**: `frontend_engineer`
- **Tasks**:
  - Implement Sticky Navigation Bar with Home icon, dropdowns (About, Literacy, Program, Projects), Contact, and Donate button.
  - Add Language Switcher (EN | FR) in the top right.
  - Create a modern Footer with branding and links.
  - Implement smooth dropdown animations using `framer-motion`.

### Phase 3: Homepage Implementation
- **Goal**: Build the hero section and main landing page content.
- **Owner**: `frontend_engineer`
- **Tasks**:
  - Hero Section: Full-width background image, headline, subtitle, and CTAs.
  - Mission & Impact Statistics sections.
  - Featured Programs & Projects Showcase (using elegant cards).
  - Testimonials & Call-to-action banner.

### Phase 4: Content Pages (About, Literacy, Program, Projects)
- **Goal**: Develop the sub-pages based on the dropdown structure.
- **Owner**: `frontend_engineer`
- **Tasks**:
  - Create template layouts for informational pages.
  - Build specific pages: Organisation, Goals, Team, Sponsors (About).
  - Build Literacy pages (Definition, Causes, Consequences).
  - Build Program and Projects pages.

### Phase 5: Contact Page & Form
- **Goal**: Create the contact page with high-quality UI and a functional form.
- **Owner**: `frontend_engineer`
- **Tasks**:
  - Display address, email, phone with icons.
  - Implement the Contact Form:
    - Character counter for Message (1200 max).
    - "I am human" verification checkbox.
    - Zod validation and smooth error handling.
  - Add Social Media links (Facebook icon).

### Phase 6: Refinement & Polishing
- **Goal**: Final UI/UX touches and responsiveness check.
- **Owner**: `quick_fix_engineer`
- **Tasks**:
  - Audit mobile responsiveness across all sections.
  - Fine-tune animations and hover effects.
  - Ensure accessibility (aria labels, contrast).
  - Final copy review (EN/FR).

## Downstream Assignments
- `frontend_engineer`: Phases 1-5 (Core development).
- `quick_fix_engineer`: Phase 6 (Final polish and responsive tweaks).
