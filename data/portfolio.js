/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — EDIT EVERYTHING HERE
 * ============================================================================
 * Update your name, bio, email, social links, videos, reels, photos, and
 * color grades anytime. Push to GitHub to update your live site automatically.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "ROTHMONI REAKSA",
    fullName: "Rothmoni Reaksa",
    role: "Video Editor & Photographer",
    location: "Phnom Penh, Cambodia · Available Worldwide",
    availability: "Open to Full-Time & Freelance",
    availableNow: true,
    heroEyebrow: "VIDEO EDITOR · COLORIST · PHOTOGRAPHER",
    heroHeadline: "Crafting frames that hold attention.",
    heroSubheadline:
      "Commercial video editing, vertical real estate & event reels, editorial photography, and Canon C-Log 3 color grading — crafted to tell clear, memorable visual stories.",
    heroImage: "assets/images/hero-cinema.jpg",
    email: "reaksarothmoni@gmail.com",
    socials: [
      { label: "YouTube", url: "https://youtube.com", handle: "YouTube" },
      { label: "Instagram", url: "https://instagram.com", handle: "Instagram" },
      { label: "TikTok", url: "https://tiktok.com", handle: "TikTok" },
      { label: "Facebook", url: "https://facebook.com", handle: "Facebook" }
    ],
    stats: [
      { value: "70+", label: "Videos Delivered" },
      { value: "4K / C-Log3", label: "Color Pipeline" },
      { value: "16:9 & 9:16", label: "Multi-Format Cuts" },
      { value: "Canon & Sony", label: "Camera Systems" }
    ]
  },

  // Main Showreel opened by the "Watch Showreel" button in the hero
  showreel: {
    title: "Annual Highlight & Commercial Reel",
    duration: "01:30",
    year: "2025",
    role: "Lead Video Editor · Color Grading · Sound Mix",
    tools: "Premiere Pro · DaVinci Resolve · After Effects",
    thumbnail: "assets/images/thumbs/long-highlight.jpg",
    videoUrl: "assets/videos/long-highlight.mp4",
    description:
      "Curated highlight reel showcasing commercial spots, campus campaigns, live events, and storytelling edits."
  },

  // --------------------------------------------------------------------------
  // 1. LONG-FORM VIDEO EDITING (16:9 Widescreen — from Confirm 1 & Confirm Video 1)
  // --------------------------------------------------------------------------
  videos: [
    {
      id: "long-bus-tvc",
      title: "School Bus Commercial Spot",
      client: "Campus Transport TVC",
      category: "Commercial",
      duration: "01:05",
      year: "2025",
      role: "Lead Editor · Sound Design · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD Master · Web Streaming Cut",
      thumbnail: "assets/images/thumbs/long-bus-tvc.jpg",
      videoUrl: "assets/videos/long-bus-tvc.mp4",
      summary:
        "Commercial brand spot highlighting daily transport safety and comfort with clean rhythmic pacing and bright commercial grading."
    },
    {
      id: "long-brand-tvc",
      title: "Brand TVC Campaign",
      client: "Commercial Production",
      category: "Commercial",
      duration: "01:46",
      year: "2025",
      role: "Offline & Online Edit · Color · Audio Mix",
      tools: "Premiere Pro · After Effects",
      deliverable: "4K 16:9 Broadcast & Digital Master",
      thumbnail: "assets/images/thumbs/long-brand-tvc.jpg",
      videoUrl: "assets/videos/long-brand-tvc.mp4",
      summary:
        "Full promotional television commercial built for clear storytelling, crisp motion titles, and polished broadcast audio."
    },
    {
      id: "long-highlight",
      title: "Annual Event Highlight Film",
      client: "Featured Highlight",
      category: "Event",
      duration: "01:30",
      year: "2025",
      role: "Story Editor · Music Sync · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K Highlight Reel (Preview Cut)",
      thumbnail: "assets/images/thumbs/long-highlight.jpg",
      videoUrl: "assets/videos/long-highlight.mp4",
      summary:
        "High-energy multi-camera event highlight reel weaving crowd energy, keynote moments, and dynamic transitions."
    },
    {
      id: "long-waterpark",
      title: "Water Park Trip Recap",
      client: "Outdoor Event Coverage",
      category: "Event",
      duration: "01:01",
      year: "2025",
      role: "Camera · Fast-Cut Edit · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Fast-Paced Recap",
      thumbnail: "assets/images/thumbs/long-waterpark.jpg",
      videoUrl: "assets/videos/long-waterpark.mp4",
      summary:
        "Vibrant outdoor trip highlight filled with high-frame-rate action cuts, upbeat music sync, and punchy summer tones."
    },
    {
      id: "long-kampong-som",
      title: "Kampong Som Coastal Field Trip",
      client: "Travel & Field Documentary",
      category: "Documentary",
      duration: "01:31",
      year: "2025",
      role: "Videographer · Editor · Colorist",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Coastal Travel Film",
      thumbnail: "assets/images/thumbs/long-kampong-som.jpg",
      videoUrl: "assets/videos/long-kampong-som.mp4",
      summary:
        "Coastal expedition film capturing travel moments, group activities, and warm natural daylight across Kampong Som."
    },
    {
      id: "long-graduation",
      title: "Graduation Ceremony Film",
      client: "Ceremony Coverage",
      category: "Event",
      duration: "01:30",
      year: "2025",
      role: "Multi-Cam Editor · Audio Mastering",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Highlight Preview",
      thumbnail: "assets/images/thumbs/long-graduation.jpg",
      videoUrl: "assets/videos/long-graduation.mp4",
      summary:
        "Emotional milestone coverage combining stage speeches, proud family reactions, and cinematic ceremony highlights."
    },
    {
      id: "long-mou-signing",
      title: "Official MOU Signing Ceremony",
      client: "Corporate Partnership",
      category: "Corporate",
      duration: "01:08",
      year: "2024",
      role: "Event Editor · Clean Corporate Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Official Recap",
      thumbnail: "assets/images/thumbs/long-mou-signing.jpg",
      videoUrl: "assets/videos/long-mou-signing.mp4",
      summary:
        "Formal executive ceremony edit designed for press, partner announcements, and institutional social channels."
    },
    {
      id: "long-interview",
      title: "Parent Testimonial Interview",
      client: "Documentary Interview",
      category: "Corporate",
      duration: "01:30",
      year: "2025",
      role: "Story Cut · B-Roll Assembly · Audio Cleanup",
      tools: "Premiere Pro · Audition",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/long-interview.jpg",
      videoUrl: "assets/videos/long-interview.mp4",
      summary:
        "Warm, authentic interview piece balancing clean dialogue mixing with supportive B-roll storytelling."
    }
  ],

  // --------------------------------------------------------------------------
  // 2. SHORT-FORM REELS (9:16 Vertical — from BL 1)
  // --------------------------------------------------------------------------
  reels: [
    {
      id: "reel-twin-villa",
      title: "Twin Villa Showcase",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:05",
      metric: "4K Vertical",
      role: "Edit · Music Sync · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/thumbs/reel-twin-villa.jpg",
      videoUrl: "assets/reels/reel-twin-villa.mp4",
      summary:
        "Vertical property showcase highlighting exterior architecture, spacious interiors, and smooth gimbal pacing."
    },
    {
      id: "reel-kethya-sale",
      title: "Kethya Villa Campaign",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:05",
      metric: "9:16 Reel",
      role: "Scripted Edit · Motion Callouts · Audio",
      tools: "Premiere Pro · After Effects",
      thumbnail: "assets/images/thumbs/reel-kethya-sale.jpg",
      videoUrl: "assets/reels/reel-kethya-sale.mp4",
      summary:
        "Conversion-focused scripted real estate reel combining host presentation with crisp lifestyle cutaways."
    },
    {
      id: "reel-kethya-tour",
      title: "Kethya Villa Walkthrough",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:05",
      metric: "9:16 Tour",
      role: "Vertical Edit · Color · Sound",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/thumbs/reel-kethya-tour.jpg",
      videoUrl: "assets/reels/reel-kethya-tour.mp4",
      summary:
        "Clean mobile-first walkthrough highlighting key architectural details and living spaces for social buyers."
    },
    {
      id: "reel-event-promo",
      title: "Live Event Shoutout",
      client: "Event Campaign",
      category: "Event",
      duration: "01:11",
      metric: "Social Promo",
      role: "Fast-Paced Edit · Sound Design",
      tools: "Premiere Pro · After Effects",
      thumbnail: "assets/images/thumbs/reel-event-promo.jpg",
      videoUrl: "assets/reels/reel-event-promo.mp4",
      summary:
        "Punchy vertical social announcement crafted to grab attention in the first three seconds."
    },
    {
      id: "reel-countdown",
      title: "Event Countdown Teaser",
      client: "Event Launch",
      category: "Event",
      duration: "00:17",
      metric: "17s Hook",
      role: "Motion Edit · Rhythm Cuts",
      tools: "After Effects · Premiere Pro",
      thumbnail: "assets/images/thumbs/reel-countdown.jpg",
      videoUrl: "assets/reels/reel-countdown.mp4",
      summary:
        "Snappy 17-second vertical countdown teaser engineered for Instagram Reels, TikTok, and Stories."
    },
    {
      id: "reel-motion-area",
      title: "Potential Area Motion Map",
      client: "Real Estate Info",
      category: "Motion",
      duration: "01:05",
      metric: "Motion GFX",
      role: "2D/3D Map Animation · Edit",
      tools: "After Effects · Premiere Pro",
      thumbnail: "assets/images/thumbs/reel-motion-area.jpg",
      videoUrl: "assets/reels/reel-motion-area.mp4",
      summary:
        "Animated location-potential explainer combining aerial footage with clean map graphics and callouts."
    }
  ],

  // --------------------------------------------------------------------------
  // 3. PHOTOGRAPHY GALLERY (Real Photographs from G:\Bong Reak Sa\Image)
  // --------------------------------------------------------------------------
  photos: [
    {
      id: "photo-1",
      title: "Live Stage Vocalist",
      category: "Events",
      location: "Live Music Festival",
      camera: "Sony A7 IV · 95mm",
      settings: "1/160s · f/4.0 · ISO 1600",
      aspect: "landscape",
      src: "assets/images/photos/event-concert-1.jpg",
      caption: "Low-light concert performance photography capturing warm stage lighting and crisp subject separation."
    },
    {
      id: "photo-2",
      title: "Acoustic Spotlight",
      category: "Events",
      location: "Evening Stage Session",
      camera: "Sony A7 IV · 97mm",
      settings: "1/160s · f/4.0 · ISO 1600",
      aspect: "landscape",
      src: "assets/images/photos/event-concert-2.jpg",
      caption: "Candid live vocalist frame balancing cool ambient LED stage backlight with natural skin tones."
    },
    {
      id: "photo-3",
      title: "Night Festival Booth",
      category: "Events",
      location: "Night Market Activation",
      camera: "Sony A7 IV · 41mm",
      settings: "1/160s · f/4.0 · ISO 1600",
      aspect: "landscape",
      src: "assets/images/photos/event-night-booth.jpg",
      caption: "Evening brand activation portrait framed against warm neon signage and dark crowd depth."
    },
    {
      id: "photo-4",
      title: "Water Park Splash",
      category: "Outdoor",
      location: "Summer Field Trip",
      camera: "Canon EOS 5D Mark IV · 125mm",
      settings: "1/800s · f/4.5 · ISO 250",
      aspect: "landscape",
      src: "assets/images/photos/outdoor-waterpark.jpg",
      caption: "High-shutter-speed action capture freezing water spray and genuine mid-ride joy."
    },
    {
      id: "photo-5",
      title: "Coastal Horizon Jump",
      category: "Outdoor",
      location: "Beach Excursion",
      camera: "Canon EOS 5D Mark IV · 70mm",
      settings: "1/1000s · f/4.5 · ISO 320",
      aspect: "landscape",
      src: "assets/images/photos/outdoor-beach-jump.jpg",
      caption: "Group lifestyle action frame shot at 1/1000s along the shoreline."
    },
    {
      id: "photo-6",
      title: "Nature Discovery",
      category: "Portraits",
      location: "Outdoor Trip",
      camera: "Canon EOS 5D Mark IV · 115mm",
      settings: "1/125s · f/3.2 · ISO 640",
      aspect: "landscape",
      src: "assets/images/photos/portrait-nature.jpg",
      caption: "Telephoto candid portrait using shallow depth of field to isolate a quiet moment outdoors."
    },
    {
      id: "photo-7",
      title: "Halloween Character Portrait",
      category: "Portraits",
      location: "Themed Event Studio",
      camera: "Canon EOS 5D Mark IV · 120mm",
      settings: "1/200s · f/3.5 · ISO 400",
      aspect: "landscape",
      src: "assets/images/photos/portrait-halloween.jpg",
      caption: "Themed costume portrait captured with rich contrast and crisp subject pop."
    },
    {
      id: "photo-8",
      title: "Lunar New Year Studio",
      category: "Portraits",
      location: "Festive Backdrop",
      camera: "Canon EOS 5D Mark III · 88mm",
      settings: "1/200s · f/4.0 · ISO 250",
      aspect: "landscape",
      src: "assets/images/photos/portrait-lunar.jpg",
      caption: "Vibrant festive portrait lit evenly against a rich red Lunar New Year studio set."
    },
    {
      id: "photo-9",
      title: "Studio Classroom Moment",
      category: "Commercial",
      location: "Education Campaign",
      camera: "Canon EOS R6 Mark II · 70mm",
      settings: "1/250s · f/2.8 · ISO 400",
      aspect: "landscape",
      src: "assets/images/photos/campus-studio.jpg",
      caption: "Clean high-key commercial campaign photography captured for print and digital enrollment ads."
    },
    {
      id: "photo-10",
      title: "Science Lab Ignition",
      category: "Commercial",
      location: "Campus Laboratory",
      camera: "Canon EOS 5D Mark IV · 35mm",
      settings: "1/200s · f/4.0 · ISO 250",
      aspect: "landscape",
      src: "assets/images/photos/campus-science.jpg",
      caption: "Documentary editorial frame capturing a live flame reaction during a student science demonstration."
    },
    {
      id: "photo-11",
      title: "Chemistry Workshop",
      category: "Commercial",
      location: "Campus Laboratory",
      camera: "Canon EOS 5D Mark IV · 100mm",
      settings: "1/160s · f/6.3 · ISO 800",
      aspect: "landscape",
      src: "assets/images/photos/campus-lab.jpg",
      caption: "16:9 widescreen editorial still framed with clean leading lines and balanced laboratory lighting."
    },
    {
      id: "photo-12",
      title: "Creative Studio Focus",
      category: "Portraits",
      location: "Classroom Documentary",
      camera: "Canon EOS R6 Mark II · 72mm",
      settings: "1/160s · f/4.0 · ISO 500",
      aspect: "landscape",
      src: "assets/images/photos/campus-art.jpg",
      caption: "Natural-light candid documentary portrait capturing concentration during an art session."
    },
    {
      id: "photo-13",
      title: "Campus Facade Visualization",
      category: "Commercial",
      location: "Architectural Visual",
      camera: "Architectural Perspective",
      settings: "16:9 Widescreen Render",
      aspect: "landscape",
      src: "assets/images/photos/arch-campus.jpg",
      caption: "Wide exterior architectural visualization highlighting modern building geometry and landscaping."
    }
  ],

  // --------------------------------------------------------------------------
  // 4. COLOR GRADING — REAL CANON C-LOG 3 BEFORE / AFTER (4Q5A3821.mov)
  // --------------------------------------------------------------------------
  colorGrades: [
    {
      id: "clog-5",
      title: "Science Lab Experiment — Clean Rec.709 Grade",
      cameraProfile: "Canon EOS R6 Mark II · Canon Log 3 (C-Log 3)",
      lookProfile: "C-Log 3 → Crisp Lab Commercial Rec.709",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · CANON C-LOG 3",
      afterLabel: "AFTER · LAB REC.709",
      beforeImage: "assets/images/grades/clog-5-before.jpg",
      afterImage: "assets/images/grades/clog-5-after.jpg",
      notes:
        "Balanced bright Canon C-Log 3 lab footage (4Q5A9691.mov) into clean commercial Rec.709 — anchoring deep shadows in the flask and hair, warming natural skin tones, keeping white lab coats crisp without clipping, and lifting blue and amber accent colors."
    },
    {
      id: "clog-4",
      title: "Classroom Documentary — Indoor C-Log 3 Grade",
      cameraProfile: "Canon EOS R6 Mark II · Canon Log 3 (C-Log 3)",
      lookProfile: "C-Log 3 → Clean Indoor Commercial Rec.709",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · CANON C-LOG 3",
      afterLabel: "AFTER · INDOOR REC.709",
      beforeImage: "assets/images/grades/clog-4-before.jpg",
      afterImage: "assets/images/grades/clog-4-after.jpg",
      notes:
        "Converted flat Canon C-Log 3 indoor classroom footage (086A8677.mov) into clean commercial Rec.709 — deepening blazer shadows, warming natural skin tones under fluorescent lighting, and protecting white wall highlight detail."
    },
    {
      id: "clog-1",
      title: "Campus Exterior — Commercial Rec.709 Grade",
      cameraProfile: "Canon EOS R6 Mark II · Canon Log 3 (C-Log 3)",
      lookProfile: "C-Log 3 → Clean Commercial Rec.709",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · CANON C-LOG 3",
      afterLabel: "AFTER · COMMERCIAL REC.709",
      beforeImage: "assets/images/grades/clog-1-before.jpg",
      afterImage: "assets/images/grades/clog-1-after.jpg",
      notes:
        "Converted flat Canon C-Log 3 exterior gimbal footage (`4Q5A3821.mov`) to balanced commercial Rec.709 — restoring deep navy suit shadows, warm sandstone architecture, natural greenery, and soft cloud highlight roll-off."
    },
    {
      id: "clog-2",
      title: "Campus Exterior — Warm Golden Film Look",
      cameraProfile: "Canon EOS R6 Mark II · Canon Log 3 (C-Log 3)",
      lookProfile: "C-Log 3 → Warm Tungsten & Soft Teal Shadows",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · CANON C-LOG 3",
      afterLabel: "AFTER · GOLDEN FILM GRADE",
      beforeImage: "assets/images/grades/clog-2-before.jpg",
      afterImage: "assets/images/grades/clog-2-after.jpg",
      notes:
        "Filmic warm-highlight grade derived from the same C-Log 3 clip, pushing golden sunlit tones into the arched facade while keeping clean cool depth in the glass reflections and shadows."
    },
    {
      id: "clog-3",
      title: "Campus Exterior — Crisp Editorial Daylight",
      cameraProfile: "Canon EOS R6 Mark II · Canon Log 3 (C-Log 3)",
      lookProfile: "C-Log 3 → Neutral Architectural Editorial",
      software: "DaVinci Resolve Studio",
      beforeLabel: "BEFORE · CANON C-LOG 3",
      afterLabel: "AFTER · EDITORIAL GRADE",
      beforeImage: "assets/images/grades/clog-3-before.jpg",
      afterImage: "assets/images/grades/clog-3-after.jpg",
      notes:
        "Neutral, crisp architectural look tailored for corporate and real estate films — clean concrete tones, accurate flag colors, and punchy micro-contrast without clipping sky detail."
    }
  ],

  // --------------------------------------------------------------------------
  // 5. ABOUT, TOOLS & CLIENT WORKFLOW
  // --------------------------------------------------------------------------
  about: {
    headline: "From raw camera cards to finished commercial stories.",
    bio: [
      "I am a Video Editor, Colorist, and Photographer experienced across commercial TVCs, real estate campaigns, corporate events, live concerts, and educational brand storytelling.",
      "Working across Canon EOS R6 Mark II, Canon 5D Mark IV, and Sony A7 IV pipelines — including Canon C-Log 3 color grading — I deliver clean, fast-turnaround edits in both 16:9 widescreen and 9:16 vertical social formats."
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve Studio",
      "After Effects",
      "Adobe Lightroom",
      "Adobe Photoshop",
      "Canon C-Log 3 Grading"
    ],
    services: [
      {
        title: "Long-Form Video Editing",
        desc: "Commercial TVCs, event highlights, corporate MOU recaps, interviews, and documentary trip films in 4K."
      },
      {
        title: "Short-Form Social Reels",
        desc: "Vertical 9:16 property tours, event countdowns, and motion-graphic reels built for Facebook, Reels, and TikTok."
      },
      {
        title: "Photography & Retouching",
        desc: "Live concerts, corporate events, commercial studio campaigns, and outdoor lifestyle coverage on Canon & Sony systems."
      },
      {
        title: "C-Log 3 Color Grading",
        desc: "Log-to-Rec.709 color management, shot matching, and custom commercial or filmic looks in DaVinci Resolve."
      }
    ],
    workflow: [
      {
        step: "01",
        title: "Brief & Raw Media",
        desc: "Align on story goals, aspect ratios (16:9 / 9:16), music mood, and project timeline."
      },
      {
        step: "02",
        title: "Edit, Motion & Review",
        desc: "Assemble clean narrative pacing, graphics, and sound design for quick feedback rounds."
      },
      {
        step: "03",
        title: "Color Grade & Final Master",
        desc: "C-Log 3 color grading, audio polish, and platform-ready exports for web, broadcast, and social."
      }
    ]
  }
};
