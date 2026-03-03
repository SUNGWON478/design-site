# **Project Overview: Jeju Cultural Arts Community (Jeju-Art-Ex)**

A high-end, minimalist artistic community platform for Jeju Island, facilitating cultural exchanges and sophisticated social events (parties). Inspired by the architectural and editorial aesthetic of [shed.design](https://shed.design/).

## **Design & Features Documentation**

### **Aesthetic Philosophy**
*   **Minimalist Architectural Branding:** High-contrast, expansive whitespace, and structural layouts.
*   **Jeju Materiality Palette:**
    *   `Basalt Black`: #121212 (Deep charcoal, not pure black)
    *   `Scoria Red`: #7B3F3F (Subtle accent for highlights)
    *   `Tangerine`: #FF8C00 (Optional pop of energy)
    *   `Mist White`: #F5F5F5 (Warm, premium off-white)
*   **Typography:**
    *   Headlines: Bold, wide Sans-Serif (e.g., *Pretendard* for KR, *Inter/Montserrat* for EN).
    *   Meta Info: Monospaced (e.g., *Roboto Mono*) for "Technical/Studio" feel.
    *   Body: High-legibility Serif or refined Sans-Serif.

### **Key Features**
1.  **Full-Screen Overlay Navigation:** A clean "Menu" button that opens a minimalist, immersive navigation layer.
2.  **Kinetic Hero Section:** Full-bleed imagery of Jeju landscapes or artist studios with bold, overlapping typography.
3.  **The "Work/Archive" Grid:** Asymmetrical grid showcasing current artists and past parties/exhibitions.
4.  **Event RSVP System:** Subtle, elegant forms for upcoming parties.
5.  **Web Components:** Custom elements for "Member Cards" and "Event Teasers."

### **Tech Stack**
*   **HTML5 / CSS3 (Baseline):** Container Queries, Cascade Layers, :has(), CSS Variables, oklch colors.
*   **JavaScript (ES Modules):** Clean, modular logic for interactivity.
*   **Web Components:** Custom UI elements for reusability.

---

## **Current Implementation Plan**

1.  **Step 1: Scaffolding & Core Styles**
    *   Initialize `index.html` with semantic structure (Header, Main, Section, Footer).
    *   Configure `style.css` with CSS variables for the Jeju-Shed palette and typography.
    *   Implement the "Full-Screen Overlay Menu" component.

2.  **Step 2: Content Sections**
    *   **Hero:** "The Convergence of Art & Island" (Full-bleed).
    *   **Manifesto:** High-contrast typography section.
    *   **Gallery (The "Index"):** Asymmetrical grid of community members and projects.
    *   **Events:** "Upcoming Exchanges" list.

3.  **Step 3: Interactivity & Refinement**
    *   Add smooth-scrolling behavior.
    *   Implement scroll-triggered animations (fade-in, slide-up).
    *   Optimize for mobile using Container Queries.
