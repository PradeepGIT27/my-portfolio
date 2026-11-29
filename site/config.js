window.CONFIG = {
  brand: "Portfolio",
  name: "Pradeep Sakthivel",
  greeting: "Hi, I'm",
  firstName: "Pradeep",
  lastName: "Sakthivel",
  role: "Senior Android Engineer",
  status: "Bengaluru / Chennai • Open to Relocation • 60 Days Notice",
  accent: "#ff9a4d",

  // Firebase config & Firestore collections on d-portfolio-12622
  firebase: {
    apiKey: "AIzaSyBRZfeXx1iodsNkUQXZZkMgDDHfKJ_kG-M",
    authDomain: "d-portfolio-12622.firebaseapp.com",
    projectId: "d-portfolio-12622",
    storageBucket: "d-portfolio-12622.firebasestorage.app",
    messagingSenderId: "651638142717",
    appId: "1:651638142717:web:59b05112ac734ad0007094",
    measurementId: "G-JZ7KEDRN4K",
    collections: {
      profile: "profile",
      profileDoc: "main",
      skills: "skills",
      projects: "projects",
      experience: "work_experience",
      education: "education"
    }
  },

  about: {
    eyebrow: "01 — ABOUT ME",
    title: "Architecting mission-critical mobile ecosystems.",
    bio: "Senior Android Engineer with 9+ years of experience architecting high-scale native Android (Kotlin, Jetpack Compose) and cross-platform banking ecosystems. Proven expertise in multi-module Clean Architecture, MVI/MVVM, and reactive concurrency with Coroutines and Flow. Track record of sustaining a 99.9% crash-free session rate across 500K+ active users, engineering production-hardened End-to-End Encryption (E2EE), and driving app performance optimizations to deliver secure, enterprise-grade mobile systems.",
    stats: [
      { value: "9+", label: "Years Experience" },
      { value: "500K+", label: "Active Users" },
      { value: "99.9%", label: "Crash-Free Rate" }
    ]
  },

  skillsEyebrow: "02 — SKILLS",
  skillsTitle: "Engineered for scale, speed & security.",
  skills: [
    { name: "Android", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/android-robot-bot-icon.png?alt=media&token=1144beab-58db-435c-b7bc-f284f5e91f74" },
    { name: "Java", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/java-programming-language-icon.png?alt=media&token=3704eea6-06b5-4eba-b5ed-5b13f4524596" },
    { name: "Kotlin", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/kotlin-programming-language-icon.png?alt=media&token=f5b12e2d-f356-4f29-a6c8-6e7cccb32f2a" },
    { name: "Dart", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/dart-programming-language-icon.png?alt=media&token=c126b7a5-6f4b-4af0-8521-08477b9858d6" },
    { name: "Flutter", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/flutter-icon.png?alt=media&token=3a005b70-ba1d-4875-8d3e-461449fbe046" },
    { name: "Firebase", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/google-firebase-icon.png?alt=media&token=cb6160ce-e4d2-43a4-8129-2c698d23b55f" },
    { name: "Google Maps", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/google-map-icon.png?alt=media&token=87412301-735d-42f2-a97c-403303692b85" },
    { name: "Github", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/github.png?alt=media&token=e564d52a-fdb5-45a7-b4ae-9465957ad727" },
    { name: "Android Studio", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/android-studio-icon.png?alt=media&token=d34fd925-36d5-43a0-a587-d99860b9dfcd" },
    { name: "Xcode", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/xcode.png?alt=media&token=ae890c79-e245-459a-aee0-ea95456db362" },
    { name: "PlayStore", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/google-play-store-icon.png?alt=media&token=3eb0f001-73ac-481d-9822-0c2b5cdd0e8d" },
    { name: "AppStore", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/app-store.png?alt=media&token=e2df39c0-812b-4a7d-9835-01bf792fd85d" },
    { name: "Jetpack Compose", image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/jetpack-compose.png?alt=media&token=4ee56097-9bc3-477c-b633-6567a1b36e44" }
  ],

  workEyebrow: "03 — PROJECTS",
  playStoreImage: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/google-play-store-icon.png?alt=media&token=3eb0f001-73ac-481d-9822-0c2b5cdd0e8d",
  appStoreImage: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/app-store.png?alt=media&token=e2df39c0-812b-4a7d-9835-01bf792fd85d",
  projects: [
    {
      name: "Lulu Money PH",
      over_view: "Architected and shipped an enterprise-grade cross-platform banking ecosystem using Flutter, BLoC state management, and Clean Architecture across Android and iOS. Decoupled business logic from the presentation layer using reactive streams, implemented strict feature-based modularization, and designed a reusable design-system component library to ensure pixel-perfect consistency.",
      project_impact: "Sustained a 99.9% crash-free session rate across 10K+ active users, reduced UI rebuild overhead and frame drops using targeted BLoC selectors, and accelerated cross-platform feature release velocity by 40% through unified code sharing.",
      app_store: "https://apps.apple.com/app/lulu-money-ph/id6471562517",
      play_store: "https://play.google.com/store/apps/details?id=com.bankgenie.wallet.lulu"
    },
    {
      name: "Amret Mobile Banking",
      over_view: "Architected and scaled a mission-critical retail mobile banking suite using native Android (Kotlin), Jetpack Compose, and MVI/MVVM Clean Architecture. Engineered high-reliability core workflows including real-time fund transfers, online account provisioning, loan servicing, bill payments, and biometric authentication over reactive, asynchronous pipelines.",
      project_impact: "Sustained a 99.9% crash-free session rate across 500K+ active users, streamlined core checkout/transaction latency by 28%, and eliminated data tampering vulnerabilities by integrating production-hardened End-to-End Encryption (E2EE) with Android Keystore.",
      app_store: "",
      play_store: "https://play.google.com/store/apps/details?id=com.bank_genie.geniemobile_amret"
    },
    {
      name: "LandbankPay",
      over_view: "Architected and scaled a modular native Android (Kotlin) digital banking ecosystem supporting virtual prepaid card issuance, high-throughput E-Wallet cash-in/out pipelines, and real-time interbank fund transfers. Designed reactive UI flows using Jetpack Compose and decoupled domain layers via Clean Architecture and MVI/MVVM, powered by Kotlin Coroutines and StateFlow for robust asynchronous state synchronization.",
      project_impact: "Maintained a 99.9% crash-free session rate across 100K+ downloads, cut transaction processing latency by 28%, and secured sensitive financial payloads against MITM attacks by engineering zero-vulnerability End-to-End Encryption (E2EE) using Android Keystore and biometric auth.",
      app_store: "",
      play_store: "https://play.google.com/store/apps/details?id=com.bank_genie.geniedigiwallet_landbank"
    },
    {
      name: "Opportunity Ghana Loans",
      over_view: "Architected and delivered a multi-platform banking ecosystem using Flutter, BLoC state management, and Clean Architecture across Android and iOS. Enforced strict separation of concerns across presentation, domain, and data layers, implementing immutable event-state streams and custom UI widget libraries to ensure predictable state propagation and fluid 60 FPS rendering.",
      project_impact: "Sustained a 99.9% crash-free session rate across 10K+ active users, eliminated unnecessary widget rebuilds to reduce UI render latency by 25%, and expedited cross-platform feature deployment speed by 40% through modular boilerplate architectures.",
      app_store: "",
      play_store: "https://play.google.com/store/apps/details?id=com.bankgenie.genieloan.oislcustomer&hl=en_IN"
    }
  ],

  resume: {
    eyebrow: "04 — WORK EXPERIENCE & RESUME",
    file: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/Pradeep%20Sakthivel%20-%20Senior%20Software%20Engineer%20(Android%20%26%20Flutter).pdf?alt=media&token=2cb5f2a7-3024-4c97-a9fc-621693067f20",
    experience: [
      {
        role: "Senior Software Engineer",
        company: "Bank-Genie Pvt Ltd",
        period: "08/2020 – Present",
        location: "Chennai, India"
      },
      {
        role: "Software Development Engineer – Mobile",
        company: "Adhiipa Pvt Ltd",
        period: "10/2019 – 08/2020",
        location: "Bengaluru, India"
      },
      {
        role: "Associate Android Developer",
        company: "Gold Mine Techno Solutions / Cee Deev",
        period: "10/2018 – 09/2019",
        location: "India"
      },
      {
        role: "Junior Android Developer",
        company: "Softence Technologies",
        period: "05/2017 – 03/2018",
        location: "India"
      }
    ],
    education: [
      {
        degree: "B.E. in Computer Science & Engineering",
        school: "Dhanalakshmi Srinivasan Engineering College",
        period: "Graduated"
      }
    ]
  },

  contact: {
    eyebrow: "05 — CONTACT & REFERENCE",
    headlineLine1: "LET'S BUILD SOMETHING",
    headlineLine2: "TOGETHER.",
    email: "pradeep27mobile@gmail.com",
    mobile: "+91 8778018930",
    address: "Cuddalore.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/PradeepGIT27",
        image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/github.png?alt=media&token=e564d52a-fdb5-45a7-b4ae-9465957ad727"
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/pradeep-sakthivel-73a7abb1/",
        image: "https://firebasestorage.googleapis.com/v0/b/d-portfolio-12622.firebasestorage.app/o/linkedin-app-icon.png?alt=media&token=9deeef63-5eab-40b9-8de2-5d7cfe2c0b4f"
      }
    ]
  },

  // Video scroll timeline (calibrated to 22.875s film.mp4):
  // Clip 1 (0.00 - 3.80s):  Turns around to face camera -> Home
  // Clip 2 (3.80 - 7.36s):  Steps forward closer -> About
  // Dip    (7.36 - 7.71s):  Studio spotlight dip + horizontal stage shift
  // Clip 3 (7.71 - 10.80s): Turns & presents open palm right -> Skills
  // Dip    (10.80 - 11.20s):Studio spotlight dip into seated work scene
  // Clip 4 (11.20 - 16.52s):Chair glides in, sits & crosses leg -> Work
  // Clip 5 (16.37 - 19.79s):Stands from chair, draws glowing amber card & dissolves it into embers -> Resume
  // Dip    (19.79 - 20.14s):Studio spotlight dip into farewell wave
  // Clip 6 (20.14 - 22.59s):Waves warmly & smiles -> Contact
  timeline: {
    segments: [
      { t: [0.0, 3.75],    h: 1.25 },                 // Turn around
      { t: [3.75, 3.75],   h: 0.90, id: "home" },     // HOLD: Home
      { t: [3.75, 7.05],   h: 1.15 },                 // Step forward
      { t: [7.05, 7.05],   h: 1.05, id: "about" },    // HOLD: About
      { t: [7.05, 9.65],   h: 1.15 },                 // Spotlight dip -> open-palm Skills gesture
      { t: [9.65, 10.60],  h: 1.25, id: "skills" },   // HOLD: Skills & Stack
      { t: [10.60, 16.05], h: 1.65 },                 // Spotlight dip -> chair slides in, sits & crosses leg
      { t: [16.05, 16.05], h: 1.75, id: "work" },     // HOLD: Selected Work
      { t: [16.05, 19.45], h: 1.55 },                 // Spotlight dip -> draws amber card -> dissolves into embers
      { t: [19.45, 19.45], h: 1.50, id: "resume" },   // HOLD: Resume card crisp as embers fade
      { t: [19.45, 20.45], h: 0.90 },                 // Spotlight dip -> raises hand to wave
      { t: [20.45, 22.50], h: 1.55, id: "contact" }   // HOLD: Waves warmly while scrolling Contact, settles smiling
    ],
    // Film-time windows [startSec, endSec] when each section is visible
    windows: {
      home:    [1.40, 4.15],
      about:   [5.10, 7.35],
      skills:  [8.45, 10.80],
      work:    [13.30, 16.38],
      resume:  [18.30, 19.82],
      contact: [20.20, 999]
    },
    // Synced animation windows
    resumeDrop:   [18.35, 19.20],
    contactFrame: [20.20, 20.95],
    // Desktop horizontal video shift (vw) keyframes: [timeSec, shiftVw]
    desktopShift: [
      [0.0,   18],
      [3.8,   18],
      [7.15,  17],
      [7.75, -14],
      [10.8, -14],
      [11.3, -13],
      [16.2, -13],
      [16.8, -15],
      [19.7, -15],
      [20.2, -13],
      [22.7, -13]
    ]
  }
};
