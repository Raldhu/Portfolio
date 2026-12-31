import crashLens from "@/assets/projects/crashlens.jpg";
import project1 from "@/assets/projects/project-1.jpg";
import project2 from "@/assets/projects/project-2.png";
import project5 from "@/assets/projects/project-5.png";
import ticketBooker from "@/assets/projects/ticketbooker.svg";
import ticketBookerWeb from "@/assets/projects/ticketbooker-web.jpg";
import whereWasThis from "@/assets/projects/wherewasthis.svg";
import whereWasThisWeb from "@/assets/projects/wherewasthis-web.jpg";
import type {
  Achievement,
  ContactInfo,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
} from "@/types";

export const HERO_CONTENT = `I am a dedicated Android developer passionate about crafting clean and efficient solutions. Since August 2024, I’ve been building music, radio and video apps at AppSmartz using Kotlin and Java, with ExoPlayer, Room and Android Automotive OS. My own projects span Jetpack Compose, Python, FastAPI, Ktor, React and Node.js, along with AI features like semantic search, RAG and local LLMs. Whether it's crafting intuitive mobile interfaces or optimizing backend systems, I strive to deliver seamless, scalable, and impactful solutions that align with both user expectations and business goals.`;

export const ABOUT_TEXT = ` Hello! I'm Yatin, a versatile software engineer. My journey into coding began with a fascination for building functional and aesthetically pleasing websites. Over the years, I've honed my skills in languages like Java, Kotlin, JavaScript, C++ and SQL, alongside frameworks such as React, Redux, and Node.js.

I thrive on solving complex problems and am passionate about creating seamless user experiences. Whether it's designing responsive interfaces or optimizing database structures, I approach each project with meticulous attention to detail and a focus on scalability and performance.

Beyond coding, I value collaboration and continuous learning. I enjoy staying updated with industry trends and technologies to incorporate the latest innovations into my work. My goal is to leverage my expertise to contribute to impactful projects that make a difference.

Let's connect and discuss how we can bring your ideas to life with innovative and efficient solutions!`;

export const SKILLS: SkillGroup[] = [
  {
    group: "Android",
    skills: [
      "Kotlin",
      "Java",
      "Jetpack Compose",
      "MVVM",
      "Coroutines / StateFlow",
      "ExoPlayer / Media3",
      "SceneView / Filament (3D)",
      "Foreground Services",
      "Room",
      "Firebase (Auth, FCM, Analytics)",
      "AdMob & Ad Mediation",
      "Google Play Billing",
      "Android Automotive OS",
      "Crash & ANR Analysis",
      "Android Library (SDK) Development",
      "Android Studio",
    ],
  },
  {
    group: "AI / LLM",
    skills: [
      "RAG",
      "Embeddings",
      "Vector Search (pgvector)",
      "Hybrid Retrieval & Reranking",
      "Whisper",
      "Ollama / Local LLMs",
      "ONNX Runtime",
      "Prompt Engineering",
      "MCP Servers",
      "Tool Calling",
    ],
  },
  {
    group: "Web & Backend",
    skills: [
      "Python",
      "FastAPI",
      "Ktor",
      "REST APIs",
      "WebSockets",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Redux Toolkit",
      "TanStack Query",
      "Three.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "SQL",
      "SQLite",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    group: "Core & Tools",
    skills: [
      "C/C++",
      "Data Structures & Algorithms",
      "Low-Level Design",
      "Unit Testing",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
      "Git",
      "Postman",
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    icon: "award",
    title: "Employee of the Quarter",
    detail: "Android Developer, AppSmartz, Apr - Jun 2025",
  },
  {
    icon: "leetcode",
    title: "1200+ LeetCode problems solved",
    detail: "Data structures and algorithms.",
    link: "https://leetcode.com/u/RALDHU/",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    year: "August 2024 - Present",
    location: "Mohali, India",
    role: "Android Developer",
    company: "AppSmartz",
    projects: [
      {
        app: "unmix",
        name: "unMix (Music & Audio Editing App)",
        year: "Sep 2024 - Jan 2025, Mar 2026 - Present",
        featured: true,
        playstore: "https://play.google.com/store/apps/details?id=com.vocalremover.unmix",
        downloads: "5M+",
        technologies: ["Google Play Billing", "RU Store", "Ad Mediation", "Meta Ads"],
        description: [
          "Reduced the ANR rate from 0.78% to 0.27% (a 65% drop) by fixing critical crashes and main-thread bottlenecks.",
          "Added Musycraft, a section that generates a short music clip from the user's prompt and chosen style.",
          "Shipped new audio features: amplify, trim, denoise and sample rate.",
          "Moved purchases to subscriptions across Google Play and RU Store.",
          "Added a Karaoke section for singing along to songs.",
          "Integrated Google and Meta ads through mediation.",
        ],
      },
      {
        app: "radio",
        playstore: "https://play.google.com/store/apps/details?id=com.radio.fmradio",
        name: "Radio FM Automotive",
        year: "Jan 2025 - Present",
        technologies: ["Android Automotive OS", "ExoPlayer"],
        description: [
          "Stabilized an Android Automotive OS media app by resolving 30+ critical bugs, and optimized network calls to reduce network-related crashes by 30%.",
          "Migrated video playback from VXG player to ExoPlayer for improved performance and reliability.",
          "Enhanced metadata handling for podcasts and radio stations to improve OS-driven UI rendering.",
          "Handled real-time list updates using onNotifyChildrenChanged() to ensure favorite stations updated instantly without needing to switch tabs.",
          "Resolved API issues, improving login, favorites syncing, and playback history tracking.",
          "Improved notification handling.",
        ],
      },
      {
        app: "dramaflicks",
        playstore: "https://play.google.com/store/apps/details?id=com.dramasstory.tv",
        downloads: "100K+",
        name: "DramaFlicks (OTT Short-Drama App)",
        year: "Mar 2025 - Mar 2026",
        technologies: ["ExoPlayer", "RecyclerView", "Room", "ViewPager2", "AdMob", "Firebase"],
        description: [
          "Built a Reels-style video feed using an ExoPlayer pool inside a RecyclerView, making playback 50% smoother.",
          "Implemented a custom LayoutManager to create a rotating in/out carousel effect for video transitions.",
          "Added a Room cache for offline support that cut offline load time by 40%.",
          "Enabled App Linking, In-App Purchases (IAP), and social login functionality (Google, Facebook).",
          "Implemented sticky tab layout with ViewPager2 for seamless content navigation.",
          "Integrated Native and Rewarded Ads for monetization using AdMob.",
          "Set up Firebase push notifications for real-time user engagement.",
        ],
      },
      {
        app: "unmix-offline",
        playstore: "https://play.google.com/store/apps/details?id=audio.unmix.ai",
        downloads: "10K+",
        name: "unMix Offline",
        technologies: ["Kotlin", "PyTorch", "TensorFlow", "ExoPlayer"],
        description: [
          "Developed an offline music separation app using TensorFlow and later migrated to PyTorch for better speed and reduced memory footprint.",
          "Built the app from scratch in Kotlin, integrating ExoPlayer for smooth media playback.",
          "Implemented on-device vocal/instrument separation with interactive volume controls.",
          "Enabled background playback with audio focus management for uninterrupted media experience.",
        ],
      },
      {
        app: "recorder",
        playstore: "https://play.google.com/store/apps/details?id=com.ezscreenrecorder",
        downloads: "10M+",
        name: "Screen Recorder",
        technologies: ["MediaProjection", "MediaMuxer"],
        description: [
          "Created a native Android screen recording app with support for both internal and external audio.",
          "Utilized MediaProjection and MediaMuxer APIs for seamless audio-video recording.",
          "Integrated user-selectable audio input options (device audio or microphone).",
        ],
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    year: "Nov 2020 - May 2024",
    role: "Bachelor Of Technology In Electrical Engineering",
    company: "IIT ROPAR",
    score: "GPA: 7.41",
    description: `IIT Ropar has done a splendid job by inculcating the ability in me to learn and build strong foundational knowledge provided by them. "To accomplish great things, we must not only act, but also dream, not only plan, but also believe."- This quote tells a lot about what I have learned at my college. I have become more independent and better disciplined for the world.`,
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    year: "2020",
    role: "Senior Secondary",
    company: "RPS Public School, Rewari",
    description: `Completed My high schooling from RPS, Rewari. This institution assisted me in developing a solid foundation in physics, chemistry, and mathematics, all of which were crucial for my JEE preparation. My favourite subject, mathematics, helped me sharpen my logical reasoning and critical thinking. Also, I secured 94.4% in my CBSE 12th Class examination.`,
    technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  },
  {
    year: "2018",
    role: "Secondary",
    company: "RPS Public School, Rewari",
    description: `Completed My high schooling from RPS, Rewari. It was the first stepping stone in my life wherein I learnt a lot more than just rote learning. Developing hobbies, refining them, learning basic etiquettes, getting skilled at multi tasking, developing social skills were some of the many things that my school equipped me with. Sports and cultural activities were always a part of our lives and helped us get molded into lively person. Also, I secured 94.4% in my CBSE 10th Class examination.`,
    technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "TicketBooker Web - 3D Seat Booking in the Browser",
    githubLink: "https://github.com/Raldhu/TicketBooker/tree/main/web",
    image: ticketBookerWeb,
    description: [
      "Built the web version of TicketBooker in React and TypeScript: turn a 3D stadium, open a stand, see the pitch from your seat, then hold it and pay through a test-mode checkout.",
      "Drew stadiums of up to 25,000 seats with Three.js at about 60 fps on a laptop's built-in graphics, using instanced meshes and drawing only when something changes.",
      "Kept seats live over WebSockets with RTK Query, on the same server and accounts as the Android app, so a seat taken on a phone shows as taken in the browser at once.",
      "Added Google, email and guest sign-in, and QR tickets that open without a connection and can be cancelled or sent to a friend.",
      "Deployed it as a Docker image, with GitHub Actions running unit tests and 19 Playwright browser tests before each release.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Three.js",
      "Redux Toolkit",
      "WebSockets",
      "Tailwind CSS",
      "Firebase Auth",
      "Playwright",
      "Docker",
    ],
    downloadLink: "https://ticketbooker-y7uj.onrender.com/",
  },
  {
    title: "TicketBooker - 3D Stadium Seat Booking",
    githubLink: "https://github.com/Raldhu/TicketBooker",
    image: ticketBooker,
    description: [
      "Built an Android app for booking stadium seats in 3D: fly into any stand, see the pitch from your exact seat, then hold it and pay through a test-mode checkout.",
      "Wrote a Ktor server that pushes seat changes to every phone over WebSockets, with timed, all-or-nothing holds so the same seat can't be sold twice.",
      "Generated the stadium and seat 3D models entirely in Kotlin, and cut the seat refresh interval from 1.2 s to 0.3 s by rebuilding only the block of about 190 seats that changed.",
      "Issued signed QR tickets that work offline and can be cancelled or transferred, plus a staff gate scanner that admits each ticket only once.",
      "Added Firebase sign-in, a tool that imports real stadium layouts from OpenStreetMap, and 114 automated tests.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "SceneView",
      "Ktor",
      "WebSockets",
      "SQLite",
      "Firebase Auth",
    ],
    apkLink: "https://github.com/Raldhu/TicketBooker/releases/latest",
  },
  {
    title: "WhereWasThis - Semantic Search for Audio and Video",
    githubLink: "https://github.com/Raldhu/WhereWasThis",
    image: whereWasThis,
    description: [
      "Built an Android app and Python backend that find the exact second something was said in a recording and jump the player to that sentence.",
      "Created the indexing pipeline: Whisper transcription, multilingual embeddings (100+ languages, including Hindi) and storage in PostgreSQL with pgvector.",
      "Combined vector and full-text search, which ranked the correct moment first 80% of the time and in the top 3 90% of the time, on 20 answerable questions in a hand-labelled test set.",
      "Added question answering with a local LLM that streams its answer with tappable timestamps, and says \"not found\" instead of guessing: a reranker correctly rejected 5 out of 5 off-topic questions.",
      "Runs entirely on local, open-source models, with no cloud APIs or running costs.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Media3",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Whisper",
      "Ollama",
    ],
    apkLink: "https://github.com/Raldhu/WhereWasThis/releases/latest",
  },
  {
    title: "WhereWasThis Web - Online Search and MCP Server",
    githubLink: "https://github.com/Raldhu/WhereWasThis/tree/main/mcp",
    image: whereWasThisWeb,
    description: [
      "Built a web page for WhereWasThis: search by meaning or by exact words, and play the recording from the sentence that matches.",
      "Put a public demo online with three public-domain recordings. It uses ONNX Runtime instead of PyTorch, so it needs about 200 MB of memory and fits a free server.",
      "Cut a search on a tenth of a processor from over 20 seconds to about 5, by preparing sentence vectors in advance and reranking fewer passages.",
      "Wrote an MCP server in TypeScript that lets AI assistants such as Claude search the recordings and answer with exact timestamps.",
      "Kept the assistant's tools read-only, so a mistake can't delete a recording, and tested the server with 13 automated tests.",
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "MCP",
      "JavaScript",
      "Python",
      "FastAPI",
      "ONNX Runtime",
      "PostgreSQL",
      "Docker",
    ],
    downloadLink: "https://wherewasthis.onrender.com/",
  },
  {
    title: "CrashLens - Crash and ANR Reports for Android Apps",
    githubLink: "https://github.com/Raldhu/CrashLens",
    image: crashLens,
    description: [
      "Built a crash and ANR reporting tool from end to end: a Kotlin SDK sends the reports, a Node.js API groups them into issues, and a React dashboard compares each app version with Google Play's limits.",
      "Made the SDK catch both kinds of ANR, those that people wait out and those that close the app, and keep reports while the phone is offline.",
      "Used MongoDB transactions so each report counts exactly once, even when a phone sends it again.",
      "Cut the slowest 1% of requests from 5.7 s to 0.37 s, with 25 senders at once, by letting each app's reports wait in line instead of colliding in the database.",
      "Added alerts for new problems, for resolved ones that come back and for a high ANR rate. The online demo uses generated data.",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TanStack Query",
      "Tailwind CSS",
      "Kotlin",
      "Docker",
    ],
    downloadLink: "https://crashlens-deuq.onrender.com/",
  },
  {
    title: "We-Chat",
    githubLink: "https://github.com/Raldhu/We-Chat",
    image: project5,
    description: [
      "Developed We-Chat using the MERN stack (MongoDB, Express.js, React.js, Node.js), with a responsive UI built with Chakra UI.",
      "Implemented user authentication with JWT and bcrypt, including a secure logout feature.",
      "Added user search functionality to find and add users to chats directly from the database.",
      "Enabled group chat creation and management where the creator becomes the admin, with options to update group names, add/remove users, and allow users to leave the group.",
      "Utilized Socket.io for real-time messaging and notifications, ensuring instant communication and real-time updates for message recipients.",
    ],
    technologies: [
      "JavaScript",
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "ChakraUI",
      "Socket.io",
    ],
    downloadLink: "https://we-chat-tdyc.onrender.com/",
  },
  {
    title: "Cryptonance",
    image: project1,
    description: [
      "Provides real-time data on 100 cryptocurrencies, including price, market cap, and daily changes.",
      "Detailed statistics on XRP, including base/quote currency, rank, volume, markets, and supply.",
      "Optimized for smartphones, ensuring a smooth user experience.",
      "Built with JavaScript, Redux Toolkit for state management, and Ant Design for a sleek UI.",
      "Utilizes Chart.js for dynamic cryptocurrency historical data charts, with data fetched from RapidAPI.",
    ],
    technologies: ["JavaScript", "React", "Redux", "RapidAPI", "Chart.js"],
    downloadLink: "https://cryptonance1.netlify.app/",
  },
  {
    title: "EtherAngel - A CrowdFunding Platform",
    image: project2,
    description: [
      "Developed Ethereum blockchain-based crowdfunding platform using Thirdweb and Metamask integration on the Sepolia Test Network.",
      "Wrote Smart Contracts in Solidity using the Hardhat framework for enhanced security.",
      "This app enables the users to create, view, and donate to blockchain-based crowdfunding campaigns, ensuring direct and transparent participation.",
    ],
    technologies: ["React", "Tailwind CSS", "Solidity"],
    downloadLink: "https://etherangel.netlify.app/",
  },
];

export const CONTACT: ContactInfo = {
  address: "Sector-4, Rewari, Haryana ",
  phoneNo: "+91 89011 84441 ",
  email: "yadavyatin4@gmail.com",
};
