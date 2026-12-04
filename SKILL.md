---
name: quebrando-a-banca-design
description: Use this skill to generate well-branded interfaces and assets for Quebrando a Banca (concurso study platform), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the readme.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key rules (details in readme.md):
- Navy-deep canvas, navy-raised cards, bronze hairlines, gold for selection/focus, ivory text. Crimson is alert/brand accent — never body text, never the automatic "wrong answer" colour (use the ember/patina/ash state tokens with icon + text).
- Cinzel caps for brand/ceremonial titles, Cormorant italic for subtitles/motto, Literata for content headings and long reading (statements, explanations, card backs), Source Sans 3 for UI, JetBrains Mono for codes/timers/legal refs.
- Cinematic scenes (citadel day/night/sunset) only on welcome, dashboard banner and milestones — behind a navy protection gradient. Questions, flashcards, mind maps and reviews stay plain and quiet.
- Brand symbols (Soldado, Sábio, Estrategista, Ascensão, sword marks) are supplied images in `assets/` — never redraw, recolor or replace with emoji. UI glyphs are Lucide outline icons.
- Brand name in headers/logos is just "Quebrando a Banca" ("A Ascensão" is reserved for a future student-evolution journey).
- The AI module is "O Arquiteto" (ArchitectStudio: Socrático, Feynman, Cornell, Flashcards & Scanner, Pomodoro). AI, SRS, voice and OCR must be labelled "Simulação"/"Demonstração" until real.
- Accuracy (acertos ÷ válidas), coverage (tópicos iniciados ÷ total) and volume are always separate metrics; heat bands and study status are separate dimensions. See docs/ATUALIZACAO-V2.md.
