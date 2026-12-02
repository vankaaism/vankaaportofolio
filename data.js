// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE — all your portfolio content lives here.
//  Empty strings ("") are simply hidden on the page.
//  Search for "TODO" to find what still needs your real data.
// ─────────────────────────────────────────────────────────────

window.PORTFOLIO = {
  name: "Vankaa",
  fullName: "Muchamad Zovanka Al-Maizani",
  tagline: "Philosophy student building at the intersection of psychology, philosophy and AI.",

  // ── Hero ──
  hero: {
    avatar: "img/me.jpg",
    lead: "An aspiring",
    role: "researcher",
    connector: "across",
    accent: "psychology and computation.",
    status: "Open to collaborate",
    ctaText: "Feel free to explore my portfolio and reach out\n— I'd love to connect!",
  },

  // "How I work": the scientific method as I apply it. label = tab text.
  howIWork: [
    {
      label: "Observe",
      title: "Observation and research question",
      text: "I start from an observed pattern in how people learn, connect or make sense of things, and narrow it into a precise, answerable research question with a defined scope.",
    },
    {
      label: "Review",
      title: "Literature review",
      text: "I survey what epistemology, psychology and prior studies already establish, so the work builds on existing evidence and identifies a real gap rather than relying on intuition.",
    },
    {
      label: "Hypothesize",
      title: "Falsifiable hypothesis",
      text: "I state a testable hypothesis, operationalize each variable and decide in advance what result would count as evidence against it.",
    },
    {
      label: "Experiment",
      title: "Method and experiment",
      text: "I build the minimal instrument needed to test it: a Python program, prototype or data pipeline. Calibry, for example, tests calorie formulas derived from the Fitbit Kaggle dataset against my own Garmin data.",
    },
    {
      label: "Conclude",
      title: "Analysis and conclusion",
      text: "I compare the results with the hypothesis, report limitations and possible confounds, and document the process so others can replicate or refute it.",
    },
  ],

  // ── My Expertise ──
  expertise: [
    {
      icon: "code",
      title: "Artificial Intelligence & Software Development",
      sub: "Python · Machine Learning · Data Analysis · Web Development",
      body: "Zovanka applies computational methods to analyze data, solve problems, and build functional digital solutions, with a growing focus on artificial intelligence.",
    },
    {
      icon: "book",
      title: "Research & Scientific Communication",
      sub: "Cognitive Science · Literature Review · Scientific Writing",
      body: "Zovanka examines scientific literature, evaluates empirical evidence, and communicates interdisciplinary insights, particularly in human cognition and artificial intelligence.",
    },
    {
      icon: "clipboard",
      title: "Project & Program Management",
      sub: "Strategic Planning · Stakeholder Management · Leadership",
      body: "Zovanka translates strategic objectives into actionable programs through structured planning, stakeholder engagement, and cross-functional collaboration.",
    },
  ],

  // ── My Work ──
  workIntro:
    "I build small, focused tools that start from a real human question: how people learn, connect and make sense of things. My projects range from Python programs and data experiments to research essays on AI and society. Next, I want to work on language technology for underrepresented languages and on tools informed by how people actually think.",

  featured: {
    label: "Featured Project",
    title: "Tarseekh App",
    description:
      "A daily Quran companion for the Musabaqah Desain Aplikasi Al-Qur'an competition. Features a tajwid reading mode, highlight-to-ask AI tafsir, a recitation tracker, spaced-repetition memorization (SM-2) and daily quests.",
    image: "img/tarseekh-live.png",
    url: "https://tarseekh.vercel.app/",
  },

  categories: [
    "Artificial Intelligence & Software Development",
    "Research & Computational Analysis",
    "Strategy & Social Innovation",
  ],

  projects: [
    {
      title: "Tarseekh",
      libraries: ["React", "Next.js", "Supabase JS", "Google Gen AI SDK"],
      resources: ["Quran.com API v4", "Kemenag RI translation", "Tafsir Al-Muyassar", "Tafsir Ibnu Katsir"],
      category: "Artificial Intelligence & Software Development",
      context: "Educational Technology · Artificial Intelligence · Cognitive Psychology",
      description: "An intelligent Qur’an learning platform integrating thematic exploration, memorization, and structured revision.",
      status: "Completed",
      award: "1st Place – Islamic Youth Festival, STT Terpadu Nurul Fikri",
      url: "https://tarseekh.vercel.app/",
      linkLabel: "Live Project",
      animation: "tarseekh",
    },
    {
      title: "LesTari",
      libraries: ["MediaPipe", "OpenCV", "NumPy", "Three.js", "Kalidokit"],
      resources: ["MediaPipe Pose Landmarker models", "Dance footage"],
      category: "Artificial Intelligence & Software Development",
      context: "Computer Vision · Motion Capture · Cultural Preservation",
      description: "A computer vision project exploring how traditional dance movements can be captured and transformed into digital animation to support cultural preservation.",
      status: "Ongoing",
      url: "https://github.com/vankaaism/motion_capture_humdig",
      animation: "lestari",
    },
    {
      title: "Temu",
      resources: ["Social capital theory"],
      category: "Artificial Intelligence & Software Development",
      context: "Python · Recommendation Systems · Social Capital",
      description: "A Python-based CLI that recommends student organizations based on personal interests and facilitates consent-based member matching, drawing on the concept of social capital.",
      status: "Completed",
      url: "https://github.com/vankaaism/ukmrecommender",
      animation: "temu",
    },
    {
      title: "Matrices in EEG Emotion Recognition",
      resources: ["Wang et al. (2021), Pattern Recognition"],
      category: "Research & Computational Analysis",
      context: "Affective Computing · Linear Algebra · Cognitive Science",
      description: "An analysis of symmetric positive definite (SPD) matrices and their application to EEG-based emotion recognition and cross-subject domain adaptation in Wang et al. (2021).",
      status: "Completed",
      animation: "eeg",
    },
    {
      title: "CalibryCLI",
      libraries: ["Python standard library"],
      resources: ["Fitbit Daily Activity dataset", "Garmin Connect activity data"],
      category: "Research & Computational Analysis",
      context: "Data Science · Statistical Modeling · Wearable Computing",
      description: "A computational experiment investigating energy expenditure estimation through Fitbit dataset analysis and cross-device evaluation using Garmin data.",
      status: "Ongoing",
      url: "https://github.com/vankaaism/colibry",
      animation: "calibry",
    },
    {
      title: "The Right Data Paradox",
      animation: "right-data",
      category: "Research & Computational Analysis",
      context: "Artificial Intelligence · Industrial Analytics · Model Drift",
      description: "An analytical study examining data relevance, model drift, and adaptive artificial intelligence in oil and gas operations.",
    },
    {
      title: "Stoicism in the Digital Age",
      libraries: ["Manim"],
      resources: ["Meditations, translated by George Long", "Ferry Irwandi’s YouTube video and its comments"],
      category: "Research & Computational Analysis",
      context: "Digital Humanities · Computational Text Analysis · Philosophy",
      description: "An investigation into the changing representation of Stoicism in social media discourse through computational text analysis.",
      status: "Ongoing",
      animation: "stoicism",
      findings: {
        summary: "In this case study, the focus shifted from how to act well in Meditations, to accepting others’ reactions in Ferry Irwandi’s video, to questioning the need for approval in an audience comment.",
        metrics: [
          { value: "3,863", label: "Comments in the video export" },
          { value: "401", label: "Comments matched at least one text pattern (10.4%)" },
          { value: "20 of 36", label: "Manually identified interpretations detected by the filter" },
        ],
        indicators: [
          { label: "Preparing for setbacks", count: 90 },
          { label: "Religion and other traditions", count: 87 },
          { label: "Control over responses and judgment", count: 82 },
          { label: "Calm and inner attitude", count: 80 },
          { label: "Questions and criticism", count: 50 },
          { label: "Social validation and digital distance", count: 37 },
          { label: "Character and integrity", count: 8 },
        ],
        note: "Indicators can overlap. The manual audit covered 100 comments. Of the 36 judged to contain an interpretation, the filter missed 16.",
      },
    },
    {
      title: "AI for Regional Languages",
      category: "Strategy & Social Innovation",
      context: "Natural Language Processing · Digital Inclusion · Social Innovation",
      description: "A conceptual proposal exploring how AI for low-resource Indonesian languages could expand access to opportunities in underserved regions.",
      status: "Ongoing",
      animation: "regional-languages",
    },
    {
      title: "Negarawan.id",
      resources: ["Pemimpin.id leadership programs"],
      category: "Strategy & Social Innovation",
      context: "Program Management · Leadership · Strategic Planning",
      description: "Contributions to the planning, management, and execution of leadership programs at Pemimpin.id.",
      award: "Best Program Development Staff",
      animation: "negarawan",
    },
  ],

  // ── Professional Experience ──
  experienceTitle: "Professional Experience",
  // First entry opens by default. logo: "img/x.png" or "" to show `initials`.
  // award: optional { title, text } shown as a highlighted callout.
  experience: [
    {
      role: "Program Management Staff",
      company: "Pemimpin.id",
      type: "Internship",
      period: "Mar 2026 - Jul 2026",
      location: "Indonesia · Hybrid",
      website: "", // TODO: e.g. "pemimpin.id"
      description: "", // TODO: one or two sentences on what you did in the program team
      award: {
        title: "Best Program Development Staff",
        text: "Recognized for outstanding contributions to the development and management of Negarawan.id programs.",
      },
      tags: ["Program Management", "Program Development"],
      logo: "img/pemimpin.jpg",
      initials: "P",
    },
    {
      role: "Practicum Assistant Trainee",
      company: "Enterprise System Engineering Laboratory",
      type: "Internship",
      period: "Feb 2025 - Jun 2025",
      location: "Bandung · On-site",
      website: "", // TODO
      description:
        "Facilitating hands-on learning in ERP, Information Systems, and Decision Analysis to bridge theory with real-world applications.",
      tags: ["Curriculum Design and Adaptation", "Problem-Solving in Complex Teams"], // TODO: + the other 2 skills from LinkedIn
      logo: "img/ensyse.jpg",
      logoFit: "contain", // "contain" adds padding for wide logos; omit to fill the circle
      initials: "ES",
    },
  ],

  // ── Contact ──
  contact: {
    status: "Open to collaborations, research projects and hackathon teams",
    heading: "Working on something at the edge of people and technology?",
    text: "Send me an email or reach out on any of these.",
    email: "vankaaisme@gmail.com",
    // Shown as logos. Known labels: Github, LinkedIn, Instagram, Medium (others fall back to text).
    links: [
      { label: "Github", url: "https://github.com/vankaaism" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/zovanka-maizani/" },
      { label: "Instagram", url: "https://www.instagram.com/vankaaaism._/" },
      { label: "Medium", url: "" }, // TODO
    ],
  },

  // ── Recommendations ── (1–3; layout adapts to how many you have)
  testimonials: [
    {
      quote:
        "I highly recommend Zovanka. As an intern, he demonstrates strong self-leadership and rapid learning agility in response to dynamic project demands. His solid time management makes him a reliable asset to any team.",
      name: "Khusnul Fatonah",
      title: "Impact Strategy, Advisory & Delivery | Education, Innovation & Sustainability",
      photo: "img/khusnul.jpg",
      initials: "KF",
    },
  ],
};
