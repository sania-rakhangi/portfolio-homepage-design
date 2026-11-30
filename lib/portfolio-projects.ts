import { Code2, Smartphone, type LucideIcon } from "lucide-react";

export type ProjectKind = "project" | "uiux";

export type ProjectDetail = {
  slug: string;
  kind: ProjectKind;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  image: string;
  tags: string[];
  role: string;
  duration: string;
  year: string;
  challenge: string;
  approach: string;
  process: string[];
  outcomes: string[];
  designHighlights?: string[];
  abstract?: string;
  architecture?: string;
  results?: string[];
  metrics?: { name: string; value: string }[];
  references?: string[];
  images?: string[];
  primaryResearch?: string[];
  secondaryResearch?: string[];
  heuristicRatings?: { metric: string; score: number }[];
  primaryResearchFindings?: {
    question: string;
    percentage: number;
    detail: string;
  }[];
  secondaryResearchFindings?: {
    question: string;
    percentage: number;
    detail: string;
  }[];
  researchConclusion?: string;
  userTesting?: {
    demographics?: string;
    sampleSize?: number;
    date?: string;
    overallSatisfaction?: string;
    taskCompletion?: string;
    moduleResults?: { module: string; rating: string; notes?: string }[];
  };
  testingTasks?: string[];
  beforeAfterExamples?: { feature: string; before: string; after: string }[];
  campuslyResearch?: {
    team: string[];
    researchReasons: string[];
    coreActivities: string[];
    problemStatement: string;
    methods: { name: string; detail: string }[];
    surveyFindings: string[];
    interviewQuotes: { name: string; role: string; quote: string }[];
    userInsights: { title: string; details: string[] }[];
    personas: {
      name: string;
      age: number;
      role: string;
      characteristics: string[];
      goals: string[];
      challenges: string[];
      painPoints: string[];
    }[];
    empathyMap: {
      says: string[];
      thinks: string[];
      does: string[];
      feels: string[];
    };
    journeys: {
      title: string;
      stages: {
        name: string;
        tasks: string[];
        feeling: string;
        opportunities: string[];
      }[];
    }[];
    logbook: { date: string; activity: string }[];
    probeKit: {
      questionReasoning: string[];
      howConducted: string;
      insights: { title: string; detail: string; takeaway: string }[];
      overallTakeaway: string;
    };
    userStories: { category: string; stories: string[] }[];
  };
  icon?: LucideIcon;
};

export const projectDetails: ProjectDetail[] = [
  {
    slug: "vehicle-parking-management-system",
    kind: "project",
    title: "Vehicle Parking Management System",
    description:
      "A full-stack MERN application with a complete DevOps pipeline for automated parking slot booking, monitoring and scalable deployment.",
    longDescription:
      "Vehicle Parking Management System is a production-oriented MERN web application that automates slot availability, booking and cancellation across multiple vehicle types. The project includes containerization with Docker, Kubernetes orchestration, and a Jenkins-driven CI/CD pipeline that builds, tests, and deploys the application to a Kubernetes cluster.",
    category: "Engineering Project",
    image: "/images/vpms/home page.png",
    tags: ["React", "Node.js", "MongoDB", "Docker", "Kubernetes", "Jenkins"],
    role: "Full-stack & DevOps Engineer",
    duration: "10 weeks",
    year: "2025",
    challenge:
      "Manual parking management and fragmented deployments required a resilient, automated system with persistent storage, scaling, and reliable CI/CD for repeatable releases.",
    approach:
      "Built a MERN stack app, containerized services with Docker, automated testing with Jest, and implemented an end-to-end Jenkins Declarative pipeline to build, push images, and deploy to Kubernetes with PVCs, HPA and Ingress routing.",
    process: [
      "Defined system architecture: frontend (React Vite), backend (Node/Express), and MongoDB data layer.",
      "Implemented features for slot availability, booking and cancellation across vehicle types.",
      "Containerized services and wrote Kubernetes manifests (namespace, deployments, services, PVC, HPA, ingress).",
      "Configured Jenkins pipeline: checkout, install, test, build images, push to Docker Hub, deploy to cluster.",
    ],
    outcomes: [
      "Automated CI/CD delivering reproducible builds and Kubernetes deployments.",
      "Reliable persistent storage for MongoDB via PVC and scalable backend using HPA.",
      "Comprehensive Jest test coverage (17 tests across 8 suites) ensuring pipeline stability.",
    ],
    abstract:
      "A full-stack MERN parking application demonstrating a complete DevOps lifecycle: containerization (Docker), Kubernetes orchestration (HPA, PVC, Ingress), and Jenkins Declarative CI/CD that builds, tests, and deploys reproducible releases.",
    architecture:
      "Three-tier architecture: React Vite frontend, Node/Express backend, and MongoDB data layer. CI/CD pipeline automates build → test → image push → kubectl apply across a dedicated namespace with Service, Deployment, PVC, HPA, and Ingress resources.",
    results: [
      "Jenkins build #9: full pipeline success (checkout → test → build → push → deploy).",
      "All Jest tests passed: 17 total across backend and frontend.",
      "Kubernetes deployment confirmed with running pods, ingress routing, and HPA configured.",
    ],
    metrics: [
      { name: "Jest Tests", value: "17 (all passing)" },
      { name: "Kubernetes", value: "HPA (min:2, max:5), PVC for MongoDB" },
    ],
    references: [
      "Docker Documentation - https://docs.docker.com",
      "Jenkins User Documentation - https://www.jenkins.io/doc/",
      "Kubernetes Docs - https://kubernetes.io/docs/",
    ],
    images: [
      "/images/vpms/architecture diagram.png",
      "/images/vpms/backend test.png",
      "/images/vpms/book parking slot page.png",
      "/images/vpms/booking cancelled page.png",
      "/images/vpms/booking confirmed page.png",
      "/images/vpms/cancel booking page.png",
      "/images/vpms/check parking slot availability page.png",
      "/images/vpms/confirm cancellation page.png",
      "/images/vpms/containerization with docker.png",
      "/images/vpms/database page.png",
      "/images/vpms/frontend test.png",
      "/images/vpms/home page.png",
      "/images/vpms/jenkins page.png",
      "/images/vpms/kubernetes usage.png",
    ],
    icon: Code2,
  },
  {
    slug: "sketch-to-face-generation",
    kind: "project",
    title: "Sketch → Face: CLIP‑guided GAN",
    description:
      "A multimodal deep learning system that generates realistic face images from forensic sketches and textual descriptions using a CLIP‑conditioned GAN.",
    longDescription:
      "This project implements a CLIP‑guided conditional GAN that fuses hierarchical sketch features with textual attribute embeddings to synthesize high‑resolution, identity‑preserving face images. The generator uses multi‑stage encoding, dual‑pooling fusion, self‑attention refinement and a PatchGAN discriminator; training optimizes adversarial, perceptual and reconstruction losses.",
    category: "Engineering Project",
    image: "/images/sketch to face/Sketch-to-photo synthesis for an East Asian female subject.png",
    tags: ["PyTorch", "GAN", "CLIP", "Computer Vision", "Deep Learning"],
    role: "ML Researcher / Engineer",
    duration: "12 weeks",
    year: "2025",
    challenge:
      "Sketches lack texture and color while demographic bias in datasets reduces real‑world robustness; the task requires fusing sparse structural cues with semantic attributes to preserve identity.",
    approach:
      "Designed a dual‑path encoder–decoder GAN that conditions on CLIP text embeddings, uses multi‑head self‑attention and PatchGAN discrimination, and combines adversarial, L1, perceptual and feature‑matching losses for stable, realistic synthesis.",
    process: [
      "Curated and preprocessed paired sketch–photo datasets, tokenized textual attribute descriptions using CLIP.",
      "Implemented encoder modules for sketches and masks, projected CLIP embeddings to spatial maps, and fused modalities at the bottleneck.",
      "Trained with alternating generator/discriminator updates using Adam optimizers and scheduled learning‑rate decay; saved model checkpoints for resumption.",
      "Evaluated with PSNR/SSIM metrics and qualitative comparisons against baselines, and iterated on loss weights to improve identity preservation.",
    ],
    outcomes: [
      "Generated high‑fidelity reconstructions with average PSNR ~21.3 dB and SSIM ~0.72 across the test set.",
      "Demonstrated improved identity preservation by combining sketch structure and textual cues, and produced qualitative results robust across demographic variations.",
      "Provided a reproducible research pipeline with training scripts, checkpoints, and evaluation metrics for future improvements.",
    ],
    abstract:
      "A multimodal sketch-to-face generative system that fuses forensic sketches with CLIP-encoded textual attributes to synthesize realistic, identity-preserving facial images using a CLIP-guided conditional GAN.",
    architecture:
      "Dual-path encoder–decoder GAN: multi-stage sketch encoder, mask input, CLIP text projection fused at the bottleneck, self-attention refinement, and a PatchGAN discriminator. Training uses adversarial, L1, perceptual (VGG), and feature-matching losses.",
    results: [
      "Quantitative metrics: PSNR ≈ 21.27 dB, SSIM ≈ 0.719 on test dataset.",
      "Qualitative results demonstrated improved identity preservation across diverse demographics and accessory conditions.",
      "Dataset: ~2,292 paired sketch–photo samples with textual attributes; checkpoints saved every 10 epochs.",
    ],
    metrics: [
      { name: "PSNR (avg)", value: "21.27 dB" },
      { name: "SSIM (avg)", value: "0.719" },
      { name: "Dataset", value: "2292 paired samples" },
    ],
    references: [
      "HiTS: Hierarchical Text-Guided Stylization for Face Sketch-to-Photo Synthesis",
      "Sketch2Portrait: Attention-Based GAN for Crime Investigation",
      "DeepFaceEditing: Disentangled Geometry and Appearance Control",
    ],
    images: [
      "/images/sketch to face/architecture.png",
      "/images/sketch to face/data flow diagram.png",
      "/images/sketch to face/Distribution of PSNR values across test samples.png",
      "/images/sketch to face/Distribution of SSIM values across test samples.png",
      "/images/sketch to face/High-level block diagram of the multimodal sketch-to-face synthesis framework.png",
      "/images/sketch to face/Sketch-to-photo synthesis for a Caucasian male subject with eyeglasses..png",
      "/images/sketch to face/Sketch-to-photo synthesis for a male subject with long hair..png",
      "/images/sketch to face/Sketch-to-photo synthesis for an African male subject..png",
      "/images/sketch to face/Sketch-to-photo synthesis for an East Asian female subject.png",
      "/images/sketch to face/training workflow.png",
    ],
    designHighlights: [
      "CLIP‑guided textual conditioning fused with visual bottleneck features.",
      "Dual‑pooling and self‑attention for improved global coherence.",
      "PatchGAN discriminator and perceptual losses for sharper textures and identity preservation.",
    ],
    icon: Code2,
  },
  {
    slug: "m-indicator-redesign",
    kind: "uiux",
    title: "M‑Indicator — App Redesign & Testing",
    description:
      "A complete redesign of M‑Indicator focused on simplifying navigation, decluttering primary transit workflows, and improving task efficiency for commuters across Mumbai and suburban regions.",
    longDescription:
      "The M‑Indicator redesign project refactors the app into a search‑first, transit‑centric experience: clearer information hierarchy, reduced cognitive load, and consistent visual language across train, metro, bus, monorail, ferry and MSRTC modules. The work includes user research, heuristic evaluation, wireframes, high‑fidelity prototypes, and usability testing with representative commuters.",
    category: "UI/UX Case Study",
    image: "/images/m-indicator/bg.png",
    tags: ["Figma", "User Research", "Usability Testing", "Accessibility"],
    role: "UI/UX Designer",
    duration: "8–12 weeks",
    year: "2025",
    challenge:
      "The original app offered broad functionality but suffered from cluttered UI, inconsistent patterns, intrusive ads, and inefficient flows for primary commuter tasks — especially local train and metro journeys.",
    approach:
      "Conducted mixed qualitative and quantitative research, synthesized heuristics and Play Store reviews, prioritized primary commuter journeys, and iteratively validated wireframes and Figma prototypes with representative users to tune information hierarchy and interaction flows.",
    process: [
      "Stakeholder interviews and app store review analysis to surface pain points.",
      "Heuristic evaluation across 10 core usability criteria to quantify deficits.",
      "Design workshops and wireframing to establish a search‑first home and transit icons taxonomy.",
      "Prototyping in Figma and moderated usability tests (N=10) covering Train, Metro, Bus, Monorail, Ferry and MSRTC tasks.",
      "Iterative refinements: favorites, recent stations, direction-first flows, and reduced ad intrusiveness.",
    ],
    outcomes: [
      "Overall satisfaction: 4.2 / 5 across participants.",
      "Task completion rate: 99% across scripted scenarios (train search, route understanding, bus searches).",
      "Module-specific improvements: Train UI ease 4.3, Bus UI 4.3, Metro UI 4.1 average ratings.",
      "Reduced navigation complexity with a search‑focused home and visible favorites—fewer repeated inputs in testing scenarios.",
    ],
    designHighlights: [
      "Search‑first home screen with quick access to favorites and recent stations for fast trip planning.",
      "Unified transit iconography and card‑style metro/line selection for clearer discovery.",
      "Direction‑after‑station flow in Monorail to reduce input confusion and improve timeliness.",
      "Light, pastel color palette and improved spacing to increase scanability and reduce perceived clutter.",
      "Reduced ad intrusiveness and clearer support & feedback pathways.",
    ],
    abstract:
      "Redesigned M‑Indicator to prioritize commuter tasks by simplifying primary flows, restructuring navigation, and validating changes through targeted usability testing. The design achieves higher task efficiency and satisfaction while keeping secondary transit services discoverable.",
    architecture:
      "Design artifacts include a search‑focused home, transit module templates (train/metro/bus), navigation drawer with regional toggles, and a feature guide overlay. Prototypes and flowcharts document A→B vs Station‑first paths and updated timeline visualizations for route clarity.",
    results: [
      "Average UI quality across modules: 4.2 / 5.",
      "Train route visualization clarity: 4.3 / 5; timeline and station order clarity: 4.4 / 5.",
      "Bus and Monorail modules: consistent 4.3 / 5 satisfaction in targeted tasks.",
    ],
    metrics: [
      { name: "Overall satisfaction", value: "4.2 / 5" },
      { name: "Task completion", value: "99% (scripted tasks)" },
      { name: "Train UI ease", value: "4.3 / 5" },
    ],
    references: [
      "M‑Indicator usability study & Figma prototypes (project reports)",
      "Play Store review synthesis and primary interviews",
    ],
    images: [
      "/images/m-indicator/abstract.png",
      "/images/m-indicator/bg.png",
      "/images/m-indicator/secondary research review 1.png",
      "/images/m-indicator/secondary research review 2.png",
      "/images/m-indicator/secondary research review 3.png",
      "/images/m-indicator/select line screen before and after.png",
      "/images/m-indicator/select station screen before and after.png",
      "/images/m-indicator/station details screen before and after.png",
      "/images/m-indicator/train timings screen before and after.png",
      "/images/m-indicator/train timings screen expanded view before and after.png",
      "/images/m-indicator/train timings screen Versova to Ghatkopar before and after.png",
    ],
    primaryResearchFindings: [
      {
        question: "Users described the app as old and clunky",
        percentage: 90,
        detail:
          "Most metro and railway travelers said the current experience feels dated and frustrating to use.",
      },
      {
        question: "Users found the UI unintuitive",
        percentage: 85,
        detail:
          "Participants struggled to understand where primary actions lived and how to reach them quickly.",
      },
      {
        question: "Primary commuter flows should be prioritized",
        percentage: 95,
        detail:
          "The report repeatedly states that local train and metro tasks should appear first in the interface.",
      },
      {
        question: "Favorites and shortcuts should reduce repetition",
        percentage: 75,
        detail:
          "Users wanted faster access to repeated searches, saved routes, and nearby stations.",
      },
      {
        question: "Features that look broken reduce trust",
        percentage: 70,
        detail:
          "The report notes that incomplete or non-functional features lower confidence in the app.",
      },
    ],
    secondaryResearchFindings: [
      {
        question: "Cluttered UI and confusing navigation in reviews",
        percentage: 95,
        detail:
          "Google Play reviews consistently called out the cluttered layout, repetitive actions and hard-to-follow flows.",
      },
      {
        question: "Intrusive ads disrupt the experience",
        percentage: 90,
        detail:
          "Reviews and the report both highlight large or poorly placed ads as a major friction point.",
      },
      {
        question: "Missing or outdated timetable information",
        percentage: 80,
        detail:
          "Secondary research points to inaccurate, missing, or hard-to-find train and bus timings.",
      },
      {
        question: "Platform numbers and accessibility details are hard to see",
        percentage: 85,
        detail:
          "Small fonts and weak visibility make critical transport details difficult to read.",
      },
      {
        question: "Support and emergency information needs improvement",
        percentage: 75,
        detail:
          "The report notes outdated or unreachable contact details and a desire for better help content.",
      },
    ],
    researchConclusion:
      "Both research rounds point to the same conclusion: the app should prioritize commuter-first tasks, reduce visual clutter, surface high-frequency actions sooner, and keep information clear, current, and easy to scan.",
    heuristicRatings: [
      { metric: "Visibility of System Status", score: 8 },
      { metric: "Match Between System & Real World", score: 10 },
      { metric: "User Control & Freedom", score: 3 },
      { metric: "Consistency & Standards", score: 10 },
      { metric: "Error Prevention", score: 4 },
      { metric: "Recognition Rather Than Recall", score: 4 },
      { metric: "Flexibility & Efficiency of Use", score: 4 },
      { metric: "Aesthetic & Minimalist Design", score: 2 },
      { metric: "Help Users Recognize, Diagnose, & Recover", score: 2 },
      { metric: "Help & Documentation", score: 2 },
    ],
    userTesting: {
      demographics:
        "Daily commuters, college students, working professionals, occasional users (Mumbai suburbs)",
      sampleSize: 10,
      date: "2025-12-19",
      overallSatisfaction: "4.2 / 5",
      taskCompletion: "99% (scripted tasks)",
      moduleResults: [
        {
          module: "Local Train",
          rating: "4.1 / 5",
          notes: "Train search/listing rated 4.3 for ease; route timeline 4.4",
        },
        {
          module: "Metro",
          rating: "4.1 / 5",
          notes: "Some variability; line selection felt complex for some users",
        },
        {
          module: "Bus",
          rating: "4.3 / 5",
          notes: "Strong feedback for bus search paradigms and readability",
        },
        {
          module: "Monorail",
          rating: "4.3 / 5",
          notes: "Good discoverability for niche module",
        },
        {
          module: "Ferry",
          rating: "4.3 / 5",
          notes: "Solid clarity for seasonal usage",
        },
        {
          module: "MSRTC",
          rating: "4.2 / 5",
          notes: "Good intercity flow handling",
        },
      ],
    },
    testingTasks: [
      "Local Train Search: find next available train and platform (Vasai Road → Andheri)",
      "Train Route Understanding: count stations and journey time (Virar → Borivali)",
      "Metro Line & Timing Search: choose correct line and timing (Versova → Ghatkopar)",
      "Bus Search (Source → Destination): find buses between Andheri and Borivali",
      "Bus Number Search: find route & timings for bus 105",
      "Monorail Route & Timing: find next monorail and intermediate stations (Chembur → Sant Gadge Maharaj Chowk)",
      "Ferry Availability: first & last ferry timings (Gorai Jetty → Borivali)",
    ],
    beforeAfterExamples: [
      {
        feature: "Select Line Screen",
        before:
          "Dark theme with minimal spacing and simple list items that made line selection feel dense.",
        after:
          "Light card-style buttons with clearer spacing and improved readability for faster selection.",
      },
      {
        feature: "Select Station Screen",
        before:
          "Congested station list with no priority given to recent stations or discovery shortcuts.",
        after:
          "Improved spacing, lighter theme, and easier-to-scan station options with better hierarchy.",
      },
      {
        feature: "Station Details (Andheri)",
        before:
          "Compact dark list with small fonts and unclear direction information.",
        after:
          "Spacious cards for timings and clearer direction indicators that improve comprehension.",
      },
      {
        feature: "Train Timings – Andheri",
        before:
          "Dark vertical list with minimal styling and cluttered information.",
        after:
          "Light timeline layout with station bubbles and cleaner station-time pairing.",
      },
      {
        feature: "Train Timings – Versova to Ghatkopar",
        before:
          "Plain list without interactive elements and unclear current status.",
        after:
          "Dropdown-style sections and expanded route details that make tracking easier.",
      },
      {
        feature: "Expanded View",
        before:
          "A plain list that made it hard to focus on the relevant journey path.",
        after:
          "Expanded route cards that keep only the useful station and timing information visible.",
      },
    ],
    icon: Smartphone,
  },
  {
    slug: "campusly",
    kind: "uiux",
    title: "Campusly — College Committees & Events",
    description:
      "A research-led UX case study exploring how students and college committees discover events, coordinate activities, and stay informed.",
    longDescription:
      "Campusly began with research into the experiences of both event participants and committee members. Surveys, interviews, and probe kits revealed that event information, registrations, recruitment, room bookings, approvals, and updates are scattered across channels. The project translates those findings into a centralized campus event-management platform and a set of user stories for its core experiences.",
    category: "UI/UX Case Study",
    image: "/images/campusly/event discovery page 1.png",
    tags: [
      "UX Research",
      "User Interviews",
      "Google Forms",
      "Probe Kits",
      "Figma",
      "Information Architecture",
    ],
    role: "UX Research & Design Team (Group 5)",
    duration: "25 August – 30 October",
    year: "Not specified in report",
    challenge:
      "Students rely on multiple channels for event updates, leading to confusion and missed information. Committee organizers struggle with scheduling conflicts, venue availability, approval processes, and event coordination.",
    approach:
      "Used Google Forms, interviews, and probe kits to understand the perspectives of students, applicants, committee members, and event coordinators. Synthesized the research into personas, journey maps, a problem statement, and user stories for a centralized campus platform.",
    process: [
      "Discussed the topic and features, then created and distributed Google Forms; collected responses from more than 40 participants.",
      "Interviewed students and committee members and analyzed the communication, event, recruitment, and coordination challenges they described.",
      "Created and distributed physical and digital probe kits to current and former committee members and event participants.",
      "Synthesized findings into user insights, four personas, an empathy map, and student and committee-member journey maps.",
      "Defined the problem statement, wrote user stories, mapped flows, and created the final prototype.",
    ],
    outcomes: [
      "Identified scattered information, missed updates, event clashes, room availability, permission delays, and unclear recruitment as connected pain points.",
      "Defined a centralized platform direction spanning event discovery, scheduling, venues, approvals, announcements, registration, and committee coordination.",
      "Documented eight capability areas with 40 user stories to guide the prototype and future product work.",
    ],
    abstract:
      "A research repository and UX case study about students’ and committee members’ experiences with college events and committee activities. It moves from mixed-methods research to a problem statement, user journeys, and a prototype for a centralized campus event-management platform.",
    architecture:
      "The proposed platform brings student-facing event discovery, event information, recruitment, registration, and notifications together with committee-facing schedules, task coordination, room bookings, and permission workflows.",
    results: [
      "More than 40 Google Forms responses were collected.",
      "Survey respondents included previously active committee members (35%), current committee members (32.5%), and people who had never been part of a committee (32.5%).",
      "Research synthesis produced four personas, two journey maps, eight key probe-kit insights, and 40 user stories across eight categories.",
    ],
    metrics: [
      { name: "Google Forms responses", value: "40+" },
      { name: "Committee experience in survey", value: "35% previous · 32.5% current · 32.5% never" },
      { name: "User stories", value: "40 across 8 capability areas" },
    ],
    references: [
      "Research Sources Drive: https://drive.google.com/drive/folders/1YiSpWhLhNuLQdscu4y0bGSoQVAXa0joD?usp=sharing",
      "Research repository and final prototype documentation supplied with the project.",
    ],
    images: [
      "/images/campusly/event discovery page 1.png",
      "/images/campusly/event discovery page 2.png",
      "/images/campusly/event details page 1.png",
      "/images/campusly/event details page 2.png",
      "/images/campusly/committees page 1.png",
      "/images/campusly/committees page 2.png",
      "/images/campusly/recruitment page 1.png",
      "/images/campusly/recruitment page 2.png",
      "/images/campusly/passes and registrations page 1.png",
      "/images/campusly/passes and registrations page 2.png",
      "/images/campusly/rooms and approvals page 1.png",
      "/images/campusly/rooms and approvals page 2.png",
      "/images/campusly/notifications page 1.png",
      "/images/campusly/notifications page 2.png",
      "/images/campusly/access and profile page 1.png",
      "/images/campusly/access and profile page 2.png",
    ],
    campuslyResearch: {
      team: [
        "Heet Kothari",
        "Krish Sodhi",
        "Preksha Salvi",
        "Sania Rakhangi",
        "Tanish Rane",
        "Vikram Pimparikar",
      ],
      researchReasons: [
        "College committees are familiar and relevant to the team’s campus experience.",
        "The team had observed committee-related activities and wanted to validate those observations through research.",
        "Understand how students discover, register for, and keep track of events.",
        "Understand how committees coordinate events, rooms, permissions, and communication.",
        "Understand how students discover opportunities and interact with committees.",
      ],
      coreActivities: [
        "Discover events and recruitment opportunities.",
        "Track announcements, dates, and deadlines.",
        "Register for events and make payments.",
        "Find team members and participate.",
        "Coordinate dates, classrooms, permissions, and teams.",
      ],
      problemStatement:
        "Develop a centralized platform that streamlines campus event management by integrating event discovery, scheduling, venue availability, approval workflows, announcements, registrations, and committee coordination into a single, accessible system—improving communication, reducing organizational conflicts, and increasing student participation.",
      methods: [
        {
          name: "Google Forms",
          detail:
            "Collected more than 40 responses about event discovery, committee activities, communication, scheduling, and organization. The sample included people who were previously on a committee (35%), currently on a committee (32.5%), and never on a committee (32.5%).",
        },
        {
          name: "Interviews",
          detail:
            "Spoke with colleagues, including committee leaders and participants in major college events, to understand challenges affecting both students and organizers.",
        },
        {
          name: "Probe kits",
          detail:
            "Shared structured probe-kit handbooks with current and former committee members and event participants. Physical handbooks and digital PDFs supported written observations, notes, and reflections.",
        },
      ],
      surveyFindings: [
        "More than 40 responses were received; most respondents reported difficulty with centralized event information, communication, and scheduling.",
        "Respondents reported difficulty finding out about committee events and recruitment or interview processes.",
        "The survey asked about the need for a live event timetable, missed updates in WhatsApp groups, and clashes between committee event dates.",
        "Committee-related challenges included reserving event dates, finding unreserved rooms, obtaining permissions, and coordinating with other committees.",
        "Responses repeatedly raised WhatsApp messages getting lost, room availability, permission delays, transparency, and the need for a centralized platform or tracker.",
      ],
      interviewQuotes: [
        {
          name: "Shrijan Pal",
          role: "Marketing Head, CSI S.P.I.T.",
          quote:
            "There is a severe issue of communication between college and committee leading to clashes in event dates and rooms.",
        },
        {
          name: "Anushka Suvarna",
          role: "Former Chairperson, Spark S.P.I.T.",
          quote:
            "The event participants constantly bombard our chats with doubts even when we are not the one handling the event.",
        },
        {
          name: "Aarya Rajwade",
          role: "Participant in major college events",
          quote:
            "It is very difficult to find the important event messages in the heap of group chats.",
        },
      ],
      userInsights: [
        {
          title: "Communication & Updates",
          details: [
            "Important updates can get lost in WhatsApp groups and information is spread across channels.",
            "Students may miss announcements, reminders, or last-minute changes and struggle to identify the latest information.",
            "Students want clearer, timely, and consistent updates.",
          ],
        },
        {
          title: "Information & Communication",
          details: [
            "Event details, schedules, and registration links can be difficult to find.",
            "Students can have difficulty resolving event questions and tracking events across the college.",
          ],
        },
        {
          title: "Event & Committee Coordination",
          details: [
            "Events can clash and coordinating dates and timelines across committees is difficult.",
            "Committee members need ways to coordinate schedules, track event tasks, and manage delays and time.",
          ],
        },
        {
          title: "Recruitment & Transparency",
          details: [
            "Recruitment and interview processes can be difficult to understand or follow.",
            "Students want clear procedures and timelines; some respondents called for fairer, more transparent selection.",
          ],
        },
        {
          title: "Rooms & Permissions",
          details: [
            "Finding available classrooms and obtaining permissions can take time.",
            "Committee members want easier coordination for rooms and approvals.",
          ],
        },
      ],
      personas: [
        {
          name: "Aarav Shah",
          age: 20,
          role: "Undergraduate student · Event participant / attendee",
          characteristics: [
            "Frequently attends college events.",
            "Uses WhatsApp for updates.",
            "Prefers quick and clear information.",
          ],
          goals: [
            "Find upcoming events easily.",
            "Access registration links quickly.",
            "Get timely updates.",
          ],
          challenges: [
            "Missed announcements.",
            "Unclear event details.",
            "Too many communication channels.",
          ],
          painPoints: [
            "Information is scattered across WhatsApp groups.",
            "Registration links are difficult to find.",
            "Important updates can be missed.",
          ],
        },
        {
          name: "Riya Mehta",
          age: 19,
          role: "Undergraduate student · Committee applicant",
          characteristics: [
            "Interested in joining college committees.",
            "Actively looks for opportunities.",
            "Has little previous committee experience.",
          ],
          goals: [
            "Find recruitment information.",
            "Understand the interview process.",
            "Know application deadlines.",
          ],
          challenges: [
            "Recruitment information is scattered.",
            "The interview process may be unclear.",
            "Official information is difficult to find.",
          ],
          painPoints: [
            "Missed recruitment announcements.",
            "Lack of clarity about selection.",
            "Difficulty finding committee information.",
          ],
        },
        {
          name: "Kabir Patel",
          age: 21,
          role: "Undergraduate student · Committee member",
          characteristics: [
            "Actively involved in a committee.",
            "Works with multiple team members.",
            "Balances academics and committee work.",
          ],
          goals: [
            "Coordinate with teammates.",
            "Track tasks and deadlines.",
            "Communicate important updates.",
          ],
          challenges: [
            "Managing multiple tasks.",
            "Information is spread across chats.",
            "Coordination between teams.",
          ],
          painPoints: [
            "Missed updates.",
            "Event-date clashes.",
            "Difficulty tracking tasks.",
          ],
        },
        {
          name: "Neelam Gupta",
          age: 21,
          role: "Undergraduate student · Event coordinator / core member",
          characteristics: [
            "Handles major committee responsibilities.",
            "Coordinates multiple teams.",
            "Deals with rooms and permissions.",
          ],
          goals: [
            "Manage event schedules.",
            "Check room availability.",
            "Track permissions and tasks.",
          ],
          challenges: [
            "Events can clash.",
            "Permission delays.",
            "Managing multiple teams.",
          ],
          painPoints: [
            "No common event timeline.",
            "Room availability issues.",
            "Too much coordination.",
          ],
        },
      ],
      empathyMap: {
        says: [
          "Updates get lost in WhatsApp.",
          "Event details should be clearer.",
          "Information should be easier to find.",
          "There should be a common place for updates.",
        ],
        thinks: [
          "Where can I find all the information?",
          "Did I miss an important update?",
          "Where is the registration link?",
          "Whom should I contact for doubts?",
        ],
        does: [
          "Checks WhatsApp groups.",
          "Searches for event information.",
          "Looks for registration links.",
          "Contacts committee members.",
        ],
        feels: [
          "Confused by scattered information.",
          "Frustrated by missed updates.",
          "Uncertain about event details.",
          "Worried about missing information.",
        ],
      },
      journeys: [
        {
          title: "Committee Member Journey",
          stages: [
            {
              name: "Plan Event",
              tasks: [
                "Decide the event idea.",
                "Fix requirements.",
                "Set a tentative date.",
              ],
              feeling: "“Where do we start?” Excited but unsure about planning.",
              opportunities: [
                "Central event-planning system.",
                "Clear event guidelines.",
              ],
            },
            {
              name: "Coordinate Team",
              tasks: [
                "Assign responsibilities.",
                "Find volunteers.",
                "Coordinate with other committees.",
              ],
              feeling: "“Who’s handling what?” Stressed when responsibilities are unclear.",
              opportunities: [
                "Shared task and role management.",
                "Easy team coordination.",
              ],
            },
            {
              name: "Book Venue & Date",
              tasks: [
                "Check room availability.",
                "Get permissions.",
                "Avoid event clashes.",
              ],
              feeling: "“Is this date even free?” Frustrated by permissions and clashes.",
              opportunities: [
                "Live room availability.",
                "Centralized event calendar.",
                "Clash detection.",
              ],
            },
            {
              name: "Promote & Manage Registrations",
              tasks: [
                "Share event details.",
                "Track registrations.",
                "Answer student queries.",
              ],
              feeling: "“Are students getting the updates?” Concerned about reach and registrations.",
              opportunities: [
                "One platform for announcements and registration.",
                "Automated reminders.",
                "Participant and event dashboard.",
              ],
            },
            {
              name: "Conduct Event",
              tasks: [
                "Manage participants.",
                "Handle logistics.",
                "Ensure the event runs smoothly.",
              ],
              feeling: "“Hope everything goes smoothly!” Excited but under pressure.",
              opportunities: ["Real-time updates and support."],
            },
            {
              name: "Wrap Up",
              tasks: [
                "Collect feedback.",
                "Submit reports.",
                "Close pending tasks.",
              ],
              feeling: "“Finally, it’s done!” Relieved after completing the event.",
              opportunities: [
                "Digital feedback collection.",
                "Easy report submission.",
              ],
            },
          ],
        },
        {
          title: "Student Journey",
          stages: [
            {
              name: "Explore Events",
              tasks: [
                "Receive a notification when a new event is listed.",
                "Explore upcoming events.",
                "Browse events by committee.",
              ],
              feeling: "Curious and excited to discover new events.",
              opportunities: [
                "Centralized list of all committee events.",
                "Notifications for newly listed events.",
              ],
            },
            {
              name: "View Event Details",
              tasks: [
                "View the event description.",
                "Check date, time, and venue.",
                "Check eligibility and requirements.",
              ],
              feeling: "Interested but uncertain if details are unclear.",
              opportunities: [
                "All event information in one place.",
                "Clear date, venue, and requirements.",
              ],
            },
            {
              name: "Register & Pay",
              tasks: [
                "Fill and submit the registration form.",
                "Make payment if required.",
              ],
              feeling: "Excited to join but anxious about the process.",
              opportunities: ["Simple registration and easy, secure payment."],
            },
            {
              name: "Find Team Members",
              tasks: [
                "Search for interested students.",
                "Find teammates.",
                "Connect with team members.",
              ],
              feeling: "Hopeful but frustrated if finding teammates is difficult.",
              opportunities: [
                "Find students interested in the same event.",
                "Team-formation support.",
              ],
            },
            {
              name: "Track Events & Deadlines",
              tasks: [
                "Track event dates and registration deadlines.",
                "Receive reminders and event updates.",
              ],
              feeling: "Anxious and overwhelmed about missing updates or deadlines.",
              opportunities: [
                "Event and deadline reminders.",
                "Centralized notifications.",
                "Highlight important updates.",
              ],
            },
          ],
        },
      ],
      logbook: [
        { date: "25 August", activity: "Topic and feature discussion." },
        { date: "4 September", activity: "Google Forms creation." },
        {
          date: "4–19 September",
          activity: "Google Forms response collection.",
        },
        { date: "11–19 September", activity: "Conducted interviews." },
        {
          date: "20 September",
          activity: "Prepared the presentation for Research Repository submission.",
        },
        {
          date: "22 September–1 October",
          activity: "Probe-kit creation.",
        },
        {
          date: "5–9 October",
          activity: "Probe-kit response collection.",
        },
        {
          date: "10 October",
          activity: "Probe-kit response analysis and presentation.",
        },
        {
          date: "11–13 October",
          activity: "Problem statement and response-analysis discussion.",
        },
        { date: "15 October", activity: "User stories." },
        {
          date: "26–30 October",
          activity: "Flow charts and final prototype.",
        },
      ],
      probeKit: {
        questionReasoning: [
          "Introduction page: understand each student’s personality and interests, including whether they were more inclined toward academic events or events for enjoyment.",
          "Student-focused pages (2–5): understand students’ perspectives on committee activities and their frustrations; drawing activities were intended to reveal underlying feelings and experiences.",
          "Committee-focused pages (6–7): understand problems committee members had experienced during their committee work.",
        ],
        howConducted:
          "Probe-kit handbooks were distributed to current and former committee members and event participants. Digital PDF versions were shared with people who could not get a physical copy; they could annotate the PDFs on a tablet and record observations and notes.",
        insights: [
          {
            title: "Information is scattered across multiple channels",
            detail:
              "Students use WhatsApp, Instagram, class announcements, friends, and committee members for event updates.",
            takeaway:
              "Important information can be missed when it is shared across different platforms.",
          },
          {
            title: "Attending an event involves multiple steps",
            detail:
              "Students check event details, discuss with friends, register, coordinate with a team, and track updates before attending.",
            takeaway:
              "Discovering an event does not automatically lead to attendance; students make several decisions along the way.",
          },
          {
            title: "Finding a team and tracking updates is challenging",
            detail:
              "Participants described difficulties finding team members and keeping track of event updates.",
            takeaway:
              "Students need better ways to coordinate with teammates and stay informed consistently.",
          },
          {
            title: "Students rely on personal methods to remember events",
            detail:
              "Participants save posters, pin messages, set reminders, and ask friends.",
            takeaway:
              "Receiving an update and remembering it are different challenges; students create their own tracking methods.",
          },
          {
            title: "Practical information on posters matters",
            detail:
              "Students look for dates, times, venues, schedules, and registration information when deciding whether to attend.",
            takeaway:
              "Posters support decision-making, not just awareness. Complete information reduces the need to ask around.",
          },
          {
            title: "A memorable event includes more than the main performance",
            detail:
              "Participants suggested giveaways, music, games, stalls, themes, smooth registration, and better event management.",
            takeaway:
              "Students value interactive activities, engagement opportunities, and a well-organized experience.",
          },
          {
            title: "Organizing events involves many dependencies",
            detail:
              "Room cancellations, event clashes, team coordination, communication, escalation, and backup planning affect event organization.",
            takeaway:
              "Event organizing requires coordination across teams, faculty, and multiple approval channels.",
          },
          {
            title: "Permissions, promotion, and room availability are major challenges",
            detail:
              "Participants highlighted permissions, promotion, team coordination, and room bookings as difficulties.",
            takeaway:
              "Organizing challenges are interconnected and depend on approvals, availability, and coordination.",
          },
        ],
        overallTakeaway:
          "The student event experience extends beyond attending the event itself. It includes discovering information, evaluating event details, coordinating with others, registering, tracking updates, and managing organizational dependencies.",
      },
      userStories: [
        {
          category: "Event Discovery",
          stories: [
            "As a student, I want to view all upcoming college events so that I can discover events of interest.",
            "As a student, I want to filter events by category so that I can find relevant events quickly.",
            "As a student, I want to view event categories and upcoming activities so that I can explore campus opportunities.",
            "As a student, I want to search events by name so that I can quickly find a specific event.",
            "As a student, I want to bookmark or save events of interest so that I can easily access them later.",
          ],
        },
        {
          category: "Event Information",
          stories: [
            "As a student, I want to view event details so that I can decide whether to attend.",
            "As a student, I want to view dates, timings, venues, and fees so that I can plan accordingly.",
            "As a student, I want to find registration links easily so that I can complete registration.",
            "As a student, I want to access event FAQs so that I can resolve my doubts.",
            "As a student, I want to view speaker and guest details so that I know who will be presenting at the event.",
          ],
        },
        {
          category: "Event & Committee Coordination",
          stories: [
            "As a committee member, I want to view other committees’ schedules so that I can avoid event clashes.",
            "As a committee member, I want to manage event deadlines so that tasks are completed on time.",
            "As a committee member, I want to assign tasks to team members so that responsibilities are clear.",
            "As a committee member, I want to track task progress so that I can monitor event preparation.",
            "As a committee member, I want to share event resources and files with team members so that everyone has access to necessary materials.",
          ],
        },
        {
          category: "Recruitment & Transparency",
          stories: [
            "As a student, I want to view recruitment procedures so that I understand how to apply.",
            "As an applicant, I want to understand selection criteria so that I know how recruitment works.",
            "As a student, I want to know recruitment timelines so that I can apply before deadlines.",
            "As an applicant, I want clear recruitment instructions so that I can complete the process correctly.",
            "As an applicant, I want to track my recruitment application status so that I know where I am in the selection process.",
          ],
        },
        {
          category: "Rooms & Permissions",
          stories: [
            "As a committee member, I want to check room availability so that I can choose a suitable venue.",
            "As a committee member, I want to submit permission requests so that I can obtain approvals.",
            "As a committee member, I want to track approval status so that I know whether an event is approved.",
            "As a committee member, I want to receive booking updates so that I can plan event logistics.",
            "As a committee member, I want to cancel or modify an existing room reservation so that unused venues are released for others.",
          ],
        },
        {
          category: "Notifications",
          stories: [
            "As a student, I want to receive event announcements so that I stay informed.",
            "As a student, I want to receive reminders so that I do not miss events.",
            "As a committee member, I want to send last-minute updates so that participants know about changes.",
            "As a student, I want to view the latest event updates so that I can rely on accurate information.",
            "As a student, I want to customize my notification preferences so that I only receive alerts for topics I care about.",
          ],
        },
        {
          category: "Login & Profile",
          stories: [
            "As a user, I want to log in securely so that I can access the platform.",
            "As a user, I want to update my profile so that my information remains accurate.",
            "As an organizer, I want role-based access so that only authorized users manage committee features.",
            "As a user, I want to reset my password so that I can recover account access.",
            "As a user, I want to upload a profile picture so that other members and organizers can recognize me easily.",
          ],
        },
        {
          category: "Registration & Feedback",
          stories: [
            "As a student, I want to register for events online so that I can participate.",
            "As a student, I want to view my registered events so that I can track my participation.",
            "As a student, I want to submit feedback after an event so that organizers can improve future events.",
            "As an organizer, I want to review feedback so that I can identify areas for improvement.",
            "As a student, I want to cancel my event registration so that my spot can be freed up for other students on the waiting list.",
          ],
        },
      ],
    },
    icon: Smartphone,
  },
];

export const projects = projectDetails;

export const getProjectBySlug = (slug: string) =>
  projectDetails.find((project) => project.slug === slug);
