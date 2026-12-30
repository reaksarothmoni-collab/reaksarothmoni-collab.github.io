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
    pageTitle: "Reaksa's Portfolio",
    brandMark: "ROTHMONI REAKSA",
    fullName: "Rothmoni Reaksa",
    role: "Video Editor & Photographer",
    location: "Phnom Penh, Cambodia · Available Worldwide",
    availability: "Open to Full-Time & Freelance",
    availableNow: true,
    heroEyebrow: "VIDEO EDITOR · COLORIST · PHOTOGRAPHER",
    heroHeadline: "Crafting frames that hold attention.",
    heroSubheadline:
      "Commercial video editing, vertical real estate & event reels, editorial photography, and color grading — crafted to tell clear, memorable visual stories.",
    heroImage: "assets/images/hero-portrait.jpg",
    email: "reaksarothmoni@gmail.com",
    socials: [
      { label: "Telegram", url: "https://t.me/ReksaRoth", handle: "@ReksaRoth" },
      { label: "Behance", url: "https://www.behance.net/reaksa9", handle: "reaksa9" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/reaksa-roth-827175263?utm_source=share_via&utm_content=profile&utm_medium=member_android", handle: "Reaksa Roth" },
      { label: "0966237917", url: "tel:+855966237917", handle: "Phone" }
    ],
    stats: [
      { value: "70+", label: "Videos Delivered" },
      { value: "4K / Color", label: "Post Pipeline" },
      { value: "16:9 & 9:16", label: "Multi-Format Cuts" },
      { value: "End-to-End", label: "Shoot to Master" }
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
    qualities: [
      { label: "1080p", url: "assets/videos/long-highlight-1080p.mp4" },
      { label: "720p",  url: "assets/videos/long-highlight.mp4" },
      { label: "480p",  url: "assets/videos/long-highlight-480p.mp4" }
    ],
    description:
      "Curated highlight reel showcasing commercial spots, campus campaigns, live events, and storytelling edits."
  },

  // --------------------------------------------------------------------------
  // 1. LONG-FORM VIDEO EDITING (16:9 Widescreen — Confirm Video 1 + BL 1 + Highlights)
  // Categories: Commercial, Real Estate, Event, Documentary, Corporate, Promotion
  // --------------------------------------------------------------------------
  videos: [
    // --- COMMERCIAL ---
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
      qualities: [
        { label: "1080p", url: "assets/videos/long-bus-tvc-1080p.mp4" },
        { label: "720p",  url: "assets/videos/long-bus-tvc.mp4" },
        { label: "480p",  url: "assets/videos/long-bus-tvc-480p.mp4" }
      ],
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
      qualities: [
        { label: "1080p", url: "assets/videos/long-brand-tvc-1080p.mp4" },
        { label: "720p",  url: "assets/videos/long-brand-tvc.mp4" },
        { label: "480p",  url: "assets/videos/long-brand-tvc-480p.mp4" }
      ],
      summary:
        "Full promotional television commercial built for clear storytelling, crisp motion titles, and polished broadcast audio."
    },
    {
      id: "cv1-01",
      title: "Executive Brand Commercial",
      client: "Commercial Film",
      category: "Commercial",
      duration: "01:15",
      year: "2025",
      role: "Editor · Color Grade · Audio Mix",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Commercial Preview",
      thumbnail: "assets/images/thumbs/cv1-01.jpg",
      videoUrl: "assets/videos/cv1-01.mp4",
      summary:
        "Polished executive-led commercial spot combining crisp framing, clear messaging, and natural commercial color grading."
    },
    {
      id: "cv1-05",
      title: "Campus Spotlight Commercial",
      client: "Commercial Film",
      category: "Commercial",
      duration: "01:15",
      year: "2025",
      role: "Editor · Color Grade · Sound",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Commercial Preview",
      thumbnail: "assets/images/thumbs/cv1-05.jpg",
      videoUrl: "assets/videos/cv1-05.mp4",
      summary:
        "Character-driven campus commercial cut with smooth pacing, clean dialogue mix, and bright broadcast polish."
    },
    {
      id: "cv1-12",
      title: "New Campus Launch Spot",
      client: "Commercial Film",
      category: "Commercial",
      duration: "00:21",
      year: "2025",
      role: "Motion Titles · Edit · Grade",
      tools: "After Effects · Premiere Pro",
      deliverable: "1080p HD · Broadcast Spot",
      thumbnail: "assets/images/thumbs/cv1-12.jpg",
      videoUrl: "assets/videos/cv1-12.mp4",
      summary:
        "High-impact 21-second architectural campus reveal designed for television and digital launch campaigns."
    },
    {
      id: "cv1-02",
      title: "Construction Progress Commercial",
      client: "Facility Film",
      category: "Commercial",
      duration: "00:34",
      year: "2025",
      role: "Videographer · Edit · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Progress Cut",
      thumbnail: "assets/images/thumbs/cv1-02.jpg",
      videoUrl: "assets/videos/cv1-02.mp4",
      summary:
        "Dynamic site-progress showcase highlighting active build milestones with crisp daylight grading."
    },

    // --- REAL ESTATE ---
    {
      id: "bl1-01",
      title: "Chnerm Villa Highlight",
      client: "Real Estate",
      category: "Real Estate",
      duration: "00:53",
      year: "2025",
      role: "Videographer · Editor · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Property Highlight",
      thumbnail: "assets/images/thumbs/bl1-01.jpg",
      videoUrl: "assets/videos/bl1-01.mp4",
      summary:
        "Warm architectural villa highlight showcasing living room daylight, spatial flow, and refined interior finishes."
    },
    {
      id: "bl1-02",
      title: "Chnerm Villa Interior Tour",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Gimbal Camera · Edit · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-02.jpg",
      videoUrl: "assets/videos/bl1-02.mp4",
      qualities: [
        { label: "1080p", url: "assets/videos/bl1-02-1080p.mp4" },
        { label: "720p",  url: "assets/videos/bl1-02.mp4" },
        { label: "480p",  url: "assets/videos/bl1-02-480p.mp4" }
      ],
      summary:
        "Smooth widescreen villa walkthrough guiding viewers from grand foyer through furnished modern living areas."
    },
    {
      id: "bl1-04",
      title: "Construction Progress Voice-Over",
      client: "Real Estate Development",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Aerial Edit · Voice-Over Mix · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Progress Update",
      thumbnail: "assets/images/thumbs/bl1-04.jpg",
      videoUrl: "assets/videos/bl1-04.mp4",
      summary:
        "Drone-led construction progress film paired with crisp voice-over narration documenting build milestones."
    },
    {
      id: "bl1-08",
      title: "Family Connection Home Film",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Story Edit · Music Sync · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Lifestyle Preview",
      thumbnail: "assets/images/thumbs/bl1-08.jpg",
      videoUrl: "assets/videos/bl1-08.mp4",
      summary:
        "Contemporary residential exterior and family lifestyle edit highlighting modern facade design."
    },
    {
      id: "bl1-10",
      title: "Kethya Villa Highlight",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Editor · Detail Pacing · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Property Highlight",
      thumbnail: "assets/images/thumbs/bl1-10.jpg",
      videoUrl: "assets/videos/bl1-10.mp4",
      summary:
        "Clean editorial villa showcase emphasizing interior decor details, glass reflections, and calm music pacing."
    },
    {
      id: "bl1-11",
      title: "Kethya Villa Lifestyle Film",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Videographer · Editor · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-11.jpg",
      videoUrl: "assets/videos/bl1-11.mp4",
      summary:
        "Open-plan residential lifestyle film highlighting bright living spaces, warm accents, and welcoming movement."
    },
    {
      id: "bl1-13",
      title: "Twin Villa Highlight",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:07",
      year: "2025",
      role: "Editor · Color Grade · Audio",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Property Highlight",
      thumbnail: "assets/images/thumbs/bl1-13.jpg",
      videoUrl: "assets/videos/bl1-13.mp4",
      summary:
        "High-resolution twin villa highlight capturing spacious twin layouts with clean architectural color grading."
    },
    {
      id: "bl1-14",
      title: "Chnerm Prestige Showcase",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Edit · Presenter Pacing · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-14.jpg",
      videoUrl: "assets/videos/bl1-14.mp4",
      summary:
        "Guided prestige residence tour balancing presenter energy with sunlit interior reveal shots."
    },
    {
      id: "bl1-15",
      title: "Villa Chnerm Lifestyle Tour",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Videographer · Edit · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-15.jpg",
      videoUrl: "assets/videos/bl1-15.mp4",
      summary:
        "Refined residential lifestyle walkthrough capturing living comfort, design details, and warm ambient light."
    },
    {
      id: "bl1-17",
      title: "Chnerm Prestige Exterior Film",
      client: "Real Estate",
      category: "Real Estate",
      duration: "01:15",
      year: "2025",
      role: "Camera · Edit · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-17.jpg",
      videoUrl: "assets/videos/bl1-17.mp4",
      summary:
        "Exterior architecture and garden courtyard feature filmed in clean daylight with balanced contrast."
    },

    // --- EVENT ---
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
      qualities: [
        { label: "1080p", url: "assets/videos/long-highlight-1080p.mp4" },
        { label: "720p",  url: "assets/videos/long-highlight.mp4" },
        { label: "480p",  url: "assets/videos/long-highlight-480p.mp4" }
      ],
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
      qualities: [
        { label: "1080p", url: "assets/videos/long-waterpark-1080p.mp4" },
        { label: "720p",  url: "assets/videos/long-waterpark.mp4" },
        { label: "480p",  url: "assets/videos/long-waterpark-480p.mp4" }
      ],
      summary:
        "Vibrant outdoor trip highlight filled with high-frame-rate action cuts, upbeat music sync, and punchy summer tones."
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
      id: "cv1-03",
      title: "Cyclo Cultural Event",
      client: "Community Event",
      category: "Event",
      duration: "01:01",
      year: "2025",
      role: "Videographer · Editor · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Event Recap",
      thumbnail: "assets/images/thumbs/cv1-03.jpg",
      videoUrl: "assets/videos/cv1-03.mp4",
      summary:
        "Lively Phnom Penh street event edit capturing the colorful cyclo parade, participant smiles, and upbeat city atmosphere."
    },
    {
      id: "cv1-06",
      title: "Open House Event Highlight",
      client: "Campus Event",
      category: "Event",
      duration: "01:06",
      year: "2025",
      role: "Editor · Music Sync · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Event Recap",
      thumbnail: "assets/images/thumbs/cv1-06.jpg",
      videoUrl: "assets/videos/cv1-06.mp4",
      summary:
        "Energetic open house recap highlighting campus tours, family engagement, and interactive booth activities."
    },
    {
      id: "cv1-07",
      title: "Open House Seminar Event",
      client: "Event Coverage",
      category: "Event",
      duration: "01:15",
      year: "2025",
      role: "Editor · Titles · Audio Mix",
      tools: "Premiere Pro · After Effects",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-07.jpg",
      videoUrl: "assets/videos/cv1-07.mp4",
      summary:
        "Fast-moving seminar highlight blending host introductions, speaker clips, and attendee moments."
    },
    {
      id: "cv1-08",
      title: "Spelling Bee Finals",
      client: "Academic Competition",
      category: "Event",
      duration: "01:15",
      year: "2025",
      role: "Multi-Cam Edit · Lower Thirds · Audio",
      tools: "Premiere Pro · After Effects",
      deliverable: "4K UHD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-08.jpg",
      videoUrl: "assets/videos/cv1-08.mp4",
      summary:
        "Competition highlight reel featuring custom contestant lower thirds, clear stage audio, and suspenseful pacing."
    },
    {
      id: "cv1-22",
      title: "Spelling Bee Competition",
      client: "Academic Event",
      category: "Event",
      duration: "00:47",
      year: "2025",
      role: "Editor · Audio Cleanup · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Recap Cut",
      thumbnail: "assets/images/thumbs/cv1-22.jpg",
      videoUrl: "assets/videos/cv1-22.mp4",
      summary:
        "Concise event highlight capturing student stage confidence and supportive audience energy."
    },
    {
      id: "cv1-13",
      title: "Campus Football Match",
      client: "Sports Event",
      category: "Event",
      duration: "01:08",
      year: "2025",
      role: "Sports Camera · Fast-Cut Edit",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Match Recap",
      thumbnail: "assets/images/thumbs/cv1-13.jpg",
      videoUrl: "assets/videos/cv1-13.mp4",
      summary:
        "Upbeat sports recap capturing team walkouts, match action, and sidelines energy with punchy beat cuts."
    },
    {
      id: "cv1-17",
      title: "Football Tournament Update",
      client: "Sports Coverage",
      category: "Event",
      duration: "01:08",
      year: "2025",
      role: "Editor · Action Pacing · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Update Cut",
      thumbnail: "assets/images/thumbs/cv1-17.jpg",
      videoUrl: "assets/videos/cv1-17.mp4",
      summary:
        "Updated match highlight reel delivering fast-paced game moments ready for social sharing."
    },
    {
      id: "cv1-14",
      title: "Graduation Celebration",
      client: "Ceremony Event",
      category: "Event",
      duration: "01:15",
      year: "2025",
      role: "Event Editor · Sound · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-14.jpg",
      videoUrl: "assets/videos/cv1-14.mp4",
      summary:
        "Warm celebration recap covering event hospitality, smiling families, and ceremony milestones."
    },
    {
      id: "cv1-15",
      title: "CIMB Unity Charity Marathon",
      client: "Charity Sports Event",
      category: "Event",
      duration: "00:49",
      year: "2025",
      role: "Event Videographer · Editor · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Event Promo",
      thumbnail: "assets/images/thumbs/cv1-15.jpg",
      videoUrl: "assets/videos/cv1-15.mp4",
      summary:
        "High-energy charity run feature edited to rally community participation and capture race-day spirit."
    },
    {
      id: "cv1-26",
      title: "Khmer New Year Celebration",
      client: "Cultural Event",
      category: "Event",
      duration: "01:15",
      year: "2025",
      role: "Event Edit · Cultural Titles · Grade",
      tools: "Premiere Pro · After Effects",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-26.jpg",
      videoUrl: "assets/videos/cv1-26.mp4",
      summary:
        "Festive Khmer New Year celebration coverage highlighting traditional activities, games, and joyful group moments."
    },

    {
      id: "bl1-05",
      title: "Orienda Launch Event",
      client: "Real Estate Event",
      category: "Event",
      duration: "01:05",
      year: "2025",
      role: "Event Editor · Music Sync · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Event Recap",
      thumbnail: "assets/images/thumbs/bl1-05.jpg",
      videoUrl: "assets/videos/bl1-05.mp4",
      summary:
        "High-energy partnership and sales launch event recap featuring guest interactions and celebration moments."
    },
    {
      id: "bl1-06",
      title: "Grand Ribbon-Cutting Event",
      client: "Launch Event",
      category: "Event",
      duration: "01:15",
      year: "2025",
      role: "Multi-Cam Editor · Audio · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-06.jpg",
      videoUrl: "assets/videos/bl1-06.mp4",
      summary:
        "Full grand opening ceremony recap covering the ribbon cutting, executive addresses, and venue walkthroughs."
    },
    {
      id: "bl1-07",
      title: "Property Exhibition Event",
      client: "Brand Exhibition",
      category: "Event",
      duration: "01:15",
      year: "2025",
      role: "Videographer · Editor · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Event Recap",
      thumbnail: "assets/images/thumbs/bl1-07.jpg",
      videoUrl: "assets/videos/bl1-07.mp4",
      summary:
        "Exhibition floor highlight capturing guest consultations, booth presentations, and lively event atmosphere."
    },

    // --- DOCUMENTARY ---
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
      qualities: [
        { label: "1080p", url: "assets/videos/long-kampong-som-1080p.mp4" },
        { label: "720p",  url: "assets/videos/long-kampong-som.mp4" },
        { label: "480p",  url: "assets/videos/long-kampong-som-480p.mp4" }
      ],
      summary:
        "Coastal expedition film capturing travel moments, group activities, and warm natural daylight across Kampong Som."
    },
    {
      id: "long-interview",
      title: "Parent Testimonial Interview",
      client: "Documentary Interview",
      category: "Documentary",
      duration: "01:30",
      year: "2025",
      role: "Story Cut · B-Roll Assembly · Audio Cleanup",
      tools: "Premiere Pro · Audition",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/long-interview.jpg",
      videoUrl: "assets/videos/long-interview.mp4",
      summary:
        "Warm, authentic interview piece balancing clean dialogue mixing with supportive B-roll storytelling."
    },
    {
      id: "cv1-04",
      title: "Campus Story Feature",
      client: "Brand Documentary",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Story Editor · Color · Audio Mix",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-04.jpg",
      videoUrl: "assets/videos/cv1-04.mp4",
      summary:
        "Atmospheric documentary-style feature showcasing curriculum depth, facilities, and authentic daily moments."
    },
    {
      id: "cv1-10",
      title: "Parent & Teacher Story",
      client: "Interview Documentary",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Interview Edit · Subtitles · Audio",
      tools: "Premiere Pro · Audition",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-10.jpg",
      videoUrl: "assets/videos/cv1-10.mp4",
      summary:
        "Heartfelt parent testimonial framed cleanly with dual-camera pacing, balanced audio, and bilingual subtitles."
    },
    {
      id: "cv1-11",
      title: "Early Years Teacher Profile",
      client: "People Documentary",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Profile Edit · Motion Graphics · Audio",
      tools: "Premiere Pro · After Effects",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-11.jpg",
      videoUrl: "assets/videos/cv1-11.mp4",
      summary:
        "Bright teacher spotlight combining interview storytelling with playful custom title graphics."
    },
    {
      id: "cv1-18",
      title: "Campus Nurse Feature",
      client: "Health & Care Story",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Editor · Audio Mix · Color",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-18.jpg",
      videoUrl: "assets/videos/cv1-18.mp4",
      summary:
        "Informative documentary portrait spotlighting student health, care routines, and friendly wellness support."
    },
    {
      id: "cv1-19",
      title: "Health & Nutrition Story",
      client: "Wellness Feature",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Story Edit · B-Roll · Sound",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-19.jpg",
      videoUrl: "assets/videos/cv1-19.mp4",
      summary:
        "Clean editorial wellness feature teaching nutrition habits with soft bright grading and natural dialogue."
    },
    {
      id: "cv1-20",
      title: "Parent Q&A Feature",
      client: "Community Documentary",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Editor · Audio Cleanup · Grade",
      tools: "Premiere Pro · Audition",
      deliverable: "4K UHD · Preview Cut",
      thumbnail: "assets/images/thumbs/cv1-20.jpg",
      videoUrl: "assets/videos/cv1-20.mp4",
      summary:
        "Q&A style documentary episode answering parent questions with crisp sound and supportive campus footage."
    },

    {
      id: "bl1-03",
      title: "Chnerm Homeowner Interview",
      client: "Real Estate Story",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Interview Edit · Audio Mix · Grade",
      tools: "Premiere Pro · Audition",
      deliverable: "4K UHD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-03.jpg",
      videoUrl: "assets/videos/bl1-03.mp4",
      summary:
        "Warm sit-down family testimonial edited inside their home with clean dialogue and smooth lifestyle B-roll."
    },
    {
      id: "bl1-09",
      title: "Kethya Homeowner Interview",
      client: "Real Estate Story",
      category: "Documentary",
      duration: "01:08",
      year: "2025",
      role: "Story Cut · Audio · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "4K UHD · Interview Recap",
      thumbnail: "assets/images/thumbs/bl1-09.jpg",
      videoUrl: "assets/videos/bl1-09.mp4",
      summary:
        "Candid outdoor homeowner interview capturing genuine reflections framed by garden foliage and warm sunlight."
    },
    {
      id: "bl1-16",
      title: "Villa Kethya Owner Story",
      client: "Real Estate Story",
      category: "Documentary",
      duration: "01:15",
      year: "2025",
      role: "Documentary Edit · Titles · Audio",
      tools: "Premiere Pro · Audition",
      deliverable: "1080p HD · Preview Cut",
      thumbnail: "assets/images/thumbs/bl1-16.jpg",
      videoUrl: "assets/videos/bl1-16.mp4",
      summary:
        "In-depth homeowner perspective documentary blending personal storytelling with residential living visuals."
    },

    // --- CORPORATE ---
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
      qualities: [
        { label: "1080p", url: "assets/videos/long-mou-signing-1080p.mp4" },
        { label: "720p",  url: "assets/videos/long-mou-signing.mp4" },
        { label: "480p",  url: "assets/videos/long-mou-signing-480p.mp4" }
      ],
      summary:
        "Formal executive ceremony edit designed for press, partner announcements, and institutional social channels."
    },
    {
      id: "cv1-16",
      title: "Partnership MOU Recap",
      client: "Corporate Event",
      category: "Corporate",
      duration: "01:02",
      year: "2025",
      role: "Corporate Edit · Titles · Color",
      tools: "Premiere Pro · After Effects",
      deliverable: "1080p HD · Official Recap",
      thumbnail: "assets/images/thumbs/cv1-16.jpg",
      videoUrl: "assets/videos/cv1-16.mp4",
      summary:
        "Refined Memorandum of Understanding recap featuring formal title cards and clean corporate pacing."
    },
    {
      id: "cv1-24",
      title: "Executive MOU Coverage",
      client: "Corporate Partnership",
      category: "Corporate",
      duration: "00:58",
      year: "2025",
      role: "Camera · Edit · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Executive Recap",
      thumbnail: "assets/images/thumbs/cv1-24.jpg",
      videoUrl: "assets/videos/cv1-24.mp4",
      summary:
        "On-location leadership partnership edit capturing formal handshakes, campus walkthroughs, and press moments."
    },

    {
      id: "bl1-12",
      title: "Awards Night Recap",
      client: "Corporate Gala",
      category: "Corporate",
      duration: "01:15",
      year: "2025",
      role: "Event Editor · Motion Titles · Grade",
      tools: "Premiere Pro · After Effects",
      deliverable: "4K UHD · Gala Recap",
      thumbnail: "assets/images/thumbs/bl1-12.jpg",
      videoUrl: "assets/videos/bl1-12.mp4",
      summary:
        "Prestige awards gala highlight capturing red-carpet moments, stage recognition, and winning team celebrations."
    },

    // --- PROMOTION ---
    {
      id: "cv1-21",
      title: "Campus Choice Promotion",
      client: "Enrollment Campaign",
      category: "Promotion",
      duration: "01:15",
      year: "2025",
      role: "Editor · Subtitles · Color Grade",
      tools: "Premiere Pro · After Effects",
      deliverable: "1080p HD · Promo Preview",
      thumbnail: "assets/images/thumbs/cv1-21.jpg",
      videoUrl: "assets/videos/cv1-21.mp4",
      summary:
        "Student-hosted promotional campaign guiding prospective families through campus spaces and programs."
    },
    {
      id: "cv1-09",
      title: "Summer Class Enrollment Promo",
      client: "Seasonal Promotion",
      category: "Promotion",
      duration: "01:15",
      year: "2025",
      role: "Editor · Graphics · Sound",
      tools: "Premiere Pro · After Effects",
      deliverable: "1080p HD · Social Promo",
      thumbnail: "assets/images/thumbs/cv1-09.jpg",
      videoUrl: "assets/videos/cv1-09.mp4",
      summary:
        "Bright, engaging seasonal promo showcasing interactive summer learning activities and enrollment calls-to-action."
    },
    {
      id: "cv1-23",
      title: "Campus Lifestyle Promo",
      client: "Brand Promotion",
      category: "Promotion",
      duration: "00:42",
      year: "2025",
      role: "Videographer · Edit · Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      deliverable: "1080p HD · Digital Promo",
      thumbnail: "assets/images/thumbs/cv1-23.jpg",
      videoUrl: "assets/videos/cv1-23.mp4",
      summary:
        "Upbeat 42-second lifestyle promo shot outdoors with sunlit highlights and crisp modern framing."
    },
    {
      id: "cv1-25",
      title: "Special Enrollment Offer Promo",
      client: "Digital Ad Campaign",
      category: "Promotion",
      duration: "00:52",
      year: "2025",
      role: "Promo Edit · Motion Offers · Audio",
      tools: "After Effects · Premiere Pro",
      deliverable: "1080p HD · Ad Cut",
      thumbnail: "assets/images/thumbs/cv1-25.jpg",
      videoUrl: "assets/videos/cv1-25.mp4",
      summary:
        "Conversion-focused promotional ad combining presenter delivery with bold offer graphics for quick viewer action."
    }
  ],

  // --------------------------------------------------------------------------
  // 2. SHORT-FORM REELS (9:16 Vertical — All vertical videos from BL 1)
  // Categories: Real Estate, Infrastructure, Event, Motion & Review, 3D
  // --------------------------------------------------------------------------
  reels: [
    // --- REAL ESTATE ---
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
      qualities: [
        { label: "1080p", url: "assets/reels/reel-twin-villa-1080p.mp4" },
        { label: "720p",  url: "assets/reels/reel-twin-villa.mp4" },
        { label: "480p",  url: "assets/reels/reel-twin-villa-480p.mp4" }
      ],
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

    // --- INFRASTRUCTURE ---
    {
      id: "reel-drainage-1",
      title: "Drainage System Update",
      client: "Site Engineering",
      category: "Infrastructure",
      duration: "01:05",
      metric: "9:16 Update",
      role: "Site Camera · Edit · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/thumbs/reel-drainage-1.jpg",
      videoUrl: "assets/reels/reel-drainage-1.mp4",
      summary:
        "Vertical progress reel documenting drainage system engineering, trenching, and underground build quality."
    },
    {
      id: "reel-drainage-2",
      title: "Drainage System Overview",
      client: "Site Engineering",
      category: "Infrastructure",
      duration: "01:01",
      metric: "9:16 Reel",
      role: "Editor · Graphics · Sound",
      tools: "Premiere Pro · After Effects",
      thumbnail: "assets/images/thumbs/reel-drainage-2.jpg",
      videoUrl: "assets/reels/reel-drainage-2.mp4",
      summary:
        "Clear vertical explainer showing drainage pipeline installation and development reliability for buyers."
    },
    {
      id: "reel-electric",
      title: "Electrical System Update",
      client: "Site Engineering",
      category: "Infrastructure",
      duration: "01:10",
      metric: "9:16 Update",
      role: "Edit · Callouts · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/thumbs/reel-electric.jpg",
      videoUrl: "assets/reels/reel-electric.mp4",
      summary:
        "Structured vertical site update highlighting underground electrical conduits and utility infrastructure standards."
    },
    {
      id: "reel-water-system",
      title: "Water System Progress",
      client: "Site Engineering",
      category: "Infrastructure",
      duration: "01:10",
      metric: "9:16 Update",
      role: "Videographer · Editor · Sound",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/thumbs/reel-water-system.jpg",
      videoUrl: "assets/reels/reel-water-system.mp4",
      summary:
        "Comprehensive vertical update showcasing water supply installation and utility testing across the development."
    },

    // --- EVENT ---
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
    // --- 3D ---
    {
      id: "reel-newyear-3d",
      title: "New Year 3D Countdown",
      client: "3D Animation",
      category: "3D",
      duration: "00:26",
      metric: "3D Render",
      role: "3D Modeling · Animation · Lighting · Edit",
      tools: "3D Render · After Effects · Premiere Pro",
      thumbnail: "assets/images/thumbs/reel-newyear-3d.jpg",
      videoUrl: "assets/reels/reel-newyear-3d.mp4",
      qualities: [
        { label: "1080p", url: "assets/reels/reel-newyear-3d-1080p.mp4" },
        { label: "720p",  url: "assets/reels/reel-newyear-3d.mp4" },
        { label: "480p",  url: "assets/reels/reel-newyear-3d-480p.mp4" }
      ],
      summary:
        "Full vertical 3D countdown animation featuring a sculpted villa facade, animated fountain, spotlights, and golden 3D typography."
    },
    {
      id: "reel-countdown",
      title: "Event 3D Countdown Teaser",
      client: "Event Launch",
      category: "3D",
      duration: "00:17",
      metric: "3D Teaser",
      role: "3D Motion · Rhythm Cuts · Sound",
      tools: "3D Motion · After Effects · Premiere Pro",
      thumbnail: "assets/images/thumbs/reel-countdown.jpg",
      videoUrl: "assets/reels/reel-countdown.mp4",
      summary:
        "Snappy 17-second vertical 3D countdown teaser engineered for Instagram Reels, TikTok, and Stories."
    },

    // --- MOTION & REVIEW ---
    {
      id: "reel-motion-area",
      title: "Potential Area Motion Map",
      client: "Real Estate Info",
      category: "Motion & Review",
      duration: "01:05",
      metric: "Motion GFX",
      role: "2D/3D Map Animation · Edit",
      tools: "After Effects · Premiere Pro",
      thumbnail: "assets/images/thumbs/reel-motion-area.jpg",
      videoUrl: "assets/reels/reel-motion-area.mp4",
      summary:
        "Animated location-potential explainer combining aerial footage with clean map graphics and callouts."
    },
    {
      id: "reel-project-aek",
      title: "Project Aek Review",
      client: "Property Review",
      category: "Motion & Review",
      duration: "01:09",
      metric: "9:16 Review",
      role: "Presenter Edit · Sound · Color Grade",
      tools: "Premiere Pro · DaVinci Resolve",
      thumbnail: "assets/images/thumbs/reel-project-aek.jpg",
      videoUrl: "assets/reels/reel-project-aek.mp4",
      summary:
        "Engaging vertical property review pairing on-camera walkthrough commentary with crisp visual cutaways."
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
  // 4. COLOR GRADING — REAL CANON C-LOG 3 BEFORE / AFTER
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
        "Converted flat Canon C-Log 3 exterior gimbal footage (4Q5A3821.mov) to balanced commercial Rec.709 — restoring deep navy suit shadows, warm sandstone architecture, natural greenery, and soft cloud highlight roll-off."
    }
  ],

  // --------------------------------------------------------------------------
  // 5. ABOUT, TOOLS & CLIENT WORKFLOW
  // --------------------------------------------------------------------------
  about: {
    headline: "From raw camera cards to finished commercial stories.",
    bio: [
      "I am a Video Editor, Colorist, and Photographer experienced across commercial TVCs, real estate campaigns, corporate events, live concerts, and educational brand storytelling.",
      "Working across professional camera pipelines — including full color grading — I deliver clean, fast-turnaround edits in both 16:9 widescreen and 9:16 vertical social formats."
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve Studio",
      "After Effects",
      "Adobe Lightroom",
      "Adobe Photoshop",
      "Color Grading"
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
        desc: "Live concerts, corporate events, commercial studio campaigns, and outdoor lifestyle photography."
      },
      {
        title: "Color Grading",
        desc: "Color management, shot matching, and custom commercial or filmic looks in DaVinci Resolve."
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
        desc: "Color grading, audio polish, and platform-ready exports for web, broadcast, and social."
      }
    ]
  }
};
