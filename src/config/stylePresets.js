// Curated Tailwind CSS style presets mapped 1-to-1 with ELEMENT_REGISTRY keys.
// Each element type provides 12 production-ready visual variants.
// All classes are static strings so Tailwind's content scanner detects them automatically.

export const STYLE_PRESETS = {
"root": [
    {
      "id": "sunset-glow",
      "name": "Sunset Glow",
      "classes": "block w-full flex-1 bg-gradient-to-br from-orange-100 via-rose-100 to-amber-50 text-slate-900"
    },
    {
      "id": "ocean-breeze",
      "name": "Ocean Breeze",
      "classes": "block w-full flex-1 bg-gradient-to-br from-cyan-50 via-sky-100 to-blue-200 text-slate-900"
    },
    {
      "id": "aurora-pastel",
      "name": "Aurora Pastel",
      "classes": "block w-full flex-1 bg-gradient-to-tr from-emerald-50 via-teal-50 to-purple-100 text-slate-900"
    },
    {
      "id": "lavender-mist",
      "name": "Lavender Mist",
      "classes": "block w-full flex-1 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 text-slate-900"
    },
    {
      "id": "warm-sand",
      "name": "Warm Sand",
      "classes": "block w-full flex-1 bg-gradient-to-b from-amber-50 to-orange-100 text-stone-900"
    },
    {
      "id": "matcha-cream",
      "name": "Matcha Cream",
      "classes": "block w-full flex-1 bg-gradient-to-br from-lime-50 via-emerald-50 to-green-100 text-emerald-950"
    },
    {
      "id": "midnight-indigo",
      "name": "Midnight Indigo",
      "classes": "block w-full flex-1 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-slate-100"
    },
    {
      "id": "cyber-violet",
      "name": "Cyber Violet",
      "classes": "block w-full flex-1 bg-gradient-to-br from-zinc-950 via-purple-950 to-fuchsia-950 text-fuchsia-50"
    },
    {
      "id": "deep-ocean",
      "name": "Deep Ocean",
      "classes": "block w-full flex-1 bg-gradient-to-b from-slate-950 via-cyan-950 to-blue-950 text-sky-50"
    },
    {
      "id": "forest-night",
      "name": "Forest Night",
      "classes": "block w-full flex-1 bg-gradient-to-br from-neutral-950 via-emerald-950 to-teal-950 text-emerald-50"
    },
    {
      "id": "royal-blue",
      "name": "Royal Blue",
      "classes": "block w-full flex-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white"
    },
    {
      "id": "crimson-velvet",
      "name": "Crimson Velvet",
      "classes": "block w-full flex-1 bg-gradient-to-br from-rose-950 via-red-950 to-slate-950 text-rose-50"
    }
  ],
  "button": [
    {
      "id": "primary-solid",
      "name": "Primary Solid",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-lg shadow-md shadow-blue-500/25 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "indigo-gradient",
      "name": "Indigo Gradient",
      "classes": "inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-sm rounded-lg shadow-lg shadow-indigo-500/30 hover:brightness-110 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
    },
    {
      "id": "dark-elevated",
      "name": "Dark Elevated",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 text-white font-medium text-sm rounded-lg shadow-md shadow-slate-900/20 hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "pill-modern",
      "name": "Modern Pill",
      "classes": "inline-flex items-center justify-center px-6 py-2.5 bg-emerald-600 text-white font-semibold text-sm rounded-full shadow-md shadow-emerald-500/25 hover:bg-emerald-700 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "outline-crisp",
      "name": "Crisp Outline",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-transparent text-blue-600 font-semibold text-sm border-2 border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white hover:shadow-md hover:shadow-blue-500/25 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "soft-tinted",
      "name": "Soft Tinted",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-indigo-50 text-indigo-700 font-semibold text-sm rounded-lg border border-indigo-200 hover:bg-indigo-100 hover:border-indigo-300 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "ghost-subtle",
      "name": "Subtle Ghost",
      "classes": "inline-flex items-center justify-center px-4 py-2 bg-transparent text-slate-700 font-medium text-sm rounded-lg hover:bg-slate-100 hover:text-slate-900 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "3d-push",
      "name": "3D Push",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-sky-500 text-white font-bold text-sm rounded-lg border-b-4 border-sky-700 hover:bg-sky-400 hover:border-sky-600 active:border-b-0 active:translate-y-1 transition-all duration-150 cursor-pointer"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-amber-400 text-slate-950 font-bold text-sm border-2 border-slate-950 rounded-md shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(2,6,23,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 cursor-pointer"
    },
    {
      "id": "glass-frost",
      "name": "Frosted Glass",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-white/70 backdrop-blur-md text-slate-900 font-semibold text-sm border border-white/60 rounded-xl shadow-lg shadow-slate-200/60 hover:bg-white/90 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "neon-glow",
      "name": "Neon Glow",
      "classes": "inline-flex items-center justify-center px-6 py-2.5 bg-slate-950 text-cyan-400 font-semibold text-sm border border-cyan-400/60 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.35)] hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(34,211,238,0.65)] active:scale-95 transition-all duration-300 cursor-pointer"
    },
    {
      "id": "danger-alert",
      "name": "Danger Action",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-rose-600 text-white font-semibold text-sm rounded-lg shadow-md shadow-rose-500/25 hover:bg-rose-700 hover:shadow-lg hover:shadow-rose-500/35 active:scale-95 transition-all duration-200 cursor-pointer"
    }
  ],
  "text": [
    {
      "id": "body-clean",
      "name": "Clean Body",
      "classes": "text-base text-slate-700 leading-relaxed font-normal"
    },
    {
      "id": "lead-paragraph",
      "name": "Lead Paragraph",
      "classes": "text-lg md:text-xl text-slate-600 leading-relaxed font-light tracking-normal"
    },
    {
      "id": "muted-caption",
      "name": "Muted Secondary",
      "classes": "text-sm text-slate-500 leading-normal font-normal"
    },
    {
      "id": "dark-card-copy",
      "name": "Dark Surface Copy",
      "classes": "text-base text-slate-100 bg-slate-900 px-4 py-3 rounded-lg leading-relaxed shadow-md"
    },
    {
      "id": "info-callout",
      "name": "Info Callout",
      "classes": "text-sm text-blue-800 bg-blue-50 border-l-4 border-blue-500 px-4 py-3 rounded-r-lg shadow-sm leading-relaxed"
    },
    {
      "id": "success-note",
      "name": "Success Note",
      "classes": "text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-lg shadow-sm leading-relaxed"
    },
    {
      "id": "warning-note",
      "name": "Warning Note",
      "classes": "text-sm text-amber-900 bg-amber-50 border border-amber-200 px-4 py-3 rounded-lg shadow-sm leading-relaxed"
    },
    {
      "id": "editorial-serif",
      "name": "Editorial Serif",
      "classes": "font-serif text-lg text-slate-800 leading-8 tracking-normal"
    },
    {
      "id": "gradient-accent",
      "name": "Gradient Accent",
      "classes": "text-lg font-semibold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent"
    },
    {
      "id": "glass-panel-text",
      "name": "Glass Panel Copy",
      "classes": "text-base text-slate-800 bg-white/75 backdrop-blur-md border border-slate-200/80 px-5 py-3.5 rounded-xl shadow-md leading-relaxed"
    },
    {
      "id": "uppercase-eyebrow",
      "name": "Uppercase Eyebrow",
      "classes": "text-xs font-bold uppercase tracking-widest text-indigo-600"
    },
    {
      "id": "interactive-hover",
      "name": "Hover Highlight",
      "classes": "text-base text-slate-700 leading-relaxed px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-slate-950 transition-colors duration-200"
    }
  ],
  "input": [
    {
      "id": "modern-clean",
      "name": "Modern Clean",
      "classes": "w-64 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all duration-200"
    },
    {
      "id": "filled-soft",
      "name": "Soft Filled",
      "classes": "w-64 px-3.5 py-2.5 text-sm text-slate-900 bg-slate-100 border border-transparent rounded-lg placeholder:text-slate-400 hover:bg-slate-200/70 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
    },
    {
      "id": "pill-search",
      "name": "Pill Search",
      "classes": "w-72 px-5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-full shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 focus:shadow-md transition-all duration-200"
    },
    {
      "id": "underline-minimal",
      "name": "Minimal Underline",
      "classes": "w-64 px-1 py-2 text-sm text-slate-900 bg-transparent border-0 border-b-2 border-slate-300 rounded-none placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-colors duration-200"
    },
    {
      "id": "dark-slate",
      "name": "Dark Mode",
      "classes": "w-64 px-3.5 py-2.5 text-sm text-white bg-slate-900 border border-slate-700 rounded-lg shadow-inner placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-400 transition-all duration-200"
    },
    {
      "id": "elevated-floating",
      "name": "Elevated Shadow",
      "classes": "w-64 px-4 py-3 text-sm text-slate-800 bg-white border border-slate-100 rounded-xl shadow-md shadow-slate-200/70 placeholder:text-slate-400 focus:outline-none focus:shadow-lg focus:ring-2 focus:ring-blue-500/30 transition-all duration-200"
    },
    {
      "id": "glass-input",
      "name": "Frosted Glass",
      "classes": "w-64 px-4 py-2.5 text-sm text-slate-900 bg-white/60 backdrop-blur-md border border-white/70 rounded-xl shadow-md placeholder:text-slate-500 focus:outline-none focus:bg-white/90 focus:ring-2 focus:ring-indigo-400/40 transition-all duration-200"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-64 px-3.5 py-2.5 text-sm font-medium text-slate-950 bg-white border-2 border-slate-950 rounded-md shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] placeholder:text-slate-500 focus:outline-none focus:bg-amber-50 focus:translate-x-[1px] focus:translate-y-[1px] focus:shadow-[2px_2px_0px_0px_rgba(2,6,23,1)] transition-all duration-150"
    },
    {
      "id": "success-valid",
      "name": "Valid Success",
      "classes": "w-64 px-3.5 py-2.5 text-sm text-emerald-900 bg-emerald-50/50 border border-emerald-400 rounded-lg placeholder:text-emerald-600/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 transition-all duration-200"
    },
    {
      "id": "error-invalid",
      "name": "Error State",
      "classes": "w-64 px-3.5 py-2.5 text-sm text-rose-900 bg-rose-50/50 border border-rose-400 rounded-lg placeholder:text-rose-500/70 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-600 transition-all duration-200"
    },
    {
      "id": "compact-dense",
      "name": "Compact Dense",
      "classes": "w-52 px-2.5 py-1.5 text-xs text-slate-800 bg-white border border-slate-300 rounded-md shadow-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400/40 focus:border-slate-500 transition-all duration-150"
    },
    {
      "id": "neon-cyber",
      "name": "Cyber Glow",
      "classes": "w-64 px-4 py-2.5 text-sm text-cyan-300 bg-slate-950 border border-cyan-500/50 rounded-lg shadow-[0_0_12px_rgba(6,182,212,0.2)] placeholder:text-cyan-700 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(6,182,212,0.45)] transition-all duration-300"
    }
  ],
  "container": [
    {
      "id": "clean-card",
      "name": "Clean Card",
      "classes": "w-full min-h-[120px] p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
    },
    {
      "id": "elevated-floating",
      "name": "Elevated Floating",
      "classes": "w-full min-h-[140px] p-8 bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
    },
    {
      "id": "soft-slate",
      "name": "Soft Slate Panel",
      "classes": "w-full min-h-[120px] p-6 bg-slate-50 border border-slate-200/80 rounded-xl"
    },
    {
      "id": "dashed-dropzone",
      "name": "Dashed Wireframe",
      "classes": "w-full min-h-[120px] p-6 bg-slate-50/70 border-2 border-dashed border-slate-300 rounded-xl hover:border-blue-400 hover:bg-blue-50/30 transition-colors duration-200"
    },
    {
      "id": "dark-surface",
      "name": "Dark Surface",
      "classes": "w-full min-h-[140px] p-6 bg-slate-900 text-white border border-slate-800 rounded-2xl shadow-xl"
    },
    {
      "id": "gradient-hero-box",
      "name": "Indigo Gradient",
      "classes": "w-full min-h-[140px] p-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 text-white rounded-2xl shadow-xl shadow-indigo-500/25"
    },
    {
      "id": "frosted-glass",
      "name": "Frosted Glass",
      "classes": "w-full min-h-[140px] p-6 bg-white/70 backdrop-blur-lg border border-white/60 rounded-2xl shadow-lg shadow-slate-200/50"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[120px] p-6 bg-amber-50 border-2 border-slate-950 rounded-lg shadow-[6px_6px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "flex-row-center",
      "name": "Flex Row Centered",
      "classes": "w-full min-h-[100px] p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-4"
    },
    {
      "id": "grid-two-col",
      "name": "2-Column Grid",
      "classes": "w-full min-h-[140px] p-6 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-6"
    },
    {
      "id": "pastel-mint",
      "name": "Soft Mint",
      "classes": "w-full min-h-[120px] p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/70 rounded-2xl shadow-sm"
    },
    {
      "id": "accent-top-bar",
      "name": "Top Accent Card",
      "classes": "w-full min-h-[120px] p-6 bg-white border border-slate-200 border-t-4 border-t-blue-600 rounded-xl shadow-md"
    }
  ],
  "image": [
    {
      "id": "rounded-card",
      "name": "Rounded Clean",
      "classes": "w-72 h-48 object-cover rounded-xl shadow-md bg-slate-200 border border-slate-200"
    },
    {
      "id": "hover-zoom",
      "name": "Hover Zoom",
      "classes": "w-72 h-48 object-cover rounded-xl shadow-md bg-slate-200 hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer"
    },
    {
      "id": "avatar-circle",
      "name": "Circular Avatar",
      "classes": "w-28 h-28 object-cover rounded-full ring-4 ring-white shadow-lg bg-slate-200"
    },
    {
      "id": "avatar-gradient-ring",
      "name": "Ringed Avatar",
      "classes": "w-28 h-28 object-cover rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition-transform duration-200"
    },
    {
      "id": "polaroid-frame",
      "name": "Polaroid Frame",
      "classes": "w-64 h-64 object-cover bg-white p-3 pb-10 rounded-sm shadow-xl border border-slate-200 -rotate-1 hover:rotate-0 transition-transform duration-300"
    },
    {
      "id": "hero-banner",
      "name": "Full Banner",
      "classes": "w-full h-64 object-cover rounded-2xl shadow-lg bg-slate-200"
    },
    {
      "id": "grayscale-reveal",
      "name": "Grayscale Reveal",
      "classes": "w-72 h-48 object-cover rounded-xl shadow-md bg-slate-200 grayscale hover:grayscale-0 transition-all duration-500"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-72 h-48 object-cover rounded-lg bg-slate-200 border-2 border-slate-950 shadow-[5px_5px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "glass-framed",
      "name": "Glass Framed",
      "classes": "w-72 h-48 object-cover rounded-2xl p-1.5 bg-white/60 backdrop-blur-md border border-white/70 shadow-xl"
    },
    {
      "id": "soft-squircle",
      "name": "Soft Squircle",
      "classes": "w-56 h-56 object-cover rounded-3xl shadow-lg shadow-indigo-500/15 bg-slate-200 hover:-translate-y-1 transition-transform duration-300"
    },
    {
      "id": "cinematic-dark",
      "name": "Cinematic Dark",
      "classes": "w-80 h-44 object-cover rounded-xl bg-slate-900 ring-1 ring-white/15 shadow-2xl shadow-black/40 brightness-95 hover:brightness-110 transition-all duration-300"
    },
    {
      "id": "thumbnail-square",
      "name": "Compact Thumbnail",
      "classes": "w-24 h-24 object-cover rounded-lg border border-slate-300 shadow-sm bg-slate-100 hover:ring-2 hover:ring-blue-500 transition-all duration-200"
    }
  ],
  "section": [
    {
      "id": "clean-light",
      "name": "Clean Light",
      "classes": "w-full min-h-[160px] py-12 px-6 md:px-10 bg-white border border-slate-200/80 rounded-2xl shadow-sm"
    },
    {
      "id": "hero-gradient",
      "name": "Hero Gradient",
      "classes": "w-full min-h-[200px] py-16 px-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl shadow-2xl"
    },
    {
      "id": "soft-band",
      "name": "Soft Slate Band",
      "classes": "w-full min-h-[160px] py-12 px-8 bg-slate-50 border-y border-slate-200"
    },
    {
      "id": "indigo-tint",
      "name": "Indigo Feature Band",
      "classes": "w-full min-h-[160px] py-12 px-8 bg-gradient-to-r from-indigo-50 via-white to-sky-50 border border-indigo-100 rounded-2xl shadow-sm"
    },
    {
      "id": "dark-modern",
      "name": "Dark Modern",
      "classes": "w-full min-h-[180px] py-14 px-8 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 shadow-xl"
    },
    {
      "id": "glass-showcase",
      "name": "Glass Showcase",
      "classes": "w-full min-h-[160px] py-12 px-8 bg-white/75 backdrop-blur-xl border border-white/60 rounded-3xl shadow-xl shadow-slate-200/60"
    },
    {
      "id": "centered-stack",
      "name": "Centered Stack",
      "classes": "w-full min-h-[180px] py-14 px-8 bg-white border border-slate-200 rounded-2xl shadow-md flex flex-col items-center justify-center text-center gap-4"
    },
    {
      "id": "split-grid",
      "name": "Split 2-Column",
      "classes": "w-full min-h-[180px] py-12 px-8 bg-white border border-slate-200 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
    },
    {
      "id": "warm-editorial",
      "name": "Warm Editorial",
      "classes": "w-full min-h-[160px] py-12 px-8 bg-amber-50/70 border border-amber-200/70 rounded-2xl"
    },
    {
      "id": "emerald-highlight",
      "name": "Emerald CTA Band",
      "classes": "w-full min-h-[160px] py-12 px-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl shadow-lg shadow-emerald-500/25"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[160px] py-10 px-8 bg-white border-2 border-slate-950 rounded-xl shadow-[8px_8px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "minimal-borderless",
      "name": "Minimal Open",
      "classes": "w-full min-h-[140px] py-10 px-6 bg-transparent"
    }
  ],
  "main": [
    {
      "id": "centered-workspace",
      "name": "Centered Workspace",
      "classes": "w-full min-h-[240px] max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-md border border-slate-200/80 space-y-6"
    },
    {
      "id": "app-dashboard",
      "name": "Dashboard Canvas",
      "classes": "w-full min-h-[240px] p-8 bg-slate-50 rounded-2xl border border-slate-200 space-y-6"
    },
    {
      "id": "dark-dashboard",
      "name": "Dark Dashboard",
      "classes": "w-full min-h-[240px] p-8 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl space-y-6"
    },
    {
      "id": "editorial-reading",
      "name": "Editorial Reading",
      "classes": "w-full min-h-[240px] max-w-3xl mx-auto px-8 py-12 bg-white rounded-xl shadow-sm border border-slate-100 space-y-6"
    },
    {
      "id": "soft-gradient-bg",
      "name": "Soft Aura Surface",
      "classes": "w-full min-h-[240px] p-8 bg-gradient-to-b from-slate-50 via-white to-indigo-50/40 rounded-2xl border border-slate-200/70 shadow-sm space-y-6"
    },
    {
      "id": "glass-shell",
      "name": "Glass App Shell",
      "classes": "w-full min-h-[240px] p-8 bg-white/75 backdrop-blur-xl rounded-3xl border border-white/70 shadow-xl space-y-6"
    },
    {
      "id": "grid-bento",
      "name": "Bento Grid Main",
      "classes": "w-full min-h-[240px] p-6 bg-slate-100 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6"
    },
    {
      "id": "split-content",
      "name": "Two-Column Main",
      "classes": "w-full min-h-[240px] p-6 bg-white rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8"
    },
    {
      "id": "warm-paper",
      "name": "Warm Paper",
      "classes": "w-full min-h-[240px] p-8 bg-stone-50 text-stone-900 rounded-2xl border border-stone-200 shadow-sm space-y-6"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[240px] p-8 bg-white border-2 border-slate-950 rounded-xl shadow-[8px_8px_0px_0px_rgba(2,6,23,1)] space-y-6"
    },
    {
      "id": "full-bleed-clean",
      "name": "Full-Bleed Clean",
      "classes": "w-full min-h-[240px] p-6 md:p-10 bg-white space-y-8"
    },
    {
      "id": "midnight-indigo",
      "name": "Midnight Indigo",
      "classes": "w-full min-h-[240px] p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl shadow-2xl space-y-6"
    }
  ],
  "article": [
    {
      "id": "blog-card",
      "name": "Modern Blog Card",
      "classes": "w-full min-h-[160px] p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-3"
    },
    {
      "id": "editorial-prose",
      "name": "Editorial Prose",
      "classes": "w-full min-h-[160px] max-w-2xl p-8 bg-white border border-slate-100 rounded-xl shadow-md space-y-4 leading-relaxed text-slate-700"
    },
    {
      "id": "featured-accent",
      "name": "Featured Left Accent",
      "classes": "w-full min-h-[160px] p-6 bg-white border border-slate-200 border-l-4 border-l-indigo-600 rounded-r-xl shadow-md hover:shadow-lg transition-shadow duration-200 space-y-3"
    },
    {
      "id": "dark-news",
      "name": "Dark Feature Card",
      "classes": "w-full min-h-[160px] p-6 bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl shadow-xl hover:border-indigo-500/50 transition-colors duration-300 space-y-3"
    },
    {
      "id": "glass-story",
      "name": "Glass Story Card",
      "classes": "w-full min-h-[160px] p-6 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 space-y-3"
    },
    {
      "id": "warm-journal",
      "name": "Warm Journal",
      "classes": "w-full min-h-[160px] p-7 bg-amber-50/60 border border-amber-200/70 rounded-2xl shadow-sm font-serif text-stone-800 space-y-3"
    },
    {
      "id": "minimal-divider",
      "name": "Minimal List Entry",
      "classes": "w-full min-h-[120px] py-6 px-4 bg-transparent border-b border-slate-200 hover:bg-slate-50/80 transition-colors duration-200 space-y-2"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[160px] p-6 bg-white border-2 border-slate-950 rounded-lg shadow-[5px_5px_0px_0px_rgba(2,6,23,1)] hover:-translate-y-0.5 transition-transform duration-200 space-y-3"
    },
    {
      "id": "gradient-border",
      "name": "Soft Indigo Tint",
      "classes": "w-full min-h-[160px] p-6 bg-gradient-to-br from-indigo-50/70 to-white border border-indigo-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 space-y-3"
    },
    {
      "id": "compact-feed",
      "name": "Compact Feed Item",
      "classes": "w-full min-h-[110px] p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-white hover:shadow-md transition-all duration-200 space-y-2"
    },
    {
      "id": "spotlight-dark",
      "name": "Spotlight Gradient",
      "classes": "w-full min-h-[160px] p-7 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl shadow-xl border border-indigo-500/20 space-y-3"
    },
    {
      "id": "elevated-magazine",
      "name": "Magazine Feature",
      "classes": "w-full min-h-[180px] p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-100 space-y-4"
    }
  ],
  "header": [
    {
      "id": "clean-sticky-bar",
      "name": "Clean Top Bar",
      "classes": "w-full min-h-[72px] px-6 py-4 bg-white border-b border-slate-200 shadow-xs flex items-center justify-between gap-4"
    },
    {
      "id": "dark-enterprise",
      "name": "Dark Enterprise",
      "classes": "w-full min-h-[76px] px-8 py-4 bg-slate-900 text-white rounded-xl shadow-lg flex items-center justify-between gap-4"
    },
    {
      "id": "glass-floating",
      "name": "Floating Glass",
      "classes": "w-full min-h-[72px] px-6 py-3.5 bg-white/75 backdrop-blur-xl border border-white/70 rounded-2xl shadow-lg shadow-slate-200/60 flex items-center justify-between gap-4"
    },
    {
      "id": "gradient-hero-header",
      "name": "Gradient Hero",
      "classes": "w-full min-h-[120px] px-8 py-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-2xl shadow-xl shadow-indigo-500/25 flex flex-col justify-center gap-2"
    },
    {
      "id": "centered-editorial",
      "name": "Centered Editorial",
      "classes": "w-full min-h-[110px] px-6 py-8 bg-slate-50 border-b border-slate-200 flex flex-col items-center justify-center text-center gap-2"
    },
    {
      "id": "pill-floating-bar",
      "name": "Floating Pill Bar",
      "classes": "w-full min-h-[68px] px-8 py-3 bg-slate-900/95 text-white rounded-full shadow-xl shadow-slate-900/20 flex items-center justify-between gap-4"
    },
    {
      "id": "accent-stripe",
      "name": "Top Accent Stripe",
      "classes": "w-full min-h-[76px] px-6 py-4 bg-white border-t-4 border-t-indigo-600 border-b border-slate-200 shadow-sm flex items-center justify-between gap-4"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[76px] px-6 py-4 bg-amber-300 text-slate-950 border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] flex items-center justify-between gap-4"
    },
    {
      "id": "soft-indigo",
      "name": "Soft Indigo Banner",
      "classes": "w-full min-h-[100px] px-8 py-6 bg-indigo-50 border border-indigo-100 text-indigo-950 rounded-2xl flex items-center justify-between gap-4"
    },
    {
      "id": "midnight-blur",
      "name": "Midnight Blur",
      "classes": "w-full min-h-[76px] px-6 py-4 bg-slate-950/90 backdrop-blur-md text-slate-100 border border-slate-800 rounded-xl shadow-xl flex items-center justify-between gap-4"
    },
    {
      "id": "minimal-transparent",
      "name": "Minimal Open",
      "classes": "w-full min-h-[72px] px-4 py-4 bg-transparent border-b border-slate-200/70 flex items-center justify-between gap-4"
    },
    {
      "id": "emerald-brand",
      "name": "Emerald Brand",
      "classes": "w-full min-h-[80px] px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-between gap-4"
    }
  ],
  "footer": [
    {
      "id": "dark-corporate",
      "name": "Dark Corporate",
      "classes": "w-full min-h-[120px] px-8 py-10 bg-slate-900 text-slate-300 rounded-xl shadow-lg border-t border-slate-800 flex flex-wrap items-center justify-between gap-6"
    },
    {
      "id": "clean-light",
      "name": "Clean Light",
      "classes": "w-full min-h-[100px] px-8 py-8 bg-slate-50 text-slate-600 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm"
    },
    {
      "id": "centered-minimal",
      "name": "Centered Minimal",
      "classes": "w-full min-h-[100px] px-6 py-8 bg-white text-slate-500 border-t border-slate-200 flex flex-col items-center justify-center text-center gap-3 text-sm"
    },
    {
      "id": "midnight-gradient",
      "name": "Midnight Gradient",
      "classes": "w-full min-h-[130px] px-8 py-10 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-slate-300 rounded-2xl shadow-xl"
    },
    {
      "id": "floating-card",
      "name": "Floating Card",
      "classes": "w-full min-h-[110px] px-8 py-8 bg-white text-slate-600 border border-slate-200 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-4"
    },
    {
      "id": "multi-col-grid",
      "name": "Multi-Column Grid",
      "classes": "w-full min-h-[150px] px-8 py-10 bg-slate-900 text-slate-300 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-8"
    },
    {
      "id": "glass-subtle",
      "name": "Frosted Glass",
      "classes": "w-full min-h-[100px] px-8 py-6 bg-white/70 backdrop-blur-md text-slate-700 border border-white/70 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-4"
    },
    {
      "id": "indigo-brand",
      "name": "Indigo Brand",
      "classes": "w-full min-h-[120px] px-8 py-10 bg-indigo-950 text-indigo-200 rounded-2xl shadow-lg flex flex-wrap items-center justify-between gap-6"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[110px] px-8 py-8 bg-slate-100 text-slate-950 border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] flex flex-wrap items-center justify-between gap-4"
    },
    {
      "id": "warm-stone",
      "name": "Warm Stone",
      "classes": "w-full min-h-[110px] px-8 py-8 bg-stone-100 text-stone-600 border-t border-stone-300 flex flex-wrap items-center justify-between gap-4 text-sm"
    },
    {
      "id": "compact-legal",
      "name": "Compact Legal Bar",
      "classes": "w-full min-h-[64px] px-6 py-4 bg-slate-950 text-slate-400 text-xs rounded-lg flex items-center justify-between gap-4"
    },
    {
      "id": "top-accent-light",
      "name": "Top Accent Light",
      "classes": "w-full min-h-[110px] px-8 py-8 bg-white text-slate-600 border-t-4 border-t-blue-600 shadow-sm rounded-b-xl flex flex-wrap items-center justify-between gap-4"
    }
  ],
  "nav": [
    {
      "id": "horizontal-clean",
      "name": "Clean Horizontal",
      "classes": "w-full min-h-[60px] px-6 py-3 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-wrap items-center gap-6"
    },
    {
      "id": "dark-sleek",
      "name": "Dark Sleek",
      "classes": "w-full min-h-[60px] px-6 py-3 bg-slate-900 text-white rounded-xl shadow-lg flex flex-wrap items-center gap-6"
    },
    {
      "id": "floating-pill",
      "name": "Floating Pill Nav",
      "classes": "w-full min-h-[56px] px-8 py-2.5 bg-white/90 backdrop-blur-lg border border-slate-200/80 rounded-full shadow-lg shadow-slate-200/60 flex flex-wrap items-center justify-center gap-6"
    },
    {
      "id": "dark-pill",
      "name": "Dark Pill Nav",
      "classes": "w-full min-h-[56px] px-8 py-2.5 bg-slate-950/90 backdrop-blur-lg text-slate-100 border border-slate-800 rounded-full shadow-xl flex flex-wrap items-center justify-center gap-6"
    },
    {
      "id": "sidebar-vertical",
      "name": "Vertical Sidebar",
      "classes": "w-64 min-h-[200px] p-4 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-2"
    },
    {
      "id": "dark-sidebar",
      "name": "Dark Sidebar",
      "classes": "w-64 min-h-[200px] p-4 bg-slate-900 text-slate-200 border border-slate-800 rounded-2xl shadow-xl flex flex-col gap-2"
    },
    {
      "id": "segmented-tabs",
      "name": "Segmented Tabs",
      "classes": "inline-flex items-center p-1.5 bg-slate-100 border border-slate-200/80 rounded-xl gap-1"
    },
    {
      "id": "underline-tabs",
      "name": "Underline Bar",
      "classes": "w-full min-h-[52px] px-4 py-2 bg-transparent border-b border-slate-200 flex items-center gap-6"
    },
    {
      "id": "gradient-brand",
      "name": "Gradient Brand",
      "classes": "w-full min-h-[60px] px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl shadow-md shadow-indigo-500/25 flex flex-wrap items-center gap-6"
    },
    {
      "id": "glass-nav",
      "name": "Frosted Glass",
      "classes": "w-full min-h-[60px] px-6 py-3 bg-white/65 backdrop-blur-md border border-white/70 rounded-2xl shadow-md flex flex-wrap items-center gap-6"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full min-h-[60px] px-6 py-3 bg-white border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] flex flex-wrap items-center gap-6"
    },
    {
      "id": "minimal-breadcrumb",
      "name": "Breadcrumb Strip",
      "classes": "w-full min-h-[44px] px-4 py-2 bg-slate-50 border border-slate-200/70 rounded-lg text-sm text-slate-600 flex items-center gap-2"
    }
  ],
  "h1": [
    {
      "id": "hero-bold",
      "name": "Hero Bold",
      "classes": "text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight"
    },
    {
      "id": "gradient-indigo",
      "name": "Indigo Gradient",
      "classes": "text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight"
    },
    {
      "id": "ocean-gradient",
      "name": "Ocean Gradient",
      "classes": "text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent leading-tight"
    },
    {
      "id": "editorial-serif",
      "name": "Editorial Serif",
      "classes": "font-serif text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-snug"
    },
    {
      "id": "ultra-light",
      "name": "Minimal Light",
      "classes": "text-4xl md:text-5xl font-light tracking-tight text-slate-800 leading-tight"
    },
    {
      "id": "dark-banner",
      "name": "Dark Banner",
      "classes": "text-3xl md:text-4xl font-extrabold tracking-tight text-white bg-slate-900 px-6 py-4 rounded-xl shadow-lg"
    },
    {
      "id": "underline-accent",
      "name": "Underline Accent",
      "classes": "text-4xl font-bold tracking-tight text-slate-900 pb-3 border-b-4 border-blue-600 inline-block"
    },
    {
      "id": "neon-glow",
      "name": "Neon Glow",
      "classes": "text-4xl md:text-5xl font-black tracking-tight text-cyan-400 bg-slate-950 px-6 py-3 rounded-xl drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "text-4xl font-black uppercase tracking-tight text-slate-950 bg-amber-300 px-5 py-2 border-2 border-slate-950 shadow-[5px_5px_0px_0px_rgba(2,6,23,1)] inline-block"
    },
    {
      "id": "soft-shadow",
      "name": "Soft Elevated",
      "classes": "text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm"
    },
    {
      "id": "centered-display",
      "name": "Centered Display",
      "classes": "w-full text-center text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-none"
    },
    {
      "id": "left-accent-bar",
      "name": "Left Accent Bar",
      "classes": "text-4xl font-extrabold tracking-tight text-slate-900 pl-4 border-l-8 border-indigo-600"
    }
  ],
  "h2": [
    {
      "id": "section-clean",
      "name": "Section Clean",
      "classes": "text-3xl font-bold tracking-tight text-slate-900 leading-snug"
    },
    {
      "id": "gradient-indigo",
      "name": "Indigo Gradient",
      "classes": "text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent"
    },
    {
      "id": "bottom-divider",
      "name": "Bordered Bottom",
      "classes": "text-2xl md:text-3xl font-bold tracking-tight text-slate-900 pb-2.5 border-b border-slate-200 w-full"
    },
    {
      "id": "left-bar-accent",
      "name": "Left Bar Accent",
      "classes": "text-2xl md:text-3xl font-bold text-slate-900 pl-3.5 border-l-4 border-blue-600"
    },
    {
      "id": "editorial-serif",
      "name": "Editorial Serif",
      "classes": "font-serif text-3xl font-semibold text-slate-900 tracking-normal"
    },
    {
      "id": "dark-pill-header",
      "name": "Dark Pill Block",
      "classes": "text-2xl font-bold text-white bg-slate-900 px-5 py-2.5 rounded-xl shadow-md inline-block"
    },
    {
      "id": "soft-tinted",
      "name": "Soft Tinted Block",
      "classes": "text-2xl font-bold text-indigo-900 bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100 inline-block"
    },
    {
      "id": "minimal-light",
      "name": "Minimal Light",
      "classes": "text-3xl font-light tracking-tight text-slate-700"
    },
    {
      "id": "centered-bold",
      "name": "Centered Bold",
      "classes": "w-full text-center text-3xl font-extrabold tracking-tight text-slate-900"
    },
    {
      "id": "emerald-gradient",
      "name": "Emerald Gradient",
      "classes": "text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "text-2xl font-black uppercase text-slate-950 bg-lime-300 px-4 py-1.5 border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] inline-block"
    },
    {
      "id": "hover-shift",
      "name": "Interactive Hover",
      "classes": "text-3xl font-bold tracking-tight text-slate-900 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
    }
  ],
  "h3": [
    {
      "id": "card-title",
      "name": "Card Title",
      "classes": "text-xl md:text-2xl font-semibold tracking-tight text-slate-900"
    },
    {
      "id": "bold-compact",
      "name": "Bold Compact",
      "classes": "text-xl font-bold text-slate-900 leading-snug"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Accent",
      "classes": "text-xl font-bold text-indigo-600 tracking-tight"
    },
    {
      "id": "left-border",
      "name": "Left Border",
      "classes": "text-xl font-semibold text-slate-800 pl-3 border-l-4 border-emerald-500"
    },
    {
      "id": "bottom-accent",
      "name": "Bottom Rule",
      "classes": "text-xl font-semibold text-slate-900 pb-1.5 border-b-2 border-slate-200"
    },
    {
      "id": "gradient-subtle",
      "name": "Subtle Gradient",
      "classes": "text-2xl font-bold bg-gradient-to-r from-slate-900 to-indigo-600 bg-clip-text text-transparent"
    },
    {
      "id": "editorial-serif",
      "name": "Editorial Serif",
      "classes": "font-serif text-2xl font-medium text-slate-900"
    },
    {
      "id": "soft-badge-heading",
      "name": "Soft Boxed",
      "classes": "text-lg font-semibold text-slate-800 bg-slate-100 px-3.5 py-1.5 rounded-lg inline-block"
    },
    {
      "id": "dark-badge-heading",
      "name": "Dark Boxed",
      "classes": "text-lg font-semibold text-white bg-slate-800 px-3.5 py-1.5 rounded-lg shadow-sm inline-block"
    },
    {
      "id": "uppercase-modern",
      "name": "Uppercase Modern",
      "classes": "text-lg font-bold uppercase tracking-wider text-slate-800"
    },
    {
      "id": "centered-sub",
      "name": "Centered Subtitle",
      "classes": "w-full text-center text-2xl font-semibold text-slate-800"
    },
    {
      "id": "hover-blue",
      "name": "Hover Link Style",
      "classes": "text-xl font-semibold text-slate-900 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
    }
  ],
  "h4": [
    {
      "id": "clean-subhead",
      "name": "Clean Subheading",
      "classes": "text-lg font-semibold text-slate-900 tracking-tight"
    },
    {
      "id": "muted-slate",
      "name": "Muted Slate",
      "classes": "text-lg font-medium text-slate-600"
    },
    {
      "id": "blue-accent",
      "name": "Blue Accent",
      "classes": "text-lg font-semibold text-blue-600"
    },
    {
      "id": "uppercase-label",
      "name": "Uppercase Group",
      "classes": "text-sm font-bold uppercase tracking-wider text-slate-700"
    },
    {
      "id": "pill-tag",
      "name": "Soft Pill",
      "classes": "text-sm font-semibold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 inline-block"
    },
    {
      "id": "dark-tag",
      "name": "Dark Pill",
      "classes": "text-sm font-semibold text-white bg-slate-900 px-3 py-1 rounded-full shadow-sm inline-block"
    },
    {
      "id": "left-dot-bar",
      "name": "Left Accent",
      "classes": "text-lg font-semibold text-slate-800 pl-2.5 border-l-3 border-blue-500"
    },
    {
      "id": "editorial-serif",
      "name": "Editorial Serif",
      "classes": "font-serif text-lg font-semibold text-slate-800"
    },
    {
      "id": "underlined",
      "name": "Underlined",
      "classes": "text-lg font-semibold text-slate-900 underline decoration-indigo-500 decoration-2 underline-offset-4"
    },
    {
      "id": "gradient-text",
      "name": "Gradient Accent",
      "classes": "text-lg font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent"
    },
    {
      "id": "bordered-box",
      "name": "Bordered Box",
      "classes": "text-base font-semibold text-slate-800 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs inline-block"
    },
    {
      "id": "hover-highlight",
      "name": "Hover Highlight",
      "classes": "text-lg font-semibold text-slate-800 hover:text-indigo-600 transition-colors duration-200 cursor-pointer"
    }
  ],
  "h5": [
    {
      "id": "clean-compact",
      "name": "Clean Compact",
      "classes": "text-base font-semibold text-slate-900"
    },
    {
      "id": "uppercase-wide",
      "name": "Uppercase Wide",
      "classes": "text-xs font-bold uppercase tracking-widest text-slate-500"
    },
    {
      "id": "indigo-kicker",
      "name": "Indigo Kicker",
      "classes": "text-sm font-bold uppercase tracking-wider text-indigo-600"
    },
    {
      "id": "emerald-kicker",
      "name": "Emerald Kicker",
      "classes": "text-sm font-bold uppercase tracking-wider text-emerald-600"
    },
    {
      "id": "soft-chip",
      "name": "Soft Chip",
      "classes": "text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md inline-block"
    },
    {
      "id": "dark-chip",
      "name": "Dark Chip",
      "classes": "text-xs font-semibold text-white bg-slate-800 px-2.5 py-1 rounded-md shadow-xs inline-block"
    },
    {
      "id": "bottom-border",
      "name": "Bottom Divider",
      "classes": "text-base font-semibold text-slate-800 pb-1 border-b border-slate-200"
    },
    {
      "id": "serif-italic",
      "name": "Serif Italic",
      "classes": "font-serif italic text-base font-medium text-slate-700"
    },
    {
      "id": "mono-tech",
      "name": "Monospace Tech",
      "classes": "font-mono text-sm font-semibold text-slate-700 tracking-tight"
    },
    {
      "id": "amber-badge",
      "name": "Amber Accent",
      "classes": "text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md inline-block"
    },
    {
      "id": "left-bar",
      "name": "Left Accent",
      "classes": "text-sm font-semibold text-slate-800 pl-2 border-l-2 border-slate-400"
    },
    {
      "id": "hover-indigo",
      "name": "Hover Indigo",
      "classes": "text-base font-semibold text-slate-700 hover:text-indigo-600 transition-colors duration-200 cursor-pointer"
    }
  ],
  "h6": [
    {
      "id": "eyebrow-slate",
      "name": "Slate Eyebrow",
      "classes": "text-xs font-bold uppercase tracking-widest text-slate-500"
    },
    {
      "id": "eyebrow-blue",
      "name": "Blue Eyebrow",
      "classes": "text-xs font-bold uppercase tracking-widest text-blue-600"
    },
    {
      "id": "pill-micro",
      "name": "Micro Pill",
      "classes": "text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full inline-block"
    },
    {
      "id": "dark-micro",
      "name": "Dark Micro Pill",
      "classes": "text-xs font-semibold text-white bg-slate-900 px-2.5 py-0.5 rounded-full inline-block"
    },
    {
      "id": "clean-small",
      "name": "Clean Small",
      "classes": "text-sm font-semibold text-slate-800"
    },
    {
      "id": "mono-label",
      "name": "Mono Label",
      "classes": "font-mono text-xs font-semibold uppercase tracking-wider text-slate-600"
    },
    {
      "id": "rose-alert",
      "name": "Rose Alert",
      "classes": "text-xs font-bold uppercase tracking-wider text-rose-600"
    },
    {
      "id": "emerald-status",
      "name": "Emerald Status",
      "classes": "text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-block"
    },
    {
      "id": "subtle-italic",
      "name": "Subtle Italic",
      "classes": "text-xs font-medium italic text-slate-500"
    },
    {
      "id": "underlined-micro",
      "name": "Underlined Micro",
      "classes": "text-xs font-bold uppercase tracking-wider text-slate-700 underline underline-offset-4 decoration-slate-300"
    },
    {
      "id": "gradient-micro",
      "name": "Gradient Micro",
      "classes": "text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent"
    },
    {
      "id": "bordered-micro",
      "name": "Bordered Micro",
      "classes": "text-xs font-semibold text-slate-600 border border-slate-300 px-2 py-0.5 rounded inline-block"
    }
  ],
  "span": [
    {
      "id": "badge-blue",
      "name": "Blue Badge",
      "classes": "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800"
    },
    {
      "id": "badge-emerald",
      "name": "Success Badge",
      "classes": "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200"
    },
    {
      "id": "badge-amber",
      "name": "Warning Badge",
      "classes": "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200"
    },
    {
      "id": "badge-rose",
      "name": "Danger Badge",
      "classes": "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200"
    },
    {
      "id": "badge-dark",
      "name": "Dark Pill",
      "classes": "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white shadow-sm"
    },
    {
      "id": "gradient-pill",
      "name": "Gradient Pill",
      "classes": "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/25"
    },
    {
      "id": "outline-tag",
      "name": "Outline Tag",
      "classes": "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium text-slate-700 border border-slate-300 bg-white"
    },
    {
      "id": "gradient-inline",
      "name": "Gradient Text",
      "classes": "font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent"
    },
    {
      "id": "glass-chip",
      "name": "Glass Chip",
      "classes": "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-slate-800 bg-white/70 backdrop-blur-md border border-white/70 shadow-sm"
    },
    {
      "id": "pulse-live",
      "name": "Live Pulse Tag",
      "classes": "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-600 text-white shadow-sm animate-pulse"
    },
    {
      "id": "mono-tag",
      "name": "Mono Token",
      "classes": "inline-block font-mono text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist Tag",
      "classes": "inline-flex items-center px-2.5 py-0.5 text-xs font-bold text-slate-950 bg-yellow-300 border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    }
  ],
  "textarea": [
    {
      "id": "modern-clean",
      "name": "Modern Clean",
      "classes": "w-80 min-h-[110px] p-3.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/35 focus:border-blue-500 transition-all duration-200"
    },
    {
      "id": "filled-soft",
      "name": "Soft Filled",
      "classes": "w-80 min-h-[110px] p-3.5 text-sm text-slate-900 bg-slate-100 border border-transparent rounded-xl placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 transition-all duration-200"
    },
    {
      "id": "dark-editor",
      "name": "Dark Editor",
      "classes": "w-80 min-h-[120px] p-4 text-sm text-slate-100 bg-slate-900 border border-slate-700 rounded-xl shadow-inner placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-400 transition-all duration-200"
    },
    {
      "id": "code-mono",
      "name": "Code Monospace",
      "classes": "w-80 min-h-[120px] p-4 font-mono text-xs text-emerald-300 bg-slate-950 border border-slate-800 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all duration-200"
    },
    {
      "id": "elevated-floating",
      "name": "Elevated Floating",
      "classes": "w-80 min-h-[110px] p-4 text-sm text-slate-800 bg-white border border-slate-100 rounded-2xl shadow-md shadow-slate-200/70 focus:outline-none focus:shadow-lg focus:ring-2 focus:ring-blue-500/30 transition-all duration-200"
    },
    {
      "id": "glass-frost",
      "name": "Frosted Glass",
      "classes": "w-80 min-h-[110px] p-4 text-sm text-slate-900 bg-white/65 backdrop-blur-md border border-white/70 rounded-2xl shadow-md focus:outline-none focus:bg-white/90 focus:ring-2 focus:ring-indigo-400/40 transition-all duration-200"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-80 min-h-[110px] p-3.5 text-sm font-medium text-slate-950 bg-white border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] focus:outline-none focus:bg-amber-50 transition-colors duration-150"
    },
    {
      "id": "warm-note",
      "name": "Warm Note Pad",
      "classes": "w-80 min-h-[120px] p-4 text-sm text-stone-800 bg-amber-50/70 border border-amber-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 transition-all duration-200"
    },
    {
      "id": "minimal-underline",
      "name": "Minimal Bottom",
      "classes": "w-80 min-h-[100px] p-2 text-sm text-slate-800 bg-transparent border-0 border-b-2 border-slate-300 rounded-none focus:outline-none focus:border-blue-600 transition-colors duration-200"
    },
    {
      "id": "success-state",
      "name": "Valid Success",
      "classes": "w-80 min-h-[100px] p-3.5 text-sm text-emerald-900 bg-emerald-50/40 border border-emerald-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-200"
    },
    {
      "id": "error-state",
      "name": "Error State",
      "classes": "w-80 min-h-[100px] p-3.5 text-sm text-rose-900 bg-rose-50/40 border border-rose-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/30 transition-all duration-200"
    },
    {
      "id": "full-width-comment",
      "name": "Full Width Comment",
      "classes": "w-full min-h-[120px] p-4 text-sm text-slate-900 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all duration-200"
    }
  ],
  "label": [
    {
      "id": "form-clean",
      "name": "Clean Form Label",
      "classes": "inline-block text-sm font-medium text-slate-700 mb-1"
    },
    {
      "id": "bold-dark",
      "name": "Bold Dark",
      "classes": "inline-block text-sm font-semibold text-slate-900 mb-1"
    },
    {
      "id": "uppercase-micro",
      "name": "Uppercase Micro",
      "classes": "inline-block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Accent",
      "classes": "inline-block text-sm font-semibold text-indigo-600 mb-1"
    },
    {
      "id": "pill-chip",
      "name": "Soft Pill Label",
      "classes": "inline-flex items-center px-3 py-1 text-xs font-semibold text-slate-700 bg-slate-100 rounded-full border border-slate-200"
    },
    {
      "id": "dark-chip",
      "name": "Dark Pill Label",
      "classes": "inline-flex items-center px-3 py-1 text-xs font-semibold text-white bg-slate-900 rounded-full shadow-xs"
    },
    {
      "id": "required-rose",
      "name": "Required Highlight",
      "classes": "inline-block text-sm font-semibold text-rose-600 mb-1"
    },
    {
      "id": "success-green",
      "name": "Success Label",
      "classes": "inline-block text-sm font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200"
    },
    {
      "id": "mono-field",
      "name": "Monospace Field",
      "classes": "inline-block font-mono text-xs font-semibold text-slate-600 uppercase tracking-wide"
    },
    {
      "id": "interactive-toggle",
      "name": "Interactive Option",
      "classes": "inline-flex items-center px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg shadow-xs hover:bg-slate-50 hover:border-blue-400 cursor-pointer transition-all duration-200"
    },
    {
      "id": "subtle-muted",
      "name": "Subtle Muted",
      "classes": "inline-block text-xs font-medium text-slate-500"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "inline-block px-2.5 py-0.5 text-xs font-bold uppercase text-slate-950 bg-amber-300 border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    }
  ],
  "form": [
    {
      "id": "clean-card",
      "name": "Clean Form Card",
      "classes": "w-full max-w-lg p-8 bg-white border border-slate-200 rounded-2xl shadow-lg space-y-5"
    },
    {
      "id": "soft-slate",
      "name": "Soft Slate Form",
      "classes": "w-full max-w-lg p-8 bg-slate-50 border border-slate-200 rounded-2xl space-y-5"
    },
    {
      "id": "dark-auth",
      "name": "Dark Auth Form",
      "classes": "w-full max-w-md p-8 bg-slate-900 text-white border border-slate-800 rounded-2xl shadow-2xl space-y-5"
    },
    {
      "id": "glass-modal",
      "name": "Frosted Glass",
      "classes": "w-full max-w-lg p-8 bg-white/75 backdrop-blur-xl border border-white/70 rounded-3xl shadow-xl shadow-slate-200/60 space-y-5"
    },
    {
      "id": "inline-bar",
      "name": "Inline Horizontal",
      "classes": "w-full p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-wrap items-center gap-3"
    },
    {
      "id": "two-col-grid",
      "name": "2-Column Grid",
      "classes": "w-full p-8 bg-white border border-slate-200 rounded-2xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-5"
    },
    {
      "id": "top-accent",
      "name": "Top Accent Stripe",
      "classes": "w-full max-w-lg p-8 bg-white border border-slate-200 border-t-4 border-t-indigo-600 rounded-xl shadow-lg space-y-5"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full max-w-lg p-8 bg-amber-50 border-2 border-slate-950 rounded-xl shadow-[6px_6px_0px_0px_rgba(2,6,23,1)] space-y-5"
    },
    {
      "id": "gradient-subtle",
      "name": "Soft Indigo Tint",
      "classes": "w-full max-w-lg p-8 bg-gradient-to-br from-white to-indigo-50/60 border border-indigo-100 rounded-2xl shadow-md space-y-5"
    },
    {
      "id": "minimal-borderless",
      "name": "Minimal Open",
      "classes": "w-full max-w-lg p-4 bg-transparent space-y-4"
    },
    {
      "id": "compact-sidebar",
      "name": "Compact Filter Form",
      "classes": "w-full max-w-sm p-5 bg-white border border-slate-200 rounded-xl shadow-sm space-y-3"
    },
    {
      "id": "midnight-glow",
      "name": "Midnight Glow",
      "classes": "w-full max-w-md p-8 bg-slate-950 text-slate-100 border border-indigo-500/30 rounded-2xl shadow-[0_0_30px_rgba(99,102,241,0.15)] space-y-5"
    }
  ],
  "strong": [
    {
      "id": "crisp-bold",
      "name": "Crisp Bold",
      "classes": "font-bold text-slate-900"
    },
    {
      "id": "extra-black",
      "name": "Extra Heavy",
      "classes": "font-extrabold text-slate-950 tracking-tight"
    },
    {
      "id": "indigo-pop",
      "name": "Indigo Emphasis",
      "classes": "font-bold text-indigo-600"
    },
    {
      "id": "gradient-pop",
      "name": "Gradient Bold",
      "classes": "font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
    },
    {
      "id": "soft-highlight",
      "name": "Soft Highlight",
      "classes": "font-bold text-slate-900 bg-amber-100 px-1.5 py-0.5 rounded"
    },
    {
      "id": "blue-pill",
      "name": "Blue Highlight",
      "classes": "font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-md"
    },
    {
      "id": "emerald-positive",
      "name": "Emerald Positive",
      "classes": "font-bold text-emerald-700"
    },
    {
      "id": "rose-critical",
      "name": "Rose Critical",
      "classes": "font-bold text-rose-600"
    },
    {
      "id": "underline-thick",
      "name": "Thick Underline",
      "classes": "font-bold text-slate-900 underline decoration-blue-500 decoration-2 underline-offset-4"
    },
    {
      "id": "dark-inverted",
      "name": "Dark Inverted",
      "classes": "font-bold text-white bg-slate-900 px-2 py-0.5 rounded shadow-xs"
    },
    {
      "id": "uppercase-impact",
      "name": "Uppercase Impact",
      "classes": "font-extrabold uppercase tracking-wider text-slate-900 text-sm"
    },
    {
      "id": "hover-scale",
      "name": "Interactive Bold",
      "classes": "inline-block font-bold text-slate-900 hover:text-indigo-600 transition-colors duration-200"
    }
  ],
  "em": [
    {
      "id": "classic-italic",
      "name": "Classic Italic",
      "classes": "italic text-slate-700"
    },
    {
      "id": "serif-editorial",
      "name": "Editorial Serif",
      "classes": "font-serif italic text-slate-800 text-lg"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Italic",
      "classes": "italic font-medium text-indigo-600"
    },
    {
      "id": "muted-whisper",
      "name": "Muted Whisper",
      "classes": "italic text-sm text-slate-500"
    },
    {
      "id": "underline-wavy",
      "name": "Wavy Underline",
      "classes": "italic text-slate-800 underline decoration-wavy decoration-indigo-400 underline-offset-4"
    },
    {
      "id": "soft-tint",
      "name": "Soft Rose Tint",
      "classes": "italic font-medium text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded"
    },
    {
      "id": "gradient-slant",
      "name": "Gradient Italic",
      "classes": "italic font-semibold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent"
    },
    {
      "id": "bold-italic",
      "name": "Bold Italic",
      "classes": "italic font-bold text-slate-900"
    },
    {
      "id": "amber-editorial",
      "name": "Warm Highlight",
      "classes": "italic text-amber-900 bg-amber-100/80 px-1.5 py-0.5 rounded"
    },
    {
      "id": "dark-badge",
      "name": "Dark Italic Chip",
      "classes": "italic text-slate-100 bg-slate-800 px-2 py-0.5 rounded-md text-sm"
    },
    {
      "id": "border-bottom",
      "name": "Dotted Underline",
      "classes": "italic text-slate-700 border-b border-dotted border-slate-400"
    },
    {
      "id": "teal-fresh",
      "name": "Teal Accent",
      "classes": "italic font-medium text-teal-700"
    }
  ],
  "blockquote": [
    {
      "id": "classic-left-bar",
      "name": "Classic Left Bar",
      "classes": "pl-5 py-2 border-l-4 border-indigo-600 text-slate-700 italic text-lg leading-relaxed"
    },
    {
      "id": "soft-card",
      "name": "Soft Quote Card",
      "classes": "p-6 bg-slate-50 border-l-4 border-blue-600 rounded-r-xl shadow-sm text-slate-700 italic text-base leading-relaxed"
    },
    {
      "id": "editorial-serif",
      "name": "Editorial Serif",
      "classes": "p-6 font-serif italic text-xl text-slate-800 border-y border-slate-200 text-center leading-relaxed"
    },
    {
      "id": "dark-spotlight",
      "name": "Dark Spotlight",
      "classes": "p-6 bg-slate-900 text-slate-100 border-l-4 border-cyan-400 rounded-r-xl shadow-xl italic text-lg leading-relaxed"
    },
    {
      "id": "gradient-glow",
      "name": "Indigo Gradient",
      "classes": "p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200/80 rounded-2xl shadow-sm text-indigo-950 italic text-lg leading-relaxed"
    },
    {
      "id": "elevated-testimonial",
      "name": "Testimonial Card",
      "classes": "p-7 bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/70 text-slate-700 text-lg leading-relaxed"
    },
    {
      "id": "glass-quote",
      "name": "Frosted Glass",
      "classes": "p-6 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-lg text-slate-800 italic text-base leading-relaxed"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "p-6 bg-amber-100 text-slate-950 font-medium border-2 border-slate-950 rounded-lg shadow-[5px_5px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "emerald-callout",
      "name": "Emerald Note",
      "classes": "p-5 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-xl text-emerald-900 text-base leading-relaxed"
    },
    {
      "id": "warm-paper",
      "name": "Warm Literary",
      "classes": "p-6 bg-stone-50 border-l-4 border-stone-400 rounded-r-lg font-serif italic text-stone-700 text-lg"
    },
    {
      "id": "minimal-indented",
      "name": "Minimal Indented",
      "classes": "pl-6 py-1 text-slate-600 italic text-base border-l-2 border-slate-300"
    },
    {
      "id": "vibrant-banner",
      "name": "Vibrant Banner",
      "classes": "p-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl shadow-lg shadow-indigo-500/25 italic text-lg font-medium"
    }
  ],
  "code": [
    {
      "id": "inline-slate",
      "name": "Inline Slate",
      "classes": "font-mono text-sm px-1.5 py-0.5 bg-slate-100 text-slate-800 border border-slate-200 rounded-md"
    },
    {
      "id": "inline-rose",
      "name": "Rose Syntax",
      "classes": "font-mono text-sm px-1.5 py-0.5 bg-rose-50 text-rose-600 border border-rose-200/70 rounded-md"
    },
    {
      "id": "dark-terminal",
      "name": "Dark Terminal",
      "classes": "font-mono text-sm px-2.5 py-1 bg-slate-900 text-emerald-400 rounded-md shadow-sm"
    },
    {
      "id": "indigo-token",
      "name": "Indigo Token",
      "classes": "font-mono text-sm px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md"
    },
    {
      "id": "cyan-neon",
      "name": "Cyber Cyan",
      "classes": "font-mono text-sm px-2.5 py-1 bg-slate-950 text-cyan-300 border border-cyan-500/40 rounded-md shadow-[0_0_10px_rgba(34,211,238,0.2)]"
    },
    {
      "id": "amber-warning",
      "name": "Amber Token",
      "classes": "font-mono text-sm px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-md"
    },
    {
      "id": "pill-code",
      "name": "Rounded Pill",
      "classes": "font-mono text-xs px-3 py-1 bg-slate-800 text-sky-300 rounded-full shadow-xs"
    },
    {
      "id": "minimal-mono",
      "name": "Minimal Mono",
      "classes": "font-mono text-sm text-slate-800"
    },
    {
      "id": "glass-code",
      "name": "Frosted Code",
      "classes": "font-mono text-sm px-2.5 py-1 bg-white/75 backdrop-blur-md text-indigo-700 border border-white/70 rounded-lg shadow-sm"
    },
    {
      "id": "purple-accent",
      "name": "Purple Syntax",
      "classes": "font-mono text-sm px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-md"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "font-mono text-sm font-bold px-2 py-0.5 bg-lime-200 text-slate-950 border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "hover-copy",
      "name": "Hover Interactive",
      "classes": "font-mono text-sm px-2 py-0.5 bg-slate-100 text-slate-800 border border-slate-200 rounded-md hover:bg-slate-900 hover:text-white transition-colors duration-200 cursor-pointer"
    }
  ],
  "pre": [
    {
      "id": "dark-ide",
      "name": "Dark IDE Block",
      "classes": "w-full p-5 bg-slate-900 text-slate-100 font-mono text-sm rounded-xl shadow-xl border border-slate-800 overflow-x-auto leading-relaxed"
    },
    {
      "id": "matrix-terminal",
      "name": "Emerald Terminal",
      "classes": "w-full p-5 bg-slate-950 text-emerald-400 font-mono text-sm rounded-xl shadow-2xl border border-emerald-500/20 overflow-x-auto leading-relaxed"
    },
    {
      "id": "light-docs",
      "name": "Light Docs Block",
      "classes": "w-full p-5 bg-slate-50 text-slate-800 font-mono text-sm rounded-xl border border-slate-200 shadow-inner overflow-x-auto leading-relaxed"
    },
    {
      "id": "indigo-midnight",
      "name": "Midnight Indigo",
      "classes": "w-full p-5 bg-indigo-950 text-indigo-100 font-mono text-sm rounded-2xl shadow-xl border border-indigo-800/60 overflow-x-auto leading-relaxed"
    },
    {
      "id": "left-accent-dark",
      "name": "Accent Bar Dark",
      "classes": "w-full p-5 bg-slate-900 text-sky-200 font-mono text-sm border-l-4 border-sky-400 rounded-r-xl shadow-lg overflow-x-auto leading-relaxed"
    },
    {
      "id": "clean-white-card",
      "name": "Clean White Card",
      "classes": "w-full p-5 bg-white text-slate-800 font-mono text-sm rounded-xl border border-slate-200 shadow-md overflow-x-auto leading-relaxed"
    },
    {
      "id": "cyber-glow",
      "name": "Cyber Glow",
      "classes": "w-full p-5 bg-slate-950 text-cyan-300 font-mono text-sm rounded-xl border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.2)] overflow-x-auto leading-relaxed"
    },
    {
      "id": "warm-amber",
      "name": "Warm Console",
      "classes": "w-full p-5 bg-stone-900 text-amber-300 font-mono text-sm rounded-xl shadow-xl border border-stone-700 overflow-x-auto leading-relaxed"
    },
    {
      "id": "glass-code-block",
      "name": "Frosted Glass",
      "classes": "w-full p-5 bg-white/75 backdrop-blur-md text-slate-800 font-mono text-sm rounded-2xl border border-white/70 shadow-lg overflow-x-auto leading-relaxed"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full p-5 bg-slate-100 text-slate-950 font-mono text-sm border-2 border-slate-950 rounded-lg shadow-[5px_5px_0px_0px_rgba(2,6,23,1)] overflow-x-auto leading-relaxed"
    },
    {
      "id": "compact-snippet",
      "name": "Compact Snippet",
      "classes": "w-full p-3.5 bg-slate-800 text-slate-200 font-mono text-xs rounded-lg shadow-md overflow-x-auto"
    },
    {
      "id": "rose-error-log",
      "name": "Error Log Block",
      "classes": "w-full p-5 bg-rose-950 text-rose-200 font-mono text-sm rounded-xl border border-rose-800 shadow-lg overflow-x-auto leading-relaxed"
    }
  ],
  "ul": [
    {
      "id": "disc-clean",
      "name": "Clean Bullets",
      "classes": "list-disc list-inside space-y-2 text-slate-700 p-4"
    },
    {
      "id": "card-divided",
      "name": "Divided Card List",
      "classes": "w-full bg-white border border-slate-200 rounded-xl shadow-sm divide-y divide-slate-200 overflow-hidden"
    },
    {
      "id": "spaced-pills",
      "name": "Horizontal Tags",
      "classes": "flex flex-wrap items-center gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200/80"
    },
    {
      "id": "dark-list",
      "name": "Dark Panel List",
      "classes": "w-full p-5 bg-slate-900 text-slate-200 rounded-xl shadow-lg border border-slate-800 space-y-2.5 list-disc list-inside"
    },
    {
      "id": "indigo-checklist",
      "name": "Soft Indigo List",
      "classes": "w-full p-5 bg-indigo-50/70 border border-indigo-100 rounded-2xl text-indigo-950 space-y-2.5 list-disc list-inside"
    },
    {
      "id": "grid-two-col",
      "name": "2-Column Grid List",
      "classes": "w-full p-5 bg-white border border-slate-200 rounded-xl shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-3"
    },
    {
      "id": "glass-list",
      "name": "Frosted Glass List",
      "classes": "w-full p-5 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-md space-y-2"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full p-5 bg-white border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] space-y-2 list-disc list-inside"
    },
    {
      "id": "sidebar-menu",
      "name": "Sidebar Menu List",
      "classes": "w-full p-2.5 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col gap-1"
    },
    {
      "id": "minimal-clean",
      "name": "Minimal Unstyled",
      "classes": "w-full space-y-2 text-slate-700"
    },
    {
      "id": "accent-left",
      "name": "Left Accent List",
      "classes": "w-full pl-5 py-3 border-l-4 border-blue-500 bg-slate-50 rounded-r-xl space-y-2 list-disc list-inside text-slate-700"
    },
    {
      "id": "elevated-floating",
      "name": "Elevated Card List",
      "classes": "w-full p-5 bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 divide-y divide-slate-100"
    }
  ],
  "ol": [
    {
      "id": "decimal-clean",
      "name": "Clean Numbered",
      "classes": "list-decimal list-inside space-y-2.5 text-slate-700 p-4"
    },
    {
      "id": "step-card",
      "name": "Steps Card",
      "classes": "w-full p-6 bg-white border border-slate-200 rounded-2xl shadow-sm list-decimal list-inside space-y-3 text-slate-800"
    },
    {
      "id": "divided-steps",
      "name": "Divided Steps",
      "classes": "w-full bg-white border border-slate-200 rounded-xl shadow-sm divide-y divide-slate-200 list-decimal list-inside overflow-hidden"
    },
    {
      "id": "dark-numbered",
      "name": "Dark Steps",
      "classes": "w-full p-6 bg-slate-900 text-slate-200 rounded-2xl shadow-xl border border-slate-800 list-decimal list-inside space-y-3"
    },
    {
      "id": "indigo-guide",
      "name": "Indigo Guide",
      "classes": "w-full p-6 bg-indigo-50/70 border border-indigo-200/80 rounded-2xl text-indigo-950 list-decimal list-inside space-y-2.5"
    },
    {
      "id": "horizontal-stepper",
      "name": "Horizontal Stepper",
      "classes": "w-full p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-4 list-decimal list-inside"
    },
    {
      "id": "glass-steps",
      "name": "Frosted Glass",
      "classes": "w-full p-6 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-lg list-decimal list-inside space-y-2.5"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full p-5 bg-amber-50 border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] list-decimal list-inside space-y-2 font-medium"
    },
    {
      "id": "warm-recipe",
      "name": "Editorial Guide",
      "classes": "w-full p-6 bg-stone-50 border border-stone-200 rounded-xl font-serif text-stone-800 list-decimal list-inside space-y-3"
    },
    {
      "id": "left-timeline",
      "name": "Timeline Accent",
      "classes": "w-full pl-6 py-3 border-l-4 border-indigo-500 bg-white rounded-r-xl shadow-sm list-decimal list-inside space-y-3"
    },
    {
      "id": "compact-dense",
      "name": "Compact Dense",
      "classes": "w-full p-3 bg-slate-50 rounded-lg text-sm text-slate-700 list-decimal list-inside space-y-1.5"
    },
    {
      "id": "emerald-checklist",
      "name": "Emerald Steps",
      "classes": "w-full p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl text-emerald-950 list-decimal list-inside space-y-2.5"
    }
  ],
  "li": [
    {
      "id": "clean-row",
      "name": "Clean Row",
      "classes": "px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors duration-150"
    },
    {
      "id": "interactive-menu",
      "name": "Interactive Menu Item",
      "classes": "px-3.5 py-2.5 text-sm font-medium text-slate-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "card-item",
      "name": "Elevated Item",
      "classes": "px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-sm text-slate-800"
    },
    {
      "id": "pill-chip",
      "name": "Soft Pill Item",
      "classes": "inline-block px-3.5 py-1.5 bg-slate-100 text-slate-800 text-sm font-medium rounded-full hover:bg-slate-200 transition-colors duration-150"
    },
    {
      "id": "dark-menu-item",
      "name": "Dark Menu Item",
      "classes": "px-3.5 py-2.5 text-sm font-medium text-slate-200 bg-slate-900 rounded-lg hover:bg-slate-800 hover:text-white transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "active-selected",
      "name": "Active Highlighted",
      "classes": "px-3.5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-sm shadow-blue-500/30"
    },
    {
      "id": "left-border-hover",
      "name": "Left Accent Hover",
      "classes": "px-4 py-2.5 text-sm text-slate-700 border-l-2 border-transparent hover:border-indigo-600 hover:bg-indigo-50/50 transition-all duration-200"
    },
    {
      "id": "emerald-success",
      "name": "Emerald Item",
      "classes": "px-4 py-2.5 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg"
    },
    {
      "id": "glass-item",
      "name": "Frosted Glass",
      "classes": "px-4 py-2.5 text-sm text-slate-800 bg-white/70 backdrop-blur-md border border-white/70 rounded-xl shadow-sm hover:bg-white transition-all duration-200"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "px-4 py-2.5 text-sm font-bold text-slate-950 bg-white border-2 border-slate-950 rounded-md shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] hover:bg-amber-200 transition-colors duration-150"
    },
    {
      "id": "bordered-bottom",
      "name": "Divider Row",
      "classes": "px-3 py-2.5 text-sm text-slate-700 border-b border-slate-200 hover:text-slate-950 transition-colors duration-150"
    },
    {
      "id": "compact-dense",
      "name": "Compact Dense",
      "classes": "px-2.5 py-1.5 text-xs font-medium text-slate-600 rounded hover:bg-slate-100 transition-colors duration-150"
    }
  ],
  "a": [
    {
      "id": "classic-blue",
      "name": "Classic Blue",
      "classes": "inline-block text-blue-600 font-medium hover:text-blue-800 hover:underline underline-offset-4 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "nav-subtle",
      "name": "Subtle Nav Link",
      "classes": "inline-block px-3 py-1.5 text-sm font-medium text-slate-600 rounded-lg hover:text-slate-950 hover:bg-slate-100 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "button-cta",
      "name": "CTA Button Link",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-md shadow-indigo-500/25 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "pill-outline",
      "name": "Outline Pill",
      "classes": "inline-flex items-center px-4 py-1.5 text-sm font-semibold text-indigo-600 border border-indigo-600 rounded-full hover:bg-indigo-600 hover:text-white transition-all duration-200 cursor-pointer"
    },
    {
      "id": "gradient-text",
      "name": "Gradient Link",
      "classes": "inline-block font-semibold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200 cursor-pointer"
    },
    {
      "id": "underline-bold",
      "name": "Thick Underline",
      "classes": "inline-block font-semibold text-slate-900 underline decoration-blue-500 decoration-2 underline-offset-4 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "dark-pill",
      "name": "Dark Pill Link",
      "classes": "inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-full shadow-md hover:bg-slate-800 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "soft-badge",
      "name": "Soft Badge Link",
      "classes": "inline-flex items-center px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "emerald-accent",
      "name": "Emerald Accent",
      "classes": "inline-block text-emerald-600 font-semibold hover:text-emerald-800 hover:underline underline-offset-4 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "glass-link",
      "name": "Glass Pill Link",
      "classes": "inline-flex items-center px-4 py-1.5 text-sm font-semibold text-slate-800 bg-white/70 backdrop-blur-md border border-white/70 rounded-full shadow-sm hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "inline-block px-3.5 py-1.5 text-sm font-bold text-slate-950 bg-amber-300 border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(2,6,23,1)] transition-all duration-150 cursor-pointer"
    },
    {
      "id": "muted-footer",
      "name": "Muted Footer Link",
      "classes": "inline-block text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200 cursor-pointer"
    }
  ],
  "aside": [
    {
      "id": "clean-sidebar",
      "name": "Clean Sidebar",
      "classes": "w-full max-w-xs min-h-[200px] p-6 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm space-y-4"
    },
    {
      "id": "white-card",
      "name": "Elevated White Card",
      "classes": "w-full max-w-xs min-h-[200px] p-6 bg-white border border-slate-200 rounded-2xl shadow-lg space-y-4"
    },
    {
      "id": "dark-rail",
      "name": "Dark Sidebar",
      "classes": "w-full max-w-xs min-h-[200px] p-6 bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl shadow-xl space-y-4"
    },
    {
      "id": "info-callout",
      "name": "Info Callout Box",
      "classes": "w-full min-h-[120px] p-5 bg-blue-50 border-l-4 border-blue-600 rounded-r-xl text-blue-950 shadow-sm space-y-2"
    },
    {
      "id": "glass-sidebar",
      "name": "Frosted Glass",
      "classes": "w-full max-w-xs min-h-[200px] p-6 bg-white/75 backdrop-blur-xl border border-white/70 rounded-2xl shadow-lg space-y-4"
    },
    {
      "id": "indigo-promo",
      "name": "Indigo Promo Box",
      "classes": "w-full max-w-xs min-h-[180px] p-6 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl shadow-xl shadow-indigo-500/25 space-y-3"
    },
    {
      "id": "amber-tip",
      "name": "Pro Tip Box",
      "classes": "w-full min-h-[120px] p-5 bg-amber-50 border border-amber-200 rounded-xl text-amber-950 shadow-xs space-y-2"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full max-w-xs min-h-[180px] p-6 bg-white border-2 border-slate-950 rounded-lg shadow-[5px_5px_0px_0px_rgba(2,6,23,1)] space-y-3"
    },
    {
      "id": "minimal-border-left",
      "name": "Minimal Side Note",
      "classes": "w-full max-w-xs min-h-[160px] pl-5 py-2 border-l-2 border-slate-200 text-slate-600 space-y-3"
    },
    {
      "id": "emerald-widget",
      "name": "Emerald Widget",
      "classes": "w-full max-w-xs min-h-[160px] p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-950 shadow-sm space-y-3"
    },
    {
      "id": "sticky-toc",
      "name": "Table of Contents",
      "classes": "w-full max-w-xs min-h-[180px] p-5 bg-white border border-slate-200/80 rounded-xl shadow-sm text-sm text-slate-600 space-y-2"
    },
    {
      "id": "midnight-widget",
      "name": "Midnight Glow",
      "classes": "w-full max-w-xs min-h-[180px] p-6 bg-slate-950 text-slate-100 border border-indigo-500/30 rounded-2xl shadow-[0_0_24px_rgba(99,102,241,0.15)] space-y-3"
    }
  ],
  "figure": [
    {
      "id": "gallery-card",
      "name": "Gallery Card",
      "classes": "w-full max-w-md p-4 bg-white border border-slate-200 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 space-y-3"
    },
    {
      "id": "polaroid-showcase",
      "name": "Polaroid Showcase",
      "classes": "w-full max-w-sm p-4 pb-8 bg-white border border-slate-200 rounded-sm shadow-xl space-y-3"
    },
    {
      "id": "dark-gallery",
      "name": "Dark Exhibition",
      "classes": "w-full max-w-md p-4 bg-slate-900 text-slate-200 border border-slate-800 rounded-2xl shadow-2xl space-y-3"
    },
    {
      "id": "soft-slate",
      "name": "Soft Slate Frame",
      "classes": "w-full max-w-md p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5"
    },
    {
      "id": "glass-frame",
      "name": "Frosted Glass",
      "classes": "w-full max-w-md p-4 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-lg space-y-3"
    },
    {
      "id": "minimal-centered",
      "name": "Minimal Centered",
      "classes": "w-full max-w-lg mx-auto flex flex-col items-center text-center gap-3 p-2"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full max-w-md p-4 bg-amber-50 border-2 border-slate-950 rounded-lg shadow-[5px_5px_0px_0px_rgba(2,6,23,1)] space-y-3"
    },
    {
      "id": "editorial-bordered",
      "name": "Editorial Bordered",
      "classes": "w-full max-w-lg p-5 bg-white border-y-2 border-slate-200 space-y-3"
    },
    {
      "id": "hover-lift",
      "name": "Hover Lift Card",
      "classes": "w-full max-w-md p-4 bg-white border border-slate-200 rounded-2xl shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-3"
    },
    {
      "id": "indigo-framed",
      "name": "Indigo Framed",
      "classes": "w-full max-w-md p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl shadow-sm space-y-3"
    },
    {
      "id": "full-bleed-rounded",
      "name": "Full Rounded Box",
      "classes": "w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200 shadow-lg"
    },
    {
      "id": "warm-canvas",
      "name": "Warm Canvas",
      "classes": "w-full max-w-md p-5 bg-stone-100 border border-stone-200 rounded-xl shadow-sm space-y-3"
    }
  ],
  "figcaption": [
    {
      "id": "subtle-centered",
      "name": "Subtle Centered",
      "classes": "text-xs text-slate-500 text-center mt-2 leading-normal"
    },
    {
      "id": "italic-editorial",
      "name": "Editorial Italic",
      "classes": "font-serif italic text-sm text-slate-600 mt-2"
    },
    {
      "id": "left-accent",
      "name": "Left Accent",
      "classes": "text-xs font-medium text-slate-600 pl-3 border-l-2 border-indigo-500 mt-2"
    },
    {
      "id": "dark-overlay-bar",
      "name": "Dark Caption Bar",
      "classes": "text-xs font-medium text-slate-100 bg-slate-900/90 px-3 py-2 rounded-lg"
    },
    {
      "id": "pill-caption",
      "name": "Soft Pill",
      "classes": "inline-block text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-full"
    },
    {
      "id": "uppercase-museum",
      "name": "Museum Plate",
      "classes": "text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-2"
    },
    {
      "id": "mono-credit",
      "name": "Mono Photo Credit",
      "classes": "font-mono text-xs text-slate-500 mt-2"
    },
    {
      "id": "glass-bar",
      "name": "Frosted Caption",
      "classes": "text-xs font-medium text-slate-800 bg-white/75 backdrop-blur-md border border-white/70 px-3 py-1.5 rounded-lg shadow-xs"
    },
    {
      "id": "indigo-tint",
      "name": "Indigo Tinted",
      "classes": "text-xs font-semibold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-md"
    },
    {
      "id": "right-aligned",
      "name": "Right Aligned",
      "classes": "w-full text-right text-xs text-slate-500 italic mt-2"
    },
    {
      "id": "bold-title",
      "name": "Bold Caption",
      "classes": "text-sm font-semibold text-slate-800 mt-2"
    },
    {
      "id": "bordered-top",
      "name": "Top Divider",
      "classes": "text-xs text-slate-600 pt-2 mt-2 border-t border-slate-200"
    }
  ],
  "address": [
    {
      "id": "clean-contact",
      "name": "Clean Contact",
      "classes": "not-italic text-sm text-slate-600 leading-relaxed"
    },
    {
      "id": "contact-card",
      "name": "Contact Card",
      "classes": "not-italic p-5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm text-slate-700 leading-relaxed"
    },
    {
      "id": "left-accent",
      "name": "Left Accent",
      "classes": "not-italic pl-4 py-2 border-l-4 border-blue-600 bg-slate-50 rounded-r-lg text-sm text-slate-700 leading-relaxed"
    },
    {
      "id": "dark-card",
      "name": "Dark Contact Card",
      "classes": "not-italic p-5 bg-slate-900 text-slate-200 border border-slate-800 rounded-xl shadow-lg text-sm leading-relaxed"
    },
    {
      "id": "classic-italic",
      "name": "Classic Italic",
      "classes": "italic font-serif text-base text-slate-700 leading-relaxed"
    },
    {
      "id": "glass-card",
      "name": "Frosted Glass",
      "classes": "not-italic p-5 bg-white/75 backdrop-blur-md border border-white/70 rounded-xl shadow-md text-sm text-slate-800 leading-relaxed"
    },
    {
      "id": "indigo-soft",
      "name": "Soft Indigo Box",
      "classes": "not-italic p-4 bg-indigo-50 border border-indigo-200/70 rounded-xl text-sm text-indigo-950 leading-relaxed"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "not-italic p-4 bg-amber-50 border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] text-sm font-medium text-slate-950"
    },
    {
      "id": "mono-location",
      "name": "Mono Coordinates",
      "classes": "not-italic font-mono text-xs text-slate-700 bg-slate-100 px-3.5 py-2.5 rounded-lg border border-slate-200"
    },
    {
      "id": "footer-muted",
      "name": "Footer Muted",
      "classes": "not-italic text-xs text-slate-500 leading-relaxed"
    },
    {
      "id": "centered-block",
      "name": "Centered Block",
      "classes": "not-italic w-full text-center text-sm text-slate-700 p-4 bg-slate-50 rounded-xl border border-slate-200/70"
    },
    {
      "id": "emerald-verified",
      "name": "Verified Location",
      "classes": "not-italic p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-900 leading-relaxed"
    }
  ],
  "video": [
    {
      "id": "modern-player",
      "name": "Modern Player",
      "classes": "w-full max-w-2xl aspect-video bg-slate-950 rounded-2xl shadow-xl border border-slate-800 overflow-hidden"
    },
    {
      "id": "cinematic-glow",
      "name": "Cinematic Glow",
      "classes": "w-full max-w-2xl aspect-video bg-black rounded-2xl shadow-2xl shadow-indigo-500/20 ring-1 ring-white/15 overflow-hidden"
    },
    {
      "id": "clean-framed",
      "name": "Clean Framed",
      "classes": "w-full max-w-xl aspect-video bg-slate-900 p-1.5 rounded-2xl border border-slate-200 shadow-lg"
    },
    {
      "id": "glass-shell",
      "name": "Frosted Shell",
      "classes": "w-full max-w-xl aspect-video bg-slate-900 p-2 rounded-3xl bg-white/60 backdrop-blur-md border border-white/70 shadow-xl"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full max-w-xl aspect-video bg-slate-950 border-2 border-slate-950 rounded-lg shadow-[6px_6px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "compact-preview",
      "name": "Compact Preview",
      "classes": "w-80 aspect-video bg-slate-900 rounded-xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
    },
    {
      "id": "full-bleed-hero",
      "name": "Full Width Hero",
      "classes": "w-full aspect-video bg-slate-950 rounded-xl shadow-lg object-cover"
    },
    {
      "id": "square-social",
      "name": "Square Social",
      "classes": "w-80 aspect-square bg-slate-900 rounded-2xl shadow-lg object-cover border border-slate-200"
    },
    {
      "id": "vertical-reel",
      "name": "Vertical Reel",
      "classes": "w-64 aspect-[9/16] bg-slate-950 rounded-3xl shadow-2xl border-4 border-slate-900 object-cover"
    },
    {
      "id": "minimal-sharp",
      "name": "Minimal Sharp",
      "classes": "w-full max-w-xl aspect-video bg-black rounded-none shadow-md"
    },
    {
      "id": "neon-border",
      "name": "Neon Edge",
      "classes": "w-full max-w-xl aspect-video bg-slate-950 rounded-2xl border border-cyan-400/50 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
    },
    {
      "id": "soft-elevated",
      "name": "Soft Elevated",
      "classes": "w-full max-w-xl aspect-video bg-slate-900 rounded-3xl shadow-2xl shadow-slate-400/30"
    }
  ],
  "audio": [
    {
      "id": "clean-pill",
      "name": "Clean Pill Player",
      "classes": "w-full max-w-md rounded-full shadow-md border border-slate-200 bg-white p-1"
    },
    {
      "id": "dark-studio",
      "name": "Dark Studio",
      "classes": "w-full max-w-md rounded-xl bg-slate-900 p-2 shadow-xl border border-slate-800"
    },
    {
      "id": "soft-card",
      "name": "Soft Card",
      "classes": "w-full max-w-md rounded-xl bg-slate-50 p-2 border border-slate-200 shadow-sm"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Accent",
      "classes": "w-full max-w-md rounded-2xl bg-indigo-50 p-2 border border-indigo-200 shadow-sm"
    },
    {
      "id": "glass-player",
      "name": "Frosted Glass",
      "classes": "w-full max-w-md rounded-2xl bg-white/75 backdrop-blur-md p-2 border border-white/70 shadow-lg"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full max-w-md rounded-lg bg-amber-100 p-1.5 border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "gradient-wrap",
      "name": "Gradient Wrap",
      "classes": "w-full max-w-md rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 p-1.5 shadow-lg shadow-indigo-500/25"
    },
    {
      "id": "compact-mini",
      "name": "Compact Mini",
      "classes": "w-64 rounded-lg bg-white border border-slate-200 shadow-xs p-1"
    },
    {
      "id": "full-width-bar",
      "name": "Full Width Bar",
      "classes": "w-full rounded-xl bg-white border border-slate-200 shadow-md p-2"
    },
    {
      "id": "emerald-podcast",
      "name": "Emerald Podcast",
      "classes": "w-full max-w-md rounded-2xl bg-emerald-50 border border-emerald-200 p-2 shadow-sm"
    },
    {
      "id": "neon-glow",
      "name": "Neon Glow",
      "classes": "w-full max-w-md rounded-xl bg-slate-950 border border-cyan-500/40 p-2 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
    },
    {
      "id": "minimal-bare",
      "name": "Minimal Clean",
      "classes": "w-full max-w-sm rounded-lg"
    }
  ],
  "iframe": [
    {
      "id": "clean-embed",
      "name": "Clean Embed",
      "classes": "w-full h-80 bg-white border border-slate-200 rounded-xl shadow-md"
    },
    {
      "id": "browser-frame",
      "name": "Browser Frame",
      "classes": "w-full h-96 bg-white border-2 border-slate-300 rounded-2xl shadow-xl"
    },
    {
      "id": "dark-embed",
      "name": "Dark Embed",
      "classes": "w-full h-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl"
    },
    {
      "id": "map-card",
      "name": "Map Widget",
      "classes": "w-full h-72 bg-slate-100 border border-slate-200 rounded-2xl shadow-lg"
    },
    {
      "id": "aspect-video",
      "name": "16:9 Responsive",
      "classes": "w-full aspect-video bg-slate-900 rounded-2xl shadow-xl border border-slate-200"
    },
    {
      "id": "glass-frame",
      "name": "Frosted Frame",
      "classes": "w-full h-80 bg-white/75 backdrop-blur-md p-2 border border-white/70 rounded-3xl shadow-xl"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full h-80 bg-white border-2 border-slate-950 rounded-lg shadow-[6px_6px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "compact-widget",
      "name": "Compact Widget",
      "classes": "w-96 h-60 bg-white border border-slate-200 rounded-xl shadow-sm"
    },
    {
      "id": "elevated-floating",
      "name": "Elevated Floating",
      "classes": "w-full h-96 bg-white rounded-3xl shadow-2xl shadow-slate-300/60 border border-slate-100"
    },
    {
      "id": "minimal-borderless",
      "name": "Minimal Borderless",
      "classes": "w-full h-80 border-0 rounded-lg bg-slate-50"
    },
    {
      "id": "neon-frame",
      "name": "Neon Frame",
      "classes": "w-full h-80 bg-slate-950 border border-indigo-500/50 rounded-2xl shadow-[0_0_24px_rgba(99,102,241,0.25)]"
    },
    {
      "id": "tall-document",
      "name": "Tall Document View",
      "classes": "w-full h-[500px] bg-white border border-slate-200 rounded-xl shadow-lg"
    }
  ],
  "hr": [
    {
      "id": "subtle-clean",
      "name": "Subtle Clean",
      "classes": "w-full my-6 border-0 h-px bg-slate-200"
    },
    {
      "id": "gradient-fade",
      "name": "Gradient Fade",
      "classes": "w-full my-6 border-0 h-px bg-gradient-to-r from-transparent via-slate-400 to-transparent"
    },
    {
      "id": "indigo-glow",
      "name": "Indigo Glow",
      "classes": "w-full my-6 border-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
    },
    {
      "id": "rainbow-vibrant",
      "name": "Vibrant Gradient",
      "classes": "w-full my-6 border-0 h-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
    },
    {
      "id": "dashed-light",
      "name": "Dashed Light",
      "classes": "w-full my-6 border-0 border-t-2 border-dashed border-slate-300"
    },
    {
      "id": "dotted-soft",
      "name": "Dotted Soft",
      "classes": "w-full my-6 border-0 border-t-2 border-dotted border-slate-400"
    },
    {
      "id": "bold-dark",
      "name": "Bold Dark",
      "classes": "w-full my-6 border-0 h-1 bg-slate-900 rounded-full"
    },
    {
      "id": "short-centered",
      "name": "Short Accent Bar",
      "classes": "w-24 mx-auto my-6 border-0 h-1.5 rounded-full bg-blue-600"
    },
    {
      "id": "double-editorial",
      "name": "Editorial Double",
      "classes": "w-full my-6 border-0 border-t-4 border-double border-slate-300"
    },
    {
      "id": "emerald-fade",
      "name": "Emerald Fade",
      "classes": "w-full my-6 border-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
    },
    {
      "id": "shadow-divider",
      "name": "Elevated Divider",
      "classes": "w-full my-6 border-0 h-px bg-slate-200 shadow-sm"
    },
    {
      "id": "compact-tight",
      "name": "Compact Hairline",
      "classes": "w-full my-2 border-0 h-px bg-slate-200/80"
    }
  ],
  "br": [
    {
      "id": "standard-break",
      "name": "Standard Break",
      "classes": "block"
    },
    {
      "id": "spacing-xs",
      "name": "Extra Small Gap",
      "classes": "block my-1"
    },
    {
      "id": "spacing-sm",
      "name": "Small Gap",
      "classes": "block my-2"
    },
    {
      "id": "spacing-md",
      "name": "Medium Gap",
      "classes": "block my-4"
    },
    {
      "id": "spacing-lg",
      "name": "Large Gap",
      "classes": "block my-6"
    },
    {
      "id": "spacing-xl",
      "name": "Extra Large Gap",
      "classes": "block my-8"
    },
    {
      "id": "mobile-only",
      "name": "Mobile Only Break",
      "classes": "block sm:hidden"
    },
    {
      "id": "tablet-up",
      "name": "Tablet & Up Break",
      "classes": "hidden sm:block"
    },
    {
      "id": "desktop-up",
      "name": "Desktop Only Break",
      "classes": "hidden lg:block"
    },
    {
      "id": "compact-inline",
      "name": "Inline Default",
      "classes": "inline"
    },
    {
      "id": "clear-both",
      "name": "Clear Float Break",
      "classes": "block clear-both my-2"
    },
    {
      "id": "print-hidden",
      "name": "Screen Only Break",
      "classes": "block print:hidden"
    }
  ],
  "small": [
    {
      "id": "muted-helper",
      "name": "Muted Helper",
      "classes": "text-xs text-slate-500 leading-normal"
    },
    {
      "id": "subtle-italic",
      "name": "Subtle Italic",
      "classes": "text-xs italic text-slate-500"
    },
    {
      "id": "uppercase-meta",
      "name": "Uppercase Meta",
      "classes": "text-[11px] font-semibold uppercase tracking-wider text-slate-500"
    },
    {
      "id": "blue-info",
      "name": "Info Hint",
      "classes": "text-xs font-medium text-blue-600"
    },
    {
      "id": "emerald-valid",
      "name": "Success Hint",
      "classes": "text-xs font-medium text-emerald-600"
    },
    {
      "id": "rose-error",
      "name": "Error Hint",
      "classes": "text-xs font-medium text-rose-600"
    },
    {
      "id": "amber-caution",
      "name": "Caution Hint",
      "classes": "text-xs font-medium text-amber-700"
    },
    {
      "id": "soft-pill",
      "name": "Soft Pill Note",
      "classes": "inline-block text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full"
    },
    {
      "id": "mono-footnote",
      "name": "Mono Footnote",
      "classes": "font-mono text-xs text-slate-500"
    },
    {
      "id": "dark-caption",
      "name": "Dark Chip",
      "classes": "inline-block text-xs font-medium text-slate-200 bg-slate-800 px-2 py-0.5 rounded"
    },
    {
      "id": "bordered-note",
      "name": "Bordered Micro",
      "classes": "inline-block text-xs text-slate-600 border border-slate-200 px-2 py-0.5 rounded"
    },
    {
      "id": "bold-legal",
      "name": "Bold Fine Print",
      "classes": "text-xs font-semibold text-slate-700"
    }
  ],
  "mark": [
    {
      "id": "classic-yellow",
      "name": "Classic Yellow",
      "classes": "bg-yellow-200 text-slate-900 px-1.5 py-0.5 rounded font-medium"
    },
    {
      "id": "amber-warm",
      "name": "Warm Amber",
      "classes": "bg-amber-200/80 text-amber-950 px-1.5 py-0.5 rounded-md font-medium"
    },
    {
      "id": "indigo-soft",
      "name": "Soft Indigo",
      "classes": "bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md font-semibold"
    },
    {
      "id": "emerald-mint",
      "name": "Mint Highlight",
      "classes": "bg-emerald-200/80 text-emerald-950 px-1.5 py-0.5 rounded-md font-medium"
    },
    {
      "id": "rose-pink",
      "name": "Rose Marker",
      "classes": "bg-rose-200/80 text-rose-950 px-1.5 py-0.5 rounded-md font-medium"
    },
    {
      "id": "cyan-electric",
      "name": "Electric Cyan",
      "classes": "bg-cyan-200 text-cyan-950 px-1.5 py-0.5 rounded-md font-semibold"
    },
    {
      "id": "gradient-vibrant",
      "name": "Gradient Marker",
      "classes": "bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-2 py-0.5 rounded-md font-semibold shadow-xs"
    },
    {
      "id": "dark-inverted",
      "name": "Dark Inverted",
      "classes": "bg-slate-900 text-amber-300 px-2 py-0.5 rounded font-semibold"
    },
    {
      "id": "pill-highlight",
      "name": "Pill Highlight",
      "classes": "bg-lime-200 text-lime-950 px-2.5 py-0.5 rounded-full font-semibold"
    },
    {
      "id": "underline-marker",
      "name": "Marker Underline",
      "classes": "bg-transparent text-slate-900 font-semibold border-b-4 border-yellow-300 px-0.5"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "bg-yellow-300 text-slate-950 font-bold px-2 py-0.5 border border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "soft-blue",
      "name": "Sky Blue",
      "classes": "bg-sky-100 text-sky-900 px-1.5 py-0.5 rounded font-medium"
    }
  ],
  "link": [
    {
      "id": "classic-blue",
      "name": "Classic Blue",
      "classes": "inline-block text-blue-600 font-medium hover:text-blue-800 hover:underline underline-offset-4 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "nav-subtle",
      "name": "Subtle Nav Link",
      "classes": "inline-block px-3 py-1.5 text-sm font-medium text-slate-600 rounded-lg hover:text-slate-950 hover:bg-slate-100 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "button-cta",
      "name": "CTA Button Link",
      "classes": "inline-flex items-center justify-center px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-md shadow-indigo-500/25 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "pill-outline",
      "name": "Outline Pill",
      "classes": "inline-flex items-center px-4 py-1.5 text-sm font-semibold text-indigo-600 border border-indigo-600 rounded-full hover:bg-indigo-600 hover:text-white transition-all duration-200 cursor-pointer"
    },
    {
      "id": "gradient-text",
      "name": "Gradient Link",
      "classes": "inline-block font-semibold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200 cursor-pointer"
    },
    {
      "id": "underline-bold",
      "name": "Thick Underline",
      "classes": "inline-block font-semibold text-slate-900 underline decoration-blue-500 decoration-2 underline-offset-4 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "dark-pill",
      "name": "Dark Pill Link",
      "classes": "inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-full shadow-md hover:bg-slate-800 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "soft-badge",
      "name": "Soft Badge Link",
      "classes": "inline-flex items-center px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "emerald-accent",
      "name": "Emerald Accent",
      "classes": "inline-block text-emerald-600 font-semibold hover:text-emerald-800 hover:underline underline-offset-4 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "glass-link",
      "name": "Glass Pill Link",
      "classes": "inline-flex items-center px-4 py-1.5 text-sm font-semibold text-slate-800 bg-white/70 backdrop-blur-md border border-white/70 rounded-full shadow-sm hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "inline-block px-3.5 py-1.5 text-sm font-bold text-slate-950 bg-amber-300 border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(2,6,23,1)] transition-all duration-150 cursor-pointer"
    },
    {
      "id": "muted-footer",
      "name": "Muted Footer Link",
      "classes": "inline-block text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200 cursor-pointer"
    }
  ],
  "select": [
    {
      "id": "modern-clean",
      "name": "Modern Clean",
      "classes": "w-56 px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/35 focus:border-blue-500 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "filled-soft",
      "name": "Soft Filled",
      "classes": "w-56 px-3.5 py-2.5 text-sm text-slate-800 bg-slate-100 border border-transparent rounded-lg hover:bg-slate-200/70 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "pill-rounded",
      "name": "Pill Dropdown",
      "classes": "w-56 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "dark-slate",
      "name": "Dark Mode",
      "classes": "w-56 px-3.5 py-2.5 text-sm text-white bg-slate-900 border border-slate-700 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-400 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "underline-minimal",
      "name": "Minimal Underline",
      "classes": "w-56 px-1 py-2 text-sm text-slate-800 bg-transparent border-0 border-b-2 border-slate-300 rounded-none focus:outline-none focus:border-blue-600 transition-colors duration-200 cursor-pointer"
    },
    {
      "id": "elevated-shadow",
      "name": "Elevated Shadow",
      "classes": "w-56 px-4 py-2.5 text-sm text-slate-800 bg-white border border-slate-100 rounded-xl shadow-md focus:outline-none focus:shadow-lg focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 cursor-pointer"
    },
    {
      "id": "glass-select",
      "name": "Frosted Glass",
      "classes": "w-56 px-3.5 py-2.5 text-sm text-slate-900 bg-white/70 backdrop-blur-md border border-white/70 rounded-xl shadow-md focus:outline-none focus:bg-white transition-all duration-200 cursor-pointer"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-56 px-3.5 py-2.5 text-sm font-bold text-slate-950 bg-white border-2 border-slate-950 rounded-md shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] focus:outline-none focus:bg-amber-50 cursor-pointer"
    },
    {
      "id": "indigo-tinted",
      "name": "Indigo Tinted",
      "classes": "w-56 px-3.5 py-2.5 text-sm font-medium text-indigo-900 bg-indigo-50 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer"
    },
    {
      "id": "compact-dense",
      "name": "Compact Dense",
      "classes": "w-44 px-2.5 py-1.5 text-xs text-slate-800 bg-white border border-slate-300 rounded-md shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-400/40 cursor-pointer"
    },
    {
      "id": "success-state",
      "name": "Success State",
      "classes": "w-56 px-3.5 py-2.5 text-sm text-emerald-900 bg-emerald-50 border border-emerald-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
    },
    {
      "id": "error-state",
      "name": "Error State",
      "classes": "w-56 px-3.5 py-2.5 text-sm text-rose-900 bg-rose-50 border border-rose-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/30 cursor-pointer"
    }
  ],
  "option": [
    {
      "id": "clean-default",
      "name": "Clean Default",
      "classes": "text-sm text-slate-800 bg-white py-2 px-3"
    },
    {
      "id": "bold-primary",
      "name": "Bold Primary",
      "classes": "text-sm font-semibold text-slate-900 bg-white py-2 px-3"
    },
    {
      "id": "dark-option",
      "name": "Dark Option",
      "classes": "text-sm text-slate-100 bg-slate-900 py-2 px-3"
    },
    {
      "id": "muted-placeholder",
      "name": "Muted Placeholder",
      "classes": "text-sm text-slate-400 bg-white py-2 px-3"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Accent",
      "classes": "text-sm font-medium text-indigo-700 bg-indigo-50 py-2 px-3"
    },
    {
      "id": "emerald-positive",
      "name": "Emerald Option",
      "classes": "text-sm font-medium text-emerald-800 bg-emerald-50 py-2 px-3"
    },
    {
      "id": "rose-danger",
      "name": "Rose Option",
      "classes": "text-sm font-medium text-rose-700 bg-rose-50 py-2 px-3"
    },
    {
      "id": "amber-warning",
      "name": "Amber Option",
      "classes": "text-sm font-medium text-amber-800 bg-amber-50 py-2 px-3"
    },
    {
      "id": "mono-code",
      "name": "Monospace",
      "classes": "font-mono text-xs text-slate-800 bg-slate-50 py-2 px-3"
    },
    {
      "id": "uppercase-group",
      "name": "Uppercase",
      "classes": "text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 py-2 px-3"
    },
    {
      "id": "compact-small",
      "name": "Compact Small",
      "classes": "text-xs text-slate-700 bg-white py-1 px-2"
    },
    {
      "id": "slate-soft",
      "name": "Soft Slate",
      "classes": "text-sm text-slate-700 bg-slate-50 py-2 px-3"
    }
  ],
  "fieldset": [
    {
      "id": "clean-bordered",
      "name": "Clean Bordered",
      "classes": "w-full p-6 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4"
    },
    {
      "id": "soft-slate",
      "name": "Soft Slate Group",
      "classes": "w-full p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
    },
    {
      "id": "elevated-card",
      "name": "Elevated Card",
      "classes": "w-full p-6 bg-white border border-slate-100 rounded-2xl shadow-lg space-y-4"
    },
    {
      "id": "dashed-group",
      "name": "Dashed Section",
      "classes": "w-full p-6 bg-slate-50/50 border-2 border-dashed border-slate-300 rounded-xl space-y-4"
    },
    {
      "id": "dark-group",
      "name": "Dark Group",
      "classes": "w-full p-6 bg-slate-900 text-slate-100 border border-slate-700 rounded-xl shadow-lg space-y-4"
    },
    {
      "id": "indigo-focus",
      "name": "Indigo Accent",
      "classes": "w-full p-6 bg-indigo-50/40 border border-indigo-200 rounded-xl space-y-4"
    },
    {
      "id": "glass-group",
      "name": "Frosted Glass",
      "classes": "w-full p-6 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-md space-y-4"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full p-6 bg-white border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] space-y-4"
    },
    {
      "id": "grid-two-col",
      "name": "2-Column Fields",
      "classes": "w-full p-6 bg-white border border-slate-200 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4"
    },
    {
      "id": "minimal-top",
      "name": "Minimal Top Rule",
      "classes": "w-full pt-5 pb-2 border-t border-slate-200 space-y-4"
    },
    {
      "id": "emerald-verified",
      "name": "Emerald Group",
      "classes": "w-full p-6 bg-emerald-50/40 border border-emerald-200 rounded-xl space-y-4"
    },
    {
      "id": "compact-inline",
      "name": "Compact Inline",
      "classes": "w-full p-4 bg-white border border-slate-200 rounded-lg flex flex-wrap items-center gap-4"
    }
  ],
  "legend": [
    {
      "id": "clean-bold",
      "name": "Clean Bold",
      "classes": "px-2 text-sm font-semibold text-slate-900"
    },
    {
      "id": "uppercase-micro",
      "name": "Uppercase Micro",
      "classes": "px-2 text-xs font-bold uppercase tracking-wider text-slate-500"
    },
    {
      "id": "indigo-pill",
      "name": "Indigo Pill",
      "classes": "px-3 py-0.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-full"
    },
    {
      "id": "dark-pill",
      "name": "Dark Pill",
      "classes": "px-3 py-0.5 text-xs font-semibold text-white bg-slate-900 rounded-full shadow-xs"
    },
    {
      "id": "blue-accent",
      "name": "Blue Accent",
      "classes": "px-2 text-sm font-bold text-blue-600"
    },
    {
      "id": "bordered-tab",
      "name": "Bordered Tab",
      "classes": "px-3 py-1 text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-md shadow-xs"
    },
    {
      "id": "large-section",
      "name": "Section Title",
      "classes": "px-2 text-base font-bold text-slate-900 tracking-tight"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "px-3 py-0.5 text-xs font-extrabold uppercase text-slate-950 bg-amber-300 border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "emerald-tag",
      "name": "Emerald Tag",
      "classes": "px-2.5 py-0.5 text-xs font-semibold text-emerald-800 bg-emerald-100 rounded-md"
    },
    {
      "id": "mono-tech",
      "name": "Mono Label",
      "classes": "px-2 font-mono text-xs font-semibold text-slate-600 uppercase"
    },
    {
      "id": "serif-classic",
      "name": "Serif Classic",
      "classes": "px-2 font-serif text-base font-semibold text-slate-800"
    },
    {
      "id": "gradient-accent",
      "name": "Gradient Title",
      "classes": "px-2 text-sm font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent"
    }
  ],
  "table": [
    {
      "id": "clean-modern",
      "name": "Clean Modern",
      "classes": "w-full border-collapse bg-white text-left text-sm text-slate-700 rounded-xl overflow-hidden shadow-sm border border-slate-200"
    },
    {
      "id": "elevated-dashboard",
      "name": "Dashboard Card",
      "classes": "w-full border-collapse bg-white text-left text-sm text-slate-700 rounded-2xl overflow-hidden shadow-lg border border-slate-100"
    },
    {
      "id": "dark-data",
      "name": "Dark Data Table",
      "classes": "w-full border-collapse bg-slate-900 text-left text-sm text-slate-200 rounded-xl overflow-hidden shadow-xl border border-slate-800"
    },
    {
      "id": "bordered-grid",
      "name": "Full Grid Border",
      "classes": "w-full border-collapse bg-white text-left text-sm text-slate-700 border border-slate-300"
    },
    {
      "id": "minimal-borderless",
      "name": "Minimal Open",
      "classes": "w-full border-collapse bg-transparent text-left text-sm text-slate-700"
    },
    {
      "id": "indigo-styled",
      "name": "Indigo Theme",
      "classes": "w-full border-collapse bg-white text-left text-sm text-slate-700 rounded-xl overflow-hidden shadow-md border border-indigo-200"
    },
    {
      "id": "glass-table",
      "name": "Frosted Glass",
      "classes": "w-full border-collapse bg-white/75 backdrop-blur-md text-left text-sm text-slate-800 rounded-2xl overflow-hidden shadow-lg border border-white/70"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full border-collapse bg-white text-left text-sm text-slate-950 border-2 border-slate-950 shadow-[5px_5px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "compact-dense",
      "name": "Compact Financial",
      "classes": "w-full border-collapse bg-white text-left text-xs font-mono text-slate-700 border border-slate-200 rounded-lg overflow-hidden"
    },
    {
      "id": "emerald-accent",
      "name": "Emerald Theme",
      "classes": "w-full border-collapse bg-white text-left text-sm text-slate-700 rounded-xl overflow-hidden shadow-md border border-emerald-200"
    },
    {
      "id": "warm-editorial",
      "name": "Warm Stone",
      "classes": "w-full border-collapse bg-stone-50 text-left text-sm text-stone-800 rounded-xl overflow-hidden border border-stone-200 shadow-sm"
    },
    {
      "id": "spaced-rows",
      "name": "Spaced Floating",
      "classes": "w-full border-separate border-spacing-y-2 text-left text-sm text-slate-700"
    }
  ],
  "thead": [
    {
      "id": "soft-slate",
      "name": "Soft Slate",
      "classes": "bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 border-b border-slate-200"
    },
    {
      "id": "dark-header",
      "name": "Dark Header",
      "classes": "bg-slate-900 text-xs font-semibold uppercase tracking-wider text-slate-100"
    },
    {
      "id": "indigo-brand",
      "name": "Indigo Brand",
      "classes": "bg-indigo-600 text-xs font-semibold uppercase tracking-wider text-white"
    },
    {
      "id": "indigo-soft",
      "name": "Soft Indigo",
      "classes": "bg-indigo-50 text-xs font-bold uppercase tracking-wider text-indigo-800 border-b border-indigo-200"
    },
    {
      "id": "gradient-header",
      "name": "Gradient Header",
      "classes": "bg-gradient-to-r from-blue-600 to-indigo-600 text-xs font-bold uppercase tracking-wider text-white"
    },
    {
      "id": "minimal-underline",
      "name": "Minimal Border",
      "classes": "bg-transparent text-xs font-bold uppercase tracking-wider text-slate-500 border-b-2 border-slate-300"
    },
    {
      "id": "emerald-soft",
      "name": "Soft Emerald",
      "classes": "bg-emerald-50 text-xs font-bold uppercase tracking-wider text-emerald-800 border-b border-emerald-200"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "bg-amber-300 text-xs font-black uppercase tracking-wider text-slate-950 border-b-2 border-slate-950"
    },
    {
      "id": "glass-head",
      "name": "Frosted Glass",
      "classes": "bg-white/80 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-slate-700 border-b border-slate-200"
    },
    {
      "id": "dark-slate-800",
      "name": "Muted Dark",
      "classes": "bg-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-300 border-b border-slate-700"
    },
    {
      "id": "warm-stone",
      "name": "Warm Stone",
      "classes": "bg-stone-100 text-xs font-bold uppercase tracking-wider text-stone-700 border-b border-stone-200"
    },
    {
      "id": "clean-white",
      "name": "Clean White",
      "classes": "bg-white text-xs font-semibold uppercase tracking-wider text-slate-700 border-b border-slate-200"
    }
  ],
  "tbody": [
    {
      "id": "clean-divided",
      "name": "Clean Divided",
      "classes": "divide-y divide-slate-200 bg-white text-slate-700"
    },
    {
      "id": "zebra-striped",
      "name": "Zebra Striped",
      "classes": "divide-y divide-slate-200 bg-white [&>tr:nth-child(even)]:bg-slate-50"
    },
    {
      "id": "dark-divided",
      "name": "Dark Divided",
      "classes": "divide-y divide-slate-800 bg-slate-900 text-slate-200"
    },
    {
      "id": "dark-zebra",
      "name": "Dark Zebra",
      "classes": "divide-y divide-slate-800 bg-slate-900 text-slate-200 [&>tr:nth-child(even)]:bg-slate-800/50"
    },
    {
      "id": "indigo-zebra",
      "name": "Indigo Striped",
      "classes": "divide-y divide-indigo-100 bg-white [&>tr:nth-child(even)]:bg-indigo-50/40"
    },
    {
      "id": "hoverable-rows",
      "name": "Hoverable Rows",
      "classes": "divide-y divide-slate-100 bg-white [&>tr:hover]:bg-blue-50/50"
    },
    {
      "id": "minimal-borderless",
      "name": "Minimal Open",
      "classes": "bg-transparent text-slate-700"
    },
    {
      "id": "emerald-zebra",
      "name": "Emerald Striped",
      "classes": "divide-y divide-emerald-100 bg-white [&>tr:nth-child(even)]:bg-emerald-50/40"
    },
    {
      "id": "glass-body",
      "name": "Frosted Glass",
      "classes": "divide-y divide-slate-200/60 bg-white/60 backdrop-blur-sm text-slate-800"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "divide-y-2 divide-slate-950 bg-white text-slate-950 font-medium"
    },
    {
      "id": "warm-stone",
      "name": "Warm Stone",
      "classes": "divide-y divide-stone-200 bg-stone-50 text-stone-800"
    },
    {
      "id": "compact-mono",
      "name": "Compact Mono",
      "classes": "divide-y divide-slate-200 bg-white font-mono text-xs text-slate-700"
    }
  ],
  "tr": [
    {
      "id": "clean-hover",
      "name": "Clean Hover",
      "classes": "border-b border-slate-200 hover:bg-slate-50 transition-colors duration-150"
    },
    {
      "id": "blue-hover",
      "name": "Blue Highlight Hover",
      "classes": "border-b border-slate-200 hover:bg-blue-50/60 transition-colors duration-150 cursor-pointer"
    },
    {
      "id": "selected-active",
      "name": "Selected Active",
      "classes": "bg-indigo-50/80 border-b border-indigo-200 text-indigo-950 font-medium"
    },
    {
      "id": "dark-hover",
      "name": "Dark Hover",
      "classes": "bg-slate-900 text-slate-200 border-b border-slate-800 hover:bg-slate-800 transition-colors duration-150"
    },
    {
      "id": "success-row",
      "name": "Success Status",
      "classes": "bg-emerald-50/70 text-emerald-900 border-b border-emerald-200"
    },
    {
      "id": "warning-row",
      "name": "Warning Status",
      "classes": "bg-amber-50/70 text-amber-900 border-b border-amber-200"
    },
    {
      "id": "danger-row",
      "name": "Danger Status",
      "classes": "bg-rose-50/70 text-rose-900 border-b border-rose-200"
    },
    {
      "id": "elevated-floating",
      "name": "Floating Card Row",
      "classes": "bg-white shadow-sm hover:shadow-md transition-shadow duration-200 rounded-lg"
    },
    {
      "id": "soft-slate",
      "name": "Soft Slate Row",
      "classes": "bg-slate-50 border-b border-slate-200 hover:bg-slate-100 transition-colors duration-150"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "bg-white border-b-2 border-slate-950 hover:bg-amber-100 transition-colors duration-150"
    },
    {
      "id": "muted-disabled",
      "name": "Muted Inactive",
      "classes": "bg-slate-50/60 text-slate-400 border-b border-slate-100"
    },
    {
      "id": "summary-total",
      "name": "Summary Total Row",
      "classes": "bg-slate-100 font-bold text-slate-900 border-t-2 border-slate-300"
    }
  ],
  "th": [
    {
      "id": "clean-left",
      "name": "Clean Left",
      "classes": "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
    },
    {
      "id": "clean-center",
      "name": "Centered Header",
      "classes": "px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-600"
    },
    {
      "id": "clean-right",
      "name": "Right Numeric",
      "classes": "px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-600"
    },
    {
      "id": "bordered-cell",
      "name": "Bordered Grid",
      "classes": "px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border border-slate-200"
    },
    {
      "id": "dark-cell",
      "name": "Dark Header Cell",
      "classes": "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-100 bg-slate-900"
    },
    {
      "id": "indigo-cell",
      "name": "Indigo Cell",
      "classes": "px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-indigo-800 bg-indigo-50"
    },
    {
      "id": "sortable-hover",
      "name": "Sortable Interactive",
      "classes": "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 hover:bg-slate-100 hover:text-slate-950 cursor-pointer transition-colors duration-150"
    },
    {
      "id": "compact-dense",
      "name": "Compact Dense",
      "classes": "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-slate-600"
    },
    {
      "id": "spacious-lg",
      "name": "Spacious Modern",
      "classes": "px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-700"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "px-4 py-3 text-left text-xs font-black uppercase text-slate-950 bg-amber-300 border-2 border-slate-950"
    },
    {
      "id": "emerald-cell",
      "name": "Emerald Header",
      "classes": "px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50"
    },
    {
      "id": "bold-title-case",
      "name": "Bold Title Case",
      "classes": "px-4 py-3 text-left text-sm font-bold text-slate-900"
    }
  ],
  "td": [
    {
      "id": "clean-left",
      "name": "Clean Left",
      "classes": "px-4 py-3 text-sm text-slate-700 whitespace-nowrap"
    },
    {
      "id": "bold-primary",
      "name": "Bold Primary",
      "classes": "px-4 py-3 text-sm font-semibold text-slate-900 whitespace-nowrap"
    },
    {
      "id": "numeric-right",
      "name": "Numeric Right",
      "classes": "px-4 py-3 text-sm font-mono text-right text-slate-800 tabular-nums whitespace-nowrap"
    },
    {
      "id": "centered-cell",
      "name": "Centered Cell",
      "classes": "px-4 py-3 text-sm text-center text-slate-700"
    },
    {
      "id": "bordered-grid",
      "name": "Bordered Grid",
      "classes": "px-4 py-3 text-sm text-slate-700 border border-slate-200"
    },
    {
      "id": "dark-cell",
      "name": "Dark Cell",
      "classes": "px-4 py-3 text-sm text-slate-200 bg-slate-900"
    },
    {
      "id": "muted-secondary",
      "name": "Muted Secondary",
      "classes": "px-4 py-3 text-sm text-slate-500"
    },
    {
      "id": "emerald-positive",
      "name": "Positive Metric",
      "classes": "px-4 py-3 text-sm font-semibold text-emerald-600 tabular-nums"
    },
    {
      "id": "rose-negative",
      "name": "Negative Metric",
      "classes": "px-4 py-3 text-sm font-semibold text-rose-600 tabular-nums"
    },
    {
      "id": "compact-dense",
      "name": "Compact Dense",
      "classes": "px-3 py-2 text-xs text-slate-700"
    },
    {
      "id": "spacious-lg",
      "name": "Spacious Modern",
      "classes": "px-6 py-4 text-sm text-slate-700"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "px-4 py-3 text-sm font-medium text-slate-950 border-2 border-slate-950"
    }
  ],
  "details": [
    {
      "id": "clean-accordion",
      "name": "Clean Accordion",
      "classes": "w-full p-4 bg-white border border-slate-200 rounded-xl shadow-xs open:shadow-md open:border-blue-300 transition-all duration-200"
    },
    {
      "id": "soft-faq",
      "name": "Soft FAQ Box",
      "classes": "w-full p-4 bg-slate-50 border border-slate-200 rounded-xl open:bg-white open:shadow-sm transition-all duration-200"
    },
    {
      "id": "dark-accordion",
      "name": "Dark Accordion",
      "classes": "w-full p-4 bg-slate-900 text-slate-200 border border-slate-800 rounded-xl shadow-lg open:border-indigo-500/60 transition-all duration-200"
    },
    {
      "id": "indigo-card",
      "name": "Indigo Highlight",
      "classes": "w-full p-4 bg-white border border-slate-200 rounded-xl open:bg-indigo-50/60 open:border-indigo-300 transition-all duration-200"
    },
    {
      "id": "minimal-divider",
      "name": "Minimal Divider",
      "classes": "w-full py-4 px-2 border-b border-slate-200 bg-transparent"
    },
    {
      "id": "left-accent",
      "name": "Left Accent Bar",
      "classes": "w-full p-4 bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-r-xl shadow-xs"
    },
    {
      "id": "glass-panel",
      "name": "Frosted Glass",
      "classes": "w-full p-4 bg-white/75 backdrop-blur-md border border-white/70 rounded-2xl shadow-md transition-all duration-200"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full p-4 bg-white border-2 border-slate-950 rounded-lg shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] open:bg-amber-50 transition-colors duration-150"
    },
    {
      "id": "emerald-info",
      "name": "Emerald Guide",
      "classes": "w-full p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl text-emerald-950"
    },
    {
      "id": "elevated-floating",
      "name": "Elevated Floating",
      "classes": "w-full p-5 bg-white border border-slate-100 rounded-2xl shadow-md open:shadow-xl transition-shadow duration-300"
    },
    {
      "id": "compact-tree",
      "name": "Compact Tree Item",
      "classes": "w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200/70 text-sm"
    },
    {
      "id": "warm-editorial",
      "name": "Warm Editorial",
      "classes": "w-full p-4 bg-stone-50 border border-stone-200 rounded-xl text-stone-800"
    }
  ],
  "summary": [
    {
      "id": "clean-bold",
      "name": "Clean Interactive",
      "classes": "cursor-pointer font-semibold text-slate-900 hover:text-blue-600 transition-colors duration-200 select-none"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Title",
      "classes": "cursor-pointer font-semibold text-indigo-700 hover:text-indigo-900 transition-colors duration-200 select-none"
    },
    {
      "id": "dark-title",
      "name": "Dark Bar Title",
      "classes": "cursor-pointer font-semibold text-white bg-slate-900 px-4 py-2.5 rounded-lg hover:bg-slate-800 transition-colors duration-200 select-none"
    },
    {
      "id": "soft-pill",
      "name": "Soft Pill Trigger",
      "classes": "cursor-pointer font-medium text-sm text-slate-800 bg-slate-100 px-4 py-2 rounded-full hover:bg-slate-200 transition-colors duration-200 select-none"
    },
    {
      "id": "large-faq",
      "name": "Large FAQ Question",
      "classes": "cursor-pointer text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors duration-200 select-none"
    },
    {
      "id": "uppercase-compact",
      "name": "Uppercase Compact",
      "classes": "cursor-pointer text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-950 transition-colors duration-200 select-none"
    },
    {
      "id": "gradient-trigger",
      "name": "Gradient Title",
      "classes": "cursor-pointer font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent select-none"
    },
    {
      "id": "emerald-trigger",
      "name": "Emerald Trigger",
      "classes": "cursor-pointer font-semibold text-emerald-800 hover:text-emerald-600 transition-colors duration-200 select-none"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "cursor-pointer font-extrabold text-slate-950 uppercase tracking-tight select-none"
    },
    {
      "id": "mono-tech",
      "name": "Monospace Toggle",
      "classes": "cursor-pointer font-mono text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors duration-150 select-none"
    },
    {
      "id": "subtle-muted",
      "name": "Subtle Muted",
      "classes": "cursor-pointer text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-150 select-none"
    },
    {
      "id": "bordered-button",
      "name": "Outlined Trigger",
      "classes": "cursor-pointer font-semibold text-sm text-slate-800 border border-slate-300 bg-white px-3.5 py-2 rounded-lg shadow-xs hover:bg-slate-50 transition-all duration-200 select-none"
    }
  ],
  "dialog": [
    {
      "id": "clean-modal",
      "name": "Clean Modern Modal",
      "classes": "w-full max-w-md p-6 bg-white border border-slate-200 rounded-2xl shadow-2xl space-y-4"
    },
    {
      "id": "dark-modal",
      "name": "Dark Modal",
      "classes": "w-full max-w-md p-6 bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl shadow-2xl space-y-4"
    },
    {
      "id": "glass-modal",
      "name": "Frosted Glass",
      "classes": "w-full max-w-md p-6 bg-white/80 backdrop-blur-xl border border-white/70 rounded-3xl shadow-2xl space-y-4"
    },
    {
      "id": "top-accent-blue",
      "name": "Blue Top Accent",
      "classes": "w-full max-w-md p-6 bg-white border border-slate-200 border-t-4 border-t-blue-600 rounded-xl shadow-2xl space-y-4"
    },
    {
      "id": "danger-confirm",
      "name": "Danger Confirm",
      "classes": "w-full max-w-sm p-6 bg-white border border-rose-200 border-t-4 border-t-rose-600 rounded-2xl shadow-2xl space-y-4"
    },
    {
      "id": "success-celebrate",
      "name": "Success Modal",
      "classes": "w-full max-w-sm p-6 bg-white border border-emerald-200 border-t-4 border-t-emerald-500 rounded-2xl shadow-2xl text-center space-y-4"
    },
    {
      "id": "wide-drawer",
      "name": "Wide Content Modal",
      "classes": "w-full max-w-2xl p-8 bg-white border border-slate-200 rounded-2xl shadow-2xl space-y-5"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-full max-w-md p-6 bg-white border-2 border-slate-950 rounded-xl shadow-[8px_8px_0px_0px_rgba(2,6,23,1)] space-y-4"
    },
    {
      "id": "indigo-gradient",
      "name": "Indigo Feature",
      "classes": "w-full max-w-md p-6 bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-2xl shadow-2xl shadow-indigo-500/30 space-y-4"
    },
    {
      "id": "command-palette",
      "name": "Command Palette",
      "classes": "w-full max-w-xl p-4 bg-slate-950 text-slate-100 border border-slate-700 rounded-2xl shadow-2xl space-y-3"
    },
    {
      "id": "compact-toast",
      "name": "Compact Alert",
      "classes": "w-full max-w-xs p-5 bg-white border border-slate-200 rounded-xl shadow-xl space-y-3"
    },
    {
      "id": "warm-editorial",
      "name": "Warm Editorial",
      "classes": "w-full max-w-md p-7 bg-stone-50 border border-stone-200 rounded-2xl shadow-xl text-stone-900 space-y-4"
    }
  ],
  "progress": [
    {
      "id": "blue-modern",
      "name": "Modern Blue",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-blue-600 bg-slate-200 shadow-inner"
    },
    {
      "id": "indigo-sleek",
      "name": "Indigo Sleek",
      "classes": "w-64 h-2.5 rounded-full overflow-hidden accent-indigo-600 bg-indigo-100"
    },
    {
      "id": "emerald-success",
      "name": "Emerald Success",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-emerald-500 bg-emerald-100 shadow-inner"
    },
    {
      "id": "rose-alert",
      "name": "Rose Critical",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-rose-600 bg-rose-100"
    },
    {
      "id": "amber-warning",
      "name": "Amber Progress",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-amber-500 bg-amber-100"
    },
    {
      "id": "dark-slate",
      "name": "Dark Monochrome",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-slate-900 bg-slate-200"
    },
    {
      "id": "thin-minimal",
      "name": "Ultra Thin",
      "classes": "w-full h-1.5 rounded-full overflow-hidden accent-blue-600 bg-slate-200"
    },
    {
      "id": "thick-bold",
      "name": "Bold Chunky",
      "classes": "w-72 h-5 rounded-full overflow-hidden accent-indigo-600 bg-slate-200 shadow-sm"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-64 h-4 rounded-sm overflow-hidden accent-amber-400 bg-white border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "cyan-neon",
      "name": "Cyber Cyan",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-cyan-400 bg-slate-900 shadow-[0_0_12px_rgba(34,211,238,0.35)]"
    },
    {
      "id": "purple-vibrant",
      "name": "Vibrant Purple",
      "classes": "w-64 h-3 rounded-full overflow-hidden accent-purple-600 bg-purple-100"
    },
    {
      "id": "full-width-bar",
      "name": "Full Width Bar",
      "classes": "w-full h-3 rounded-full overflow-hidden accent-blue-600 bg-slate-200 shadow-inner"
    }
  ],
  "meter": [
    {
      "id": "clean-gauge",
      "name": "Clean Gauge",
      "classes": "w-56 h-3 rounded-full overflow-hidden bg-slate-200 shadow-inner"
    },
    {
      "id": "emerald-health",
      "name": "Health Gauge",
      "classes": "w-56 h-3.5 rounded-full overflow-hidden accent-emerald-500 bg-emerald-100 shadow-inner"
    },
    {
      "id": "indigo-metric",
      "name": "Indigo Metric",
      "classes": "w-56 h-3 rounded-full overflow-hidden accent-indigo-600 bg-indigo-100"
    },
    {
      "id": "amber-storage",
      "name": "Storage Meter",
      "classes": "w-56 h-3.5 rounded-full overflow-hidden accent-amber-500 bg-amber-100"
    },
    {
      "id": "rose-limit",
      "name": "Limit Warning",
      "classes": "w-56 h-3.5 rounded-full overflow-hidden accent-rose-600 bg-rose-100"
    },
    {
      "id": "dark-console",
      "name": "Dark Console",
      "classes": "w-56 h-3 rounded-full overflow-hidden accent-cyan-400 bg-slate-900 shadow-md"
    },
    {
      "id": "thin-sleek",
      "name": "Thin Sleek",
      "classes": "w-64 h-2 rounded-full overflow-hidden accent-blue-600 bg-slate-200"
    },
    {
      "id": "thick-chunky",
      "name": "Chunky Bar",
      "classes": "w-64 h-5 rounded-lg overflow-hidden accent-indigo-600 bg-slate-200 shadow-sm"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "w-56 h-4 rounded-sm overflow-hidden bg-white border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "compact-mini",
      "name": "Compact Mini",
      "classes": "w-32 h-2.5 rounded-full overflow-hidden bg-slate-200"
    },
    {
      "id": "full-width",
      "name": "Full Width",
      "classes": "w-full h-3 rounded-full overflow-hidden bg-slate-200 shadow-inner"
    },
    {
      "id": "sky-fresh",
      "name": "Sky Meter",
      "classes": "w-56 h-3 rounded-full overflow-hidden accent-sky-500 bg-sky-100"
    }
  ],
  "sub": [
    {
      "id": "clean-default",
      "name": "Clean Subscript",
      "classes": "text-xs align-sub text-slate-600"
    },
    {
      "id": "bold-formula",
      "name": "Bold Formula",
      "classes": "text-xs align-sub font-bold text-slate-900"
    },
    {
      "id": "indigo-accent",
      "name": "Indigo Accent",
      "classes": "text-xs align-sub font-semibold text-indigo-600"
    },
    {
      "id": "muted-footnote",
      "name": "Muted Index",
      "classes": "text-[10px] align-sub text-slate-400"
    },
    {
      "id": "mono-math",
      "name": "Monospace Index",
      "classes": "font-mono text-xs align-sub text-slate-700"
    },
    {
      "id": "blue-chip",
      "name": "Blue Micro Chip",
      "classes": "text-[10px] align-sub font-semibold text-blue-700 bg-blue-50 px-1 rounded"
    },
    {
      "id": "emerald-unit",
      "name": "Emerald Unit",
      "classes": "text-xs align-sub font-semibold text-emerald-600"
    },
    {
      "id": "rose-accent",
      "name": "Rose Accent",
      "classes": "text-xs align-sub font-semibold text-rose-600"
    },
    {
      "id": "serif-academic",
      "name": "Academic Serif",
      "classes": "font-serif italic text-xs align-sub text-slate-700"
    },
    {
      "id": "dark-badge",
      "name": "Dark Micro",
      "classes": "text-[10px] align-sub font-bold text-white bg-slate-800 px-1 rounded"
    },
    {
      "id": "amber-tint",
      "name": "Amber Accent",
      "classes": "text-xs align-sub font-semibold text-amber-700"
    },
    {
      "id": "bordered-micro",
      "name": "Bordered Micro",
      "classes": "text-[10px] align-sub text-slate-600 border border-slate-300 px-1 rounded"
    }
  ],
  "sup": [
    {
      "id": "clean-default",
      "name": "Clean Superscript",
      "classes": "text-xs align-super text-slate-600"
    },
    {
      "id": "bold-exponent",
      "name": "Bold Exponent",
      "classes": "text-xs align-super font-bold text-slate-900"
    },
    {
      "id": "blue-citation",
      "name": "Blue Citation",
      "classes": "text-[11px] align-super font-semibold text-blue-600 hover:underline cursor-pointer"
    },
    {
      "id": "badge-count",
      "name": "Notification Pill",
      "classes": "text-[10px] align-super font-bold text-white bg-rose-600 px-1.5 py-0.5 rounded-full shadow-xs"
    },
    {
      "id": "new-indigo",
      "name": "Indigo Tag",
      "classes": "text-[10px] align-super font-bold uppercase text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded-full"
    },
    {
      "id": "emerald-pro",
      "name": "Emerald Badge",
      "classes": "text-[10px] align-super font-bold uppercase text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full"
    },
    {
      "id": "mono-power",
      "name": "Mono Exponent",
      "classes": "font-mono text-xs align-super text-slate-700"
    },
    {
      "id": "trademark-muted",
      "name": "Muted Trademark",
      "classes": "text-[10px] align-super font-medium text-slate-400"
    },
    {
      "id": "dark-pill",
      "name": "Dark Micro Pill",
      "classes": "text-[10px] align-super font-bold text-white bg-slate-900 px-1.5 py-0.5 rounded-full"
    },
    {
      "id": "amber-star",
      "name": "Amber Highlight",
      "classes": "text-xs align-super font-bold text-amber-600"
    },
    {
      "id": "serif-footnote",
      "name": "Academic Footnote",
      "classes": "font-serif text-xs align-super text-slate-700"
    },
    {
      "id": "gradient-tag",
      "name": "Gradient Micro",
      "classes": "text-[10px] align-super font-extrabold uppercase bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent"
    }
  ],
  "del": [
    {
      "id": "classic-rose",
      "name": "Classic Rose",
      "classes": "line-through text-rose-600 decoration-rose-500"
    },
    {
      "id": "diff-removed",
      "name": "Git Diff Removed",
      "classes": "line-through bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-mono text-sm"
    },
    {
      "id": "price-old",
      "name": "Old Price Muted",
      "classes": "line-through text-slate-400 font-medium text-sm"
    },
    {
      "id": "thick-strike",
      "name": "Thick Strike",
      "classes": "line-through decoration-2 decoration-rose-600 text-slate-600 font-medium"
    },
    {
      "id": "subtle-gray",
      "name": "Subtle Muted",
      "classes": "line-through text-slate-500 opacity-75"
    },
    {
      "id": "dark-diff",
      "name": "Dark Mode Diff",
      "classes": "line-through bg-rose-950 text-rose-300 px-2 py-0.5 rounded font-mono text-sm border border-rose-800"
    },
    {
      "id": "soft-pill",
      "name": "Soft Rose Pill",
      "classes": "line-through bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full text-xs font-medium"
    },
    {
      "id": "bold-cancelled",
      "name": "Bold Cancelled",
      "classes": "line-through decoration-2 font-bold text-slate-700"
    },
    {
      "id": "wavy-strike",
      "name": "Wavy Strike",
      "classes": "line-through decoration-wavy decoration-rose-500 text-slate-600"
    },
    {
      "id": "amber-deprecated",
      "name": "Deprecated Amber",
      "classes": "line-through bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded text-sm"
    },
    {
      "id": "italic-removed",
      "name": "Italic Removed",
      "classes": "line-through italic text-slate-500"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "line-through decoration-2 bg-rose-200 text-slate-950 font-bold px-2 py-0.5 border border-slate-950"
    }
  ],
  "ins": [
    {
      "id": "classic-emerald",
      "name": "Classic Emerald",
      "classes": "underline decoration-emerald-500 text-emerald-700 font-medium underline-offset-4"
    },
    {
      "id": "diff-added",
      "name": "Git Diff Added",
      "classes": "no-underline bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono text-sm"
    },
    {
      "id": "soft-pill",
      "name": "Soft Added Pill",
      "classes": "no-underline bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-semibold"
    },
    {
      "id": "dark-diff",
      "name": "Dark Mode Diff",
      "classes": "no-underline bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded font-mono text-sm border border-emerald-800"
    },
    {
      "id": "blue-insert",
      "name": "Blue Editorial",
      "classes": "underline decoration-2 decoration-blue-500 text-blue-700 font-medium underline-offset-4"
    },
    {
      "id": "thick-underline",
      "name": "Thick Emerald Rule",
      "classes": "no-underline border-b-2 border-emerald-500 text-slate-900 font-semibold"
    },
    {
      "id": "lime-fresh",
      "name": "Fresh Lime",
      "classes": "no-underline bg-lime-100 text-lime-900 px-1.5 py-0.5 rounded font-medium"
    },
    {
      "id": "teal-accent",
      "name": "Teal Highlight",
      "classes": "underline decoration-teal-500 text-teal-700 font-medium underline-offset-4"
    },
    {
      "id": "bold-new",
      "name": "Bold Added",
      "classes": "no-underline font-bold text-emerald-600"
    },
    {
      "id": "wavy-green",
      "name": "Wavy Underline",
      "classes": "underline decoration-wavy decoration-emerald-500 text-emerald-800 underline-offset-4"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "no-underline bg-emerald-300 text-slate-950 font-bold px-2 py-0.5 border border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "subtle-highlight",
      "name": "Subtle Tint",
      "classes": "no-underline bg-emerald-50 text-slate-900 px-1.5 py-0.5 rounded"
    }
  ],
  "kbd": [
    {
      "id": "classic-keycap",
      "name": "Classic Keycap",
      "classes": "inline-flex items-center px-2 py-1 font-mono text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 border-b-2 rounded-md shadow-xs"
    },
    {
      "id": "mac-white",
      "name": "Clean White Key",
      "classes": "inline-flex items-center px-2.5 py-1 font-sans text-xs font-semibold text-slate-700 bg-white border border-slate-200 border-b-2 border-b-slate-300 rounded-lg shadow-sm"
    },
    {
      "id": "dark-mechanical",
      "name": "Dark Mechanical",
      "classes": "inline-flex items-center px-2.5 py-1 font-mono text-xs font-semibold text-slate-100 bg-slate-800 border border-slate-700 border-b-2 border-b-slate-950 rounded-md shadow-md"
    },
    {
      "id": "indigo-shortcut",
      "name": "Indigo Shortcut",
      "classes": "inline-flex items-center px-2 py-0.5 font-mono text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 border-b-2 border-b-indigo-300 rounded-md"
    },
    {
      "id": "cyber-neon",
      "name": "Cyber Neon Key",
      "classes": "inline-flex items-center px-2.5 py-1 font-mono text-xs font-bold text-cyan-300 bg-slate-950 border border-cyan-500/60 rounded-md shadow-[0_0_10px_rgba(34,211,238,0.3)]"
    },
    {
      "id": "3d-pressable",
      "name": "3D Pressable",
      "classes": "inline-flex items-center px-2.5 py-1 font-mono text-xs font-bold text-slate-800 bg-slate-100 border border-slate-300 border-b-4 rounded-lg active:border-b active:translate-y-0.5 transition-all duration-100 cursor-pointer"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "inline-flex items-center px-2 py-0.5 font-mono text-xs font-black text-slate-950 bg-amber-300 border-2 border-slate-950 rounded shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "minimal-flat",
      "name": "Minimal Flat",
      "classes": "inline-flex items-center px-1.5 py-0.5 font-mono text-xs font-medium text-slate-600 bg-slate-100 rounded"
    },
    {
      "id": "glass-key",
      "name": "Frosted Glass",
      "classes": "inline-flex items-center px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 bg-white/75 backdrop-blur-md border border-white/80 rounded-lg shadow-sm"
    },
    {
      "id": "emerald-key",
      "name": "Emerald Key",
      "classes": "inline-flex items-center px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-300 border-b-2 rounded-md"
    },
    {
      "id": "compact-inline",
      "name": "Compact Inline",
      "classes": "inline-flex items-center px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded shadow-xs"
    },
    {
      "id": "rose-escape",
      "name": "Rose Accent Key",
      "classes": "inline-flex items-center px-2.5 py-1 font-mono text-xs font-bold text-white bg-rose-600 border-b-2 border-rose-800 rounded-md shadow-sm"
    }
  ],
  "time": [
    {
      "id": "subtle-meta",
      "name": "Subtle Timestamp",
      "classes": "text-xs font-medium text-slate-500"
    },
    {
      "id": "mono-clock",
      "name": "Monospace Clock",
      "classes": "font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 tabular-nums"
    },
    {
      "id": "pill-badge",
      "name": "Soft Date Pill",
      "classes": "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200"
    },
    {
      "id": "dark-digital",
      "name": "Dark Digital",
      "classes": "inline-flex items-center px-3 py-1 rounded-lg font-mono text-xs font-bold text-cyan-300 bg-slate-900 border border-slate-800 shadow-sm tabular-nums"
    },
    {
      "id": "indigo-schedule",
      "name": "Indigo Schedule",
      "classes": "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200"
    },
    {
      "id": "emerald-live",
      "name": "Emerald Live",
      "classes": "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold text-emerald-800 bg-emerald-100 border border-emerald-200"
    },
    {
      "id": "amber-deadline",
      "name": "Amber Deadline",
      "classes": "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold text-amber-800 bg-amber-100 border border-amber-200"
    },
    {
      "id": "rose-urgent",
      "name": "Rose Urgent",
      "classes": "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold text-rose-700 bg-rose-100 border border-rose-200"
    },
    {
      "id": "uppercase-editorial",
      "name": "Editorial Date",
      "classes": "text-xs font-bold uppercase tracking-widest text-slate-500"
    },
    {
      "id": "glass-time",
      "name": "Frosted Glass",
      "classes": "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-slate-800 bg-white/75 backdrop-blur-md border border-white/70 shadow-sm"
    },
    {
      "id": "neo-brutalist",
      "name": "Neo-Brutalist",
      "classes": "inline-flex items-center px-2.5 py-0.5 font-mono text-xs font-bold text-slate-950 bg-yellow-300 border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]"
    },
    {
      "id": "large-display",
      "name": "Large Display",
      "classes": "font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums"
    }
  ]
};
