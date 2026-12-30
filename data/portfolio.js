/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — EDIT EVERYTHING HERE
 * ============================================================================
 * Update your name, bio, links, videos, reels, photos, and color grades below.
 * No coding knowledge required — just replace the text, image paths, and URLs.
 *
 * TIP FOR FREE VIDEO HOSTING:
 * Upload your videos to YouTube (Public or Unlisted) or Vimeo, then paste the
 * normal share link into `videoUrl` below. The site automatically turns it into
 * a clean embedded theater player — keeping your website 100% free & blazing fast!
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "ALEX RIVERA",          // Shown in top-left navbar
    fullName: "Alex Rivera",           // Your full name
    role: "Video Editor & Photographer",
    location: "Los Angeles · Remote Worldwide",
    availability: "Available for Q1–Q2 Bookings",
    availableNow: true,                // Set false to change status dot to amber
    heroEyebrow: "VIDEO EDITOR · COLORIST · PHOTOGRAPHER",
    heroHeadline: "Crafting frames that hold attention.",
    heroSubheadline:
      "Commercial video editing, high-retention short-form reels, editorial photography, and filmic DaVinci Resolve color grading — built to make brands and stories unforgettable.",
    heroImage: "assets/images/hero-cinema.jpg",
    email: "hello@alexrivera.studio",
    // Optional: Paste a free https://formspree.io/f/your-id URL to receive form
    // messages directly to your inbox. Leave empty "" to use mailto fallback.
    formspreeEndpoint: "",
    socials: [
      { label: "YouTube", url: "https://youtube.com", handle: "@alexriverafilm" },
      { label: "Instagram", url: "https://instagram.com", handle: "@alexrivera.visuals" },
      { label: "TikTok", url: "https://tiktok.com", handle: "@alexriveracuts" },
      { label: "Behance", url: "https://behance.net", handle: "alexrivera" }
    ],
    stats: [
      { value: "120+", label: "Projects Delivered" },
      { value: "18M+", label: "Organic Views" },
      { value: "48h", label: "Avg. First Cut" },
      { value: "4K / RAW", label: "Delivery Pipeline" }
    ]
  },

  // Main Showreel opened by the "Watch Showreel" button in the hero
  showreel: {
    title: "2026 Director's Edit & Visual Reel",
    duration: "01:28",
    year: "2026",
    role: "Offline/Online Edit · Sound Design · Color Grade",
    tools: "Premiere Pro · DaVinci Resolve · After Effects",
    thumbnail: "assets/images/hero-cinema.jpg",
    // Replace with your own YouTube / Vimeo link or local .mp4 file
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    description:
      "A 90-second montage spanning commercial automotive spots, live music visuals, documentary storytelling, and moody editorial photography."
  },

  // --------------------------------------------------------------------------
  // 1. LONG-FORM VIDEO EDITING (16:9 Widescreen)
  // Categories used for filter tabs: Commercial, YouTube, Music Video, Documentary
  // --------------------------------------------------------------------------
  videos: [
    {
      id: "vid-1",
      title: "Midnight Velocity — Spec Spot",
      client: "Kuro Motors",
      category: "Commercial",
      duration: "01:45",
      year: "2026",
      role: "Lead Editor · Sound Design · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K DCI · 24fps · Stereo + Social Cutdowns",
      thumbnail: "assets/images/video-commercial.jpg",
      videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      summary:
        "High-tempo automotive commercial cut with layered engine foley, speed-ramped night tracking shots, and a custom teal-amber wet asphalt grade."
    },
    {
      id: "vid-2",
      title: "Echoes in Gold — Official Live Session",
      client: "Solstice Records",
      category: "Music Video",
      duration: "03:52",
      year: "2026",
      role: "Editor · Film Emulation Colorist",
      tools: "DaVinci Resolve · After Effects",
      deliverable: "4K UHD · 2.39:1 Anamorphic",
      thumbnail: "assets/images/video-music.jpg",
      videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      summary:
        "Rhythm-driven multi-cam performance edit featuring subtle optical halation, 35mm grain emulation, and beat-locked lighting transitions."
    },
    {
      id: "vid-3",
      title: "Beyond the Ridge — Mini Documentary",
      client: "Northbound Originals",
      category: "Documentary",
      duration: "11:24",
      year: "2025",
      role: "Story Editor · Audio Mix · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K YouTube Master · Subtitled",
      thumbnail: "assets/images/video-doc.jpg",
      videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      summary:
        "Character-led expedition documentary assembled from 14 hours of Sony FX6 raw footage into a tight 11-minute narrative arc with custom ambient soundscapes."
    },
    {
      id: "vid-4",
      title: "Inside Neon Rain — Creator Breakdown",
      client: "Framecraft YouTube",
      category: "YouTube",
      duration: "14:08",
      year: "2025",
      role: "Retention Editor · Motion Graphics",
      tools: "Premiere Pro · After Effects",
      deliverable: "4K 16:9 · High-Retention Pacing",
      thumbnail: "assets/images/grade-neon-after.jpg",
      videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      summary:
        "Long-form creator essay engineered for 64% average view duration using visual pattern interrupts, custom motion callouts, and clean chapter pacing."
    }
  ],

  // --------------------------------------------------------------------------
  // 2. SHORT-FORM REELS (9:16 Vertical — TikTok / Instagram Reels / Shorts)
  // Categories: Brand Ad, Fast-Paced, Cinematic
  // --------------------------------------------------------------------------
  reels: [
    {
      id: "reel-1",
      title: "Dark Roast Ritual",
      client: "Obsidian Coffee Roasters",
      category: "Brand Ad",
      duration: "00:28",
      metric: "1.4M Views",
      role: "Shoot · Edit · Foley Sound Design",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/reel-vertical-1.jpg",
      videoUrl: "https://www.youtube.com/shorts/aqz-KE-bpKQ",
      summary:
        "Tactile macro product reel driven by hyper-detailed ASMR espresso foley, whip-pan match cuts, and warm tungsten highlights."
    },
    {
      id: "reel-2",
      title: "Concrete Dusk — Street Edit",
      client: "Verve Apparel",
      category: "Fast-Paced",
      duration: "00:19",
      metric: "890K Views",
      role: "Editor · Speed Ramps · VFX",
      tools: "After Effects · Premiere Pro",
      thumbnail: "assets/images/reel-vertical-2.jpg",
      videoUrl: "https://www.youtube.com/shorts/aqz-KE-bpKQ",
      summary:
        "High-energy street lookbook cut with optical flow speed ramps, punchy bass transitions, and dynamic typography overlays."
    },
    {
      id: "reel-3",
      title: "Highland Mist — Travel Film",
      client: "Aether Travel",
      category: "Cinematic",
      duration: "00:34",
      metric: "2.1M Views",
      role: "Aerial Edit · Color Grade · Sound",
      tools: "DaVinci Resolve Studio",
      thumbnail: "assets/images/reel-vertical-3.jpg",
      videoUrl: "https://www.youtube.com/shorts/aqz-KE-bpKQ",
      summary:
        "Atmospheric vertical expedition film balancing sweeping highland reveals with rich ambient wind design and organic golden-hour grading."
    }
  ],

  // --------------------------------------------------------------------------
  // 3. PHOTOGRAPHY GALLERY
  // Categories: Portraits, Street, Product, Events
  // --------------------------------------------------------------------------
  photos: [
    {
      id: "photo-1",
      title: "Quiet Resolve",
      category: "Portraits",
      location: "Studio B · Los Angeles",
      camera: "Sony A7IV · 85mm f/1.4",
      settings: "1/250s · f/2.0 · ISO 160",
      aspect: "portrait",
      src: "assets/images/photo-portrait.jpg",
      caption: "Editorial portrait using single-source feathered softbox lighting and negative fill."
    },
    {
      id: "photo-2",
      title: "After the Rain",
      category: "Street",
      location: "Shinjuku · Tokyo",
      camera: "Leica Q3 · 28mm f/1.7",
      settings: "1/125s · f/1.7 · ISO 800",
      aspect: "portrait",
      src: "assets/images/photo-street.jpg",
      caption: "Handheld night documentary study capturing warm lantern glow across rain-slicked alleys."
    },
    {
      id: "photo-3",
      title: "Chrono Obsidian",
      category: "Product",
      location: "Commercial Tabletop",
      camera: "Sony A7R V · 90mm Macro",
      settings: "1/160s · f/5.6 · ISO 100",
      aspect: "portrait",
      src: "assets/images/photo-product.jpg",
      caption: "Luxury timepiece campaign shoot styled on wet volcanic basalt with dual hard rim lights."
    },
    {
      id: "photo-4",
      title: "Backstage Haze",
      category: "Events",
      location: "The Fonda · Live Tour",
      camera: "Sony A7IV · 35mm f/1.4",
      settings: "1/320s · f/1.8 · ISO 1600",
      aspect: "landscape",
      src: "assets/images/photo-event.jpg",
      caption: "Side-stage documentary coverage capturing candid lighting beams during the encore."
    },
    {
      id: "photo-5",
      title: "Volcanic Horizon",
      category: "Street",
      location: "Highlands · Iceland",
      camera: "Sony FX3 · 24-70mm GM II",
      settings: "1/500s · f/4.0 · ISO 200",
      aspect: "landscape",
      src: "assets/images/video-doc.jpg",
      caption: "Still frame pulled from location scouting at golden hour above the mist line."
    },
    {
      id: "photo-6",
      title: "Midnight Asphalt",
      category: "Product",
      location: "Shibuya · Commercial Night",
      camera: "Sony A7IV · 35mm f/1.4",
      settings: "1/200s · f/1.8 · ISO 1250",
      aspect: "landscape",
      src: "assets/images/video-commercial.jpg",
      caption: "Commercial automotive night still capturing wet asphalt neon reflections and crisp body lines."
    }
  ],

  // --------------------------------------------------------------------------
  // 4. COLOR GRADING — INTERACTIVE BEFORE / AFTER COMPARISONS
  // Provide pixel-aligned before (LOG/RAW) and after (Graded) image pairs.
  // --------------------------------------------------------------------------
  colorGrades: [
    {
      id: "grade-1",
      title: "Neon Rain — Night Film Emulation",
      cameraProfile: "Sony FX3 · S-Log3 / S-Gamut3.Cine",
      lookProfile: "Kodak 2383 Split-Tone + Halation",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · S-LOG3 FLAT",
      afterLabel: "AFTER · GRADED 2383",
      beforeImage: "assets/images/grade-neon-before.jpg",
      afterImage: "assets/images/grade-neon-after.jpg",
      notes:
        "Restored deep shadow density without crushing detail, balanced magenta/cyan neon spill, and protected natural warm skin tones with a dedicated qualifier node."
    },
    {
      id: "grade-2",
      title: "Midnight Velocity — Commercial Automotive",
      cameraProfile: "RED V-Raptor · IPP2 Log3G10",
      lookProfile: "High-Contrast Teal & Tungsten Commercial",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · LOG3G10",
      afterLabel: "AFTER · COMMERCIAL GRADE",
      beforeImage: "assets/images/grade-commercial-before.jpg",
      afterImage: "assets/images/video-commercial.jpg",
      notes:
        "Built aggressive contrast curve for glossy paint reflections, cooled street midtones into steel cyan, and pushed headlight highlights into warm amber."
    },
    {
      id: "grade-3",
      title: "Beyond the Ridge — Naturalistic Doc Look",
      cameraProfile: "Sony FX6 · S-Log3 10-bit 4:2:2",
      lookProfile: "Organic Filmic Earth & Gold",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · S-LOG3 RAW",
      afterLabel: "AFTER · DOC MASTER",
      beforeImage: "assets/images/grade-doc-before.jpg",
      afterImage: "assets/images/video-doc.jpg",
      notes:
        "Preserved highlight roll-off across low highland clouds while deepening volcanic terrain shadows and warming golden-hour atmospheric haze."
    }
  ],

  // --------------------------------------------------------------------------
  // 5. ABOUT, TOOLS & CLIENT WORKFLOW
  // --------------------------------------------------------------------------
  about: {
    headline: "One creative partner from raw cards to final master.",
    bio: [
      "I partner with founders, creative agencies, musicians, and creators to turn raw footage and concepts into cohesive visual stories. Whether you need a razor-sharp commercial edit, scroll-stopping vertical reels, editorial photography, or filmic color grading — every frame is built with intention.",
      "Every delivery comes organized, review-ready (Frame.io / Google Drive), and formatted cleanly for every platform so checking progress and approving cuts feels effortless."
    ],
    tools: [
      "DaVinci Resolve Studio",
      "Adobe Premiere Pro",
      "After Effects",
      "Lightroom Classic",
      "Photoshop",
      "Frame.io Review"
    ],
    services: [
      {
        title: "Long-Form Editing",
        desc: "Commercials, YouTube essays, documentaries, and music videos with clean pacing and bespoke sound design."
      },
      {
        title: "Short-Form Reels",
        desc: "Vertical 9:16 cuts engineered for retention on Instagram Reels, TikTok, and YouTube Shorts."
      },
      {
        title: "Photography & Retouch",
        desc: "Editorial portraits, product campaigns, street & live event coverage delivered in full-res web & print formats."
      },
      {
        title: "Color Grading",
        desc: "10-bit LOG & RAW color pipelines in DaVinci Resolve with custom film emulation and shot-matching."
      }
    ],
    workflow: [
      {
        step: "01",
        title: "Brief & Footage Drop",
        desc: "Share your vision, reference links, and raw files via Google Drive, Frame.io, or Dropbox."
      },
      {
        step: "02",
        title: "First Cut & Review",
        desc: "Receive a clean timecoded draft within 48–72 hours for fast, frame-accurate feedback."
      },
      {
        step: "03",
        title: "Grade, Sound & Master",
        desc: "Final polish, DaVinci color grade, audio mastering, and multi-aspect exports ready to publish."
      }
    ]
  }
};
