/* ============================================================
   PORTFOLIO CONTENT
   This file is the published source of truth for the website.
   Edit it by hand, or use studio.html and export a new copy.
   ============================================================ */

window.PORTFOLIO_CONTENT = {
  meta: {
    version: 1,
    updated: "2026-12-12"
  },

  profile: {
    name: "Renz Angelo T. Quiriones",
    course: "BS Entertainment and Multimedia Computing",
    courseShort: "BSEMC",
    year: "2nd Year",
    school: "State University of Northern Negros",
    schoolShort: "SUNN",
    location: "Philippines",
    intro:
      "Second-year BSEMC student at the State University of Northern Negros, working across graphite drawing, digital image-making, and interactive media.",
    bio: "Working toward a career in creative technology where drawing, digital image-making, and interactive media come together.",
    photo: "assets/img/profile-renz-quiriones.webp",
    photoAlt:
      "Portrait of Renz Angelo T. Quiriones wearing glasses and a school uniform, with sunglasses resting on his head."
  },

  projects: [
    {
      id: "rise-esports-jersey",
      title: "RISE eSports Jersey",
      category: "Apparel Design",
      tools: "Adobe Photoshop",
      year: "2026",
      description:
        "Apparel design for a competitive eSports team, built around a red and black palette, geometric side panels, a dragon crest, and vertical sleeve lettering. Presented as front and back jersey views.",
      role: "Design and mockup presentation",
      status: "Academic Project",
      image: "assets/img/project-rise-esports-jersey-presentation.webp",
      width: 1080,
      height: 1086,
      alt:
        "Presentation of the red and black RISE eSports jersey showing front and back views, with geometric panels, a dragon graphic, the number 15 on the back, and vertical lettering.",
      aspect: "square",
      link: ""
    },
    {
      id: "discover-quest",
      title: "Discover Quest — Mobile UI",
      category: "UI / UX Design",
      tools: "Figma",
      year: "2026",
      description:
        "Mobile app concept for discovering nearby activities, presented as a Figma board with a welcome screen and a connected set of app screens.",
      role: "UI / UX design and screen layout",
      status: "Concept Project",
      image: "assets/img/project-discover-quest-figma.webp",
      width: 1300,
      height: 768,
      alt:
        "Figma canvas showing the Discover Quest mobile app interface, with a red-to-violet welcome screen and a system of smaller app screens.",
      aspect: "landscape",
      link: ""
    },
    {
      id: "love-you-forever",
      title: "Love You Forever — Double Exposure",
      category: "Digital Imaging",
      tools: "Adobe Photoshop",
      year: "2026",
      description:
        "Double-exposure composite that blends a profile portrait with a sunset landscape and the silhouettes of a couple holding hands.",
      role: "Digital imaging and compositing",
      status: "Academic Project",
      image: "assets/img/project-love-you-forever.webp",
      width: 926,
      height: 1153,
      alt:
        "Double-exposure digital artwork of a woman in profile blended with a sunset landscape and the silhouettes of a couple holding hands.",
      aspect: "portrait",
      link: ""
    },
    {
      id: "platformer",
      title: "Platformer — 2D Game",
      category: "Game Development",
      tools: "Python, Pygame",
      year: "2026",
      description:
        "A 2D platformer prototype with a pixel-art mountain title screen and Start, Credits, and Quit navigation.",
      role: "Game design and programming",
      status: "Academic Project",
      image: "assets/img/project-platformer-pygame.webp",
      width: 896,
      height: 535,
      alt:
        "Platformer game title screen built with Pygame, showing a pixel-art mountain landscape with Start, Credits, and Quit buttons.",
      aspect: "wide",
      link: ""
    }
  ],

  artworks: [
    {
      id: "family-portrait",
      title: "Family Portrait",
      category: "Traditional Drawing",
      medium: "Graphite on paper",
      year: "2026",
      description:
        "Graphite study of a mother, father, and young boy posed in front of a wall with large outlined letters, built through layered shading and soft contrast.",
      image: "assets/img/artwork-family-portrait.webp",
      width: 1036,
      height: 1496,
      alt:
        "Graphite portrait of a family of three — a mother, father, and young boy — posed in front of a wall with large outlined letters."
    },
    {
      id: "self-portrait",
      title: "Self-Portrait",
      category: "Portrait",
      medium: "Graphite on paper",
      year: "2026",
      description:
        "Graphite self-portrait with one hand raised over the mouth, framed by coloured pencils arranged around the paper.",
      image: "assets/img/artwork-self-portrait.webp",
      width: 864,
      height: 1162,
      alt:
        "Graphite self-portrait of a young man with glasses and a hand over his mouth, surrounded by coloured pencils arranged around the paper."
    },
    {
      id: "split-portrait-study",
      title: "Split Portrait Study",
      category: "Mixed Media",
      medium: "Graphite and coloured pencil on paper",
      year: "2026",
      description:
        "Mixed-media study split down the middle, pairing a graphite profile with a coloured-pencil composition of a flower, rainbow, and music notes.",
      image: "assets/img/artwork-split-portrait.webp",
      width: 1172,
      height: 1800,
      alt:
        "Mixed-media portrait split down the middle: a graphite drawing of a woman on the left, and a vivid coloured-pencil composition with a flower, rainbow, and music notes on the right."
    }
  ],

  skills: {
    disciplines: [
      { id: "graphite", label: "Graphite drawing", note: "Traditional" },
      { id: "coloured-pencil", label: "Coloured pencil", note: "Traditional" },
      { id: "digital-imaging", label: "Digital image-making", note: "Digital" },
      { id: "ui-ux", label: "UI / UX design", note: "Interface" },
      { id: "game-prototyping", label: "Game prototyping", note: "Code" }
    ],
    tools: [
      { id: "photoshop", label: "Adobe Photoshop", note: "Image-making" },
      { id: "figma", label: "Figma", note: "Interface design" },
      { id: "python", label: "Python", note: "Programming" },
      { id: "pygame", label: "Pygame", note: "Game development" },
      { id: "vscode", label: "Visual Studio Code", note: "Code editor" }
    ]
  },

  contact: {
    email: "renzangeloquirione@gmail.com",
    note: "",
    links: []
  }
};
