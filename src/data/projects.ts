export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  fullDescription: string;
  role: string;
  duration: string;
  team?: string;
  tools: string[];
  challenge: string;
  solution: string;
  process: {
    title: string;
    content: string;
  }[];
  processImage?: string;
  keyFeatures?: {
    title: string;
    content: string;
    image?: string;
  }[];
  outcomes?: string[];
  accentColor?: string;
  prototypeUrl?: string;
  liveUrl?: string;
  processFlows?: string[];
  storyboarding?: {
    content: string;
    image: string;
  };
  designSystem?: {
    colors: string[];
    components: string[];
    font: string;
  };
  designSystemImage?: string;
  extraSections?: {
    title: string;
    content?: string;
    image?: string;
    darkBg?: boolean;
  }[];
}

export const projects: Project[] = [
  {
    id: "stratox",
    title: "Stratox",
    category: "WEARABLE TECH & INTERFACE DESIGN",
    description: "STRATOX reimagines gym strength training through a human-centered wearable exosuit and smart mirror system. This speculative project addresses common gym frustrations like poor form, safety risks, and lack of guidance for beginners and underrepresented groups.",
    image: "https://deafening-gold-vem03ev2jm.edgeone.app/stratox%20mirror.png",
    fullDescription: "STRATOX reimagines gym strength training through a human-centered wearable exosuit and smart mirror system. This speculative project addresses common gym frustrations like poor form, safety risks, and lack of guidance for beginners and underrepresented groups.",
    role: "UI/UX Designer",
    duration: "1 Month",
    team: "Solo Designer: Homoloy Turung",
    tools: ["Figma", "McKibben Muscles", "BLDC Motors", "IMUs", "Force Sensors"],
    challenge: "Gyms often fail beginners and women due to unsafe form, equipment mismatches, trainer shortages, and environmental issues like staring or slippery clothing. Research with trainers, physiotherapists, and users revealed critical needs for real-time feedback and adaptive support to prevent injuries and improve accessibility.",
    solution: "1. Designed a comprehensive wearable exosuit system using McKibben muscles, BLDC motors, IMUs, force sensors, and joint tracking for real-time form correction and dynamic resistance.\n\n2. Created companion smart mirror interface with touch, voice, gesture, and haptic feedback for guided workouts.\n\n3. Developed user-tested prototypes with features like next-day planning, warm-ups, and minimal UI to reduce cognitive load during motion.\n\n4. Built interactive Figma prototypes showcasing the complete user experience from setup to workout completion.",
    process: [
      {
        title: "User Research & Problem Discovery",
        content: "Conducted interviews with trainers, physiotherapists, and gym users to identify pain points including poor form, safety risks, equipment intimidation, and lack of inclusive environments for women and beginners."
      },
      {
        title: "Biomechanics & Technology Integration",
        content: "Designed the technical architecture combining McKibben muscles for natural movement support, IMU sensors for joint tracking, force sensors for resistance feedback, and BLDC motors for dynamic load adjustment."
      },
      {
        title: "Interface Design & Prototyping",
        content: "Created multi-modal interface system with smart mirror display, haptic feedback, voice commands, and gesture controls. Focused on minimal UI during active movement to reduce cognitive load."
      },
      {
        title: "Iterative Testing & Refinement",
        content: "Evolved prototypes through user testing cycles, adding critical features like next-day workout planning, guided warm-ups, and progressive training based on real user feedback."
      }
    ],
    processImage: "https://good-white-dywgtkcwqq.edgeone.app/stratox%20screens.png",
    keyFeatures: [
      {
        title: "Real-Time Form Correction",
        content: "IMU sensors and joint tracking provide instant feedback on movement quality, preventing injuries and ensuring proper technique through visual, audio, and haptic cues."
      },
      {
        title: "Adaptive Resistance System",
        content: "McKibben muscles and BLDC motors adjust resistance dynamically based on user strength, form quality, and workout goals, creating a personalized training experience."
      },
      {
        title: "Smart Mirror Interface",
        content: "Multi-modal interface combining touch, voice, gesture, and haptic feedback displays workout guidance, form analysis, and progress metrics in a reductive, distraction-free layout."
      },
      {
        title: "Inclusive Design",
        content: "Addresses barriers for beginners and women through guided onboarding, equipment demystification, private training modes, and anti-slip garment integration."
      }
    ],
    outcomes: [
      "Created comprehensive speculative framework for future fitness technology.",
      "Demonstrated innovative approach to injury prevention and accessibility.",
      "Blended biomechanics, AI, and immersive design for inclusive gym experiences.",
      "Portfolio piece showcasing complex systems thinking and human-centered design."
    ],
    accentColor: "#00D1FF",
    prototypeUrl: "https://embed.figma.com/proto/KuojMrVJujwu5Yb11rXmeG/EXOSUIT?node-id=5-2279&p=f&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A2279&embed-host=share"
  },
  {
    id: "hoychoy-cafe",
    title: "Hoychoy Cafe",
    category: "FOOD DELIVERY APP",
    description: "Digital-first food service platform designed for the unique needs of a small town in Assam. It streamlines the ordering process, offers personalized meal plans, and supports local farmers by sourcing ingredients directly.",
    image: "https://yabbering-beige-cutnbe7aqp.edgeone.app/hoychoy%20mockup%203%20screen.png",
    fullDescription: "Hoychoy Cafe is a digital-first food service platform designed for the unique needs of a small town in Assam. It streamlines the ordering process, offers personalized meal plans, and supports local farmers by sourcing ingredients directly.",
    role: "Lead Designer & Developer",
    duration: "4 Months",
    team: "Solo Designer: Homoloy Turung",
    tools: ["Figma", "React Native", "Firebase", "Node.js"],
    challenge: "Establishing a digital-first cafe in a small town setting, where no delivery platforms existed, required creating a robust, standalone design system. This system was designed to optimize reach, reflecting the brand's local-first status.",
    solution: "1. Developed a digital-first ordering platform with both mobile and web interfaces.\n\n2. Built a custom-built POS (Point of Sale) system for the cafe staff to manage orders.\n\n3. Integrated a delivery tracking system tailored for local street maps.\n\n4. Implemented a real-time inventory management system for the kitchen.\n\n5. Built interactive Figma prototypes showcasing the complete user experience from ordering to delivery.",
    process: [
      {
        title: "User Mapping",
        content: "Mapped the daily routines of local office workers and students to understand their peak hunger times and dietary preferences."
      },
      {
        title: "Information Architecture",
        content: "Simplified the menu structure to reduce cognitive load, focusing on 'Quick Order' options for frequent users."
      },
      {
        title: "Testing",
        content: "Ran a 2-week beta test with 50 local users, iterating on the checkout flow based on observed drop-off points."
      }
    ],
    processFlows: ["Discover", "Research", "UX Flow", "UI Design", "Development", "Mockups", "Feature Integration", "Testing & Refinement", "MVP", "Launch"],
    storyboarding: {
      content: "The user journey was mapped through detailed storyboarding. This helped identify friction points and ensure the Hoychoy Cafe experience felt personal and efficient. The visual narrative guided the interface decisions, ensuring a seamless journey from craving to delivery.",
      image: "https://medical-orange-gycjic8ct1.edgeone.app/storybo.png"
    },
    keyFeatures: [
      {
        title: "Digital-First Ordering Platform",
        content: "A mobile-first ordering system designed for ease of use and speed."
      },
      {
        title: "Bold Visual Identity",
        content: "High contrast design system that reflects the vibrant cafe culture."
      },
      {
        title: "Home Delivery & Reservations",
        content: "Integrated delivery tracking and table reservation system."
      },
      {
        title: "Comprehensive Admin Dashboard",
        content: "Order tracking, sales reporting, and inventory management for the cafe staff."
      }
    ],
    designSystem: {
      colors: ["#000000", "#808080", "#FFFFFF", "#FFD700"],
      components: ["Cards", "Buttons", "Inputs", "Icons", "Toggles"],
      font: "Inter"
    },
    processImage: "https://yabbering-beige-cutnbe7aqp.edgeone.app/hoychoy%20mockup%203%20screen.png",
    outcomes: [
      "Launched digital-first cafe in a small town.",
      "Streamlined ordering process for both customers and staff.",
      "Created a strong brand identity that resonates with the local community.",
      "Established a strong digital presence for the cafe."
    ],
    accentColor: "#FFD700",
    liveUrl: "https://www.hoychoycafe.com/",
    extraSections: [
      {
        title: "Information Architecture",
        content: "The Hoychoy Cafe platform is built on a streamlined single-page architecture designed for maximum efficiency. Users can enter via Table QR codes or social media links, leading directly to a unified menu. The flow integrates real-time interactions like category filtering and search, a slide-out cart for quick adjustments, and a comprehensive checkout process that handles delivery details and kitchen notes. Post-checkout, the system triggers UPI deep links for payment and automated alerts via Telegram and WhatsApp for order confirmation.",
        image: "https://skilled-gray-fmspvi1n87.edgeone.app/ia%20hoychoy.png"
      }
    ]
  },
  {
    id: "swarashiya",
    title: "Swarashiya",
    category: "MUSIC STREAMING PLATFORM",
    description: "Swarashiya is a concept music streaming platform designed exclusively for regional music lovers across India.",
    image: "https://associated-amaranth-ztwh5cc8b5.edgeone.app/MOCKUP%20SWARASHIYA.png",
    fullDescription: "Swarashiya is a concept music streaming platform designed exclusively for regional music lovers across India. The platform creates a dedicated ecosystem where users can discover, enjoy, and support music from Assamese, Bengali, Marathi, and other Indian regional languages—genres often underrepresented on mainstream platforms.",
    role: "Lead Designer & Design Lead",
    duration: "5 Months",
    team: "Solo Designer: Homoloy Turung",
    tools: ["Figma", "Protopie", "Adobe Illustrator"],
    challenge: "Regional music listeners and artists face persistent challenges: limited availability and weak discoverability of regional music on mainstream platforms; lack of cultural context and storytelling around regional songs; and local emerging artists struggling with reach, visibility and fair representation. These gaps result in fragmented listening experiences for users and reduced opportunities for regional creators.",
    solution: "A multi-faceted platform featuring a Regional Music Explorer for discovery based on cultural themes, a Real-Time Lyrics Translation tool to bridge language gaps, and a dedicated Artist Collaboration Space for emerging creators to share their stories and connect directly with their community.",
    process: [
      {
        title: "User Research & Insights",
        content: "Conducted deep-dive research into regional music consumption habits and the specific needs of local artists across different Indian states."
      },
      {
        title: "Design Goals & Strategy",
        content: "Defined a strategy focused on cultural pride, accessibility, and narrative-driven discovery to differentiate from global streaming giants."
      },
      {
        title: "Feature Ideation & Development",
        content: "Developed unique features like the 'Cultural Hub' and 'Artist Stories' to foster a deeper connection between listeners and regional heritage."
      },
      {
        title: "Visual Design & Typography",
        content: "Created a modern design system using rich visual graphics, bold accents, and high-contrast typography that celebrates regional aesthetics."
      }
    ],
    processImage: "https://associated-amaranth-ztwh5cc8b5.edgeone.app/MOCKUP%20SWARASHIYA.png",
    keyFeatures: [
      {
        title: "Artist Stories & Community Space",
        content: "Shifts artists from \"content\" to cultural storytellers through dedicated artist profiles, journey narratives, community-driven playlists, and direct support mechanisms.",
        image: "https://unexpected-emerald-niu1paiery.edgeone.app/artist.png"
      },
      {
        title: "Real-Time Lyric Translations",
        content: "Breaks linguistic barriers by providing real-time translations of regional lyrics, allowing listeners to connect with the poetry and meaning of songs from different cultures.",
        image: "https://unusual-coffee-2ufpdjrqof.edgeone.app/lyric.png"
      },
      {
        title: "Regional Music Explorer",
        content: "A discovery engine that prioritizes cultural context over generic genres, helping users explore the rich musical heritage of specific Indian regions.",
        image: "https://continental-red-riwgeuuuqi.edgeone.app/regional.png"
      }
    ],
    outcomes: [
      "Evoked cultural pride and connection through regional music.",
      "Empowered regional communities and music lovers through a dedicated platform.",
      "Enhanced discoverability for local and emerging artists often overlooked by mainstream platforms.",
      "Fostered cross-cultural understanding across Indian regional music.",
      "Designed with accessibility and inclusivity: high-contrast text, language-first navigation, and simple patterns for all ages."
    ],
    accentColor: "#FF6321"
  },
  {
    id: "udemy-reimagined",
    title: "Reimagining Udemy: Through Human-Centered Design",
    category: "UI/UX CASE STUDY",
    description: "This UI/UX case study reimagines the Udemy mobile app using human-centered design to address learner engagement issues and usability frictions.",
    image: "https://due-beige-r2uo025sya.edgeone.app/frame%20final%20udemy_page-0001.jpg",
    fullDescription: "This UI/UX case study reimagines the Udemy mobile app using human-centered design to address learner engagement issues and usability frictions. The project focuses on enhancing the learning experience by simplifying navigation, improving course discovery, and fostering deeper engagement through personalized learning paths and interactive elements.",
    role: "UI/UX Designer & Researcher",
    duration: "3 Months",
    team: "Solo Designer: Homoloy Turung",
    tools: ["Figma", "Miro", "Google Forms", "Maze"],
    challenge: "Udemy's mobile app often feels cluttered, making it difficult for learners to stay motivated and find relevant content. High drop-off rates and friction in accessing course materials were identified as key pain points during initial research.",
    solution: "1. Redesigned the home screen to prioritize personalized recommendations and current progress.\n\n2. Streamlined the course player interface for better focus and easier access to resources.\n\n3. Introduced a \"Learning Streaks\" and \"Goal Setting\" feature to boost long-term engagement.\n\n4. Improved the search and filter system to help users find high-quality courses faster.",
    process: [
      {
        title: "User Research & Problem Discovery",
        content: "Conducted surveys and interviews to understand learner motivations and frustrations, creating detailed personas to guide design decisions."
      },
      {
        title: "Thumb Zone Analysis",
        content: "Analyzed the app's interactive elements against ergonomic thumb zones to identify areas of high friction and physical strain."
      },
      {
        title: "Wireframing & Prototyping",
        content: "Developed a clean, modern aesthetic that aligns with Udemy's brand while improving readability and accessibility across all screens."
      },
      {
        title: "NASA TLX Usability Testing",
        content: "Tested high-fidelity prototypes using the NASA Task Load Index to measure cognitive load and refine the experience based on quantitative feedback."
      }
    ],
    processImage: "https://due-beige-r2uo025sya.edgeone.app/frame%20final%20udemy_page-0001.jpg",
    processFlows: ["Empathize", "Define", "Ideate", "Prototype", "Test", "Iterate"],
    keyFeatures: [
      {
        title: "Expanded Thumb Zones",
        content: "Interactive elements were repositioned to be within easy reach of the thumb, reducing physical strain and improving one-handed usability."
      },
      {
        title: "Optimized Content Hierarchy",
        content: "Information was restructured to prioritize the most important tasks, reducing visual clutter and cognitive load."
      },
      {
        title: "Progress Focused Interface",
        content: "A tailored home screen that highlights ongoing courses, upcoming goals, and smart recommendations based on interests."
      },
      {
        title: "Reduced Cognitive Load",
        content: "A distraction-free learning environment with easy access to notes, resources, and Q&A without leaving the video."
      }
    ],
    extraSections: [
      {
        title: "Original Udemy Interface",
        content: "The original interface was analyzed to identify key pain points, including cluttered navigation and poor accessibility.",
        image: "https://typical-gray-cvfcyiwdfl.edgeone.app/udemy%20old2.png"
      },
      {
        title: "Thumb Zone Analysis: The Problem",
        content: "Initial testing revealed that many critical interactive elements were placed in the 'Hard to Reach' zone, leading to user frustration.",
        image: "https://related-orange-gfmwwb1xso.edgeone.app/old%20thumb%20zone.png"
      },
      {
        title: "NASA TLX Usability Testing Results",
        content: "Quantitative data showed a significant reduction in mental demand and frustration levels after the redesign.",
        image: "https://magnificent-harlequin-hh7tcji2fw.edgeone.app/nasa%20tlx%20udemy%20app.png"
      },
      {
        title: "Thumb Zone Analysis: The Solution",
        content: "The final design successfully moved all primary actions into the 'Easy to Reach' zone, significantly improving the overall user experience.",
        image: "https://governing-salmon-kknvyre0ec.edgeone.app/new%20thumb%20zone.png"
      }
    ],
    outcomes: [
      "Improved user engagement metrics through gamified learning features.",
      "Reduced friction in the course discovery and enrollment process.",
      "Enhanced accessibility and readability across the mobile interface.",
      "Created a more cohesive and intuitive learning environment."
    ],
    accentColor: "#A435F0"
  }
];
