export interface Project {
  id: string;
  title: string;
  year: string;
  category: "AI / ML" | "Software Engineering" | "Entrepreneurship" | "Hardware / IoT" | "Research";
  description: string;
  technologies: string[];
  features: string[];
  link?: string;
  github?: string;
  status: "Completed" | "Active" | "Ongoing";
}

export interface CreativeVideoProject {
  id: string;
  title: string;
  category: "360° / VR" | "Promotional & Commercial" | "Social Media" | "Travel & Adventure";
  description: string;
  software: string[];
  duration: string;
  aspectRatio: string;
  thumbnail: string;
  videoUrl?: string;
}

export interface ResearchTopic {
  title: string;
  motivation: string;
  problemStatement: string;
  methodology: string[];
  datasetsAndModels: string[];
  experimentalWorkflow: string[];
  currentProgress: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  type: "Current" | "Previous";
  highlights: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Bahauddin Sheik Bahar",
    preferredName: "Bahar",
    navbarName: "bahar",
    title: "CSE Undergraduate | AI/ML Researcher & Creative Producer",
    tagline: "Engineering Logic. Creating Visual Stories.",
    bio: "I build intelligent systems, explore difficult problems, and craft cinematic visual experiences. From AI research and backend architecture to 360° VR storytelling and brand commercials, I operate at the intersection of rigorous engineering and artistic expression.",
    email: "bhr.shkh@gmail.com",
    linkedin: "https://www.linkedin.com/in/bahauddin-sheik-bahar-6776ba152/",
    github: "https://github.com/bhr007",
    location: "Dhaka, Bangladesh",
  },
  showreel: {
    title: "Selected Visual Stories",
    subtitle: "A collection of moments, perspectives, and immersive narratives shaped through precision editing and motion design.",
    videoUrl: "https://youtu.be/x61ubToybSc?si=bRkjR_BCO-1gJk3S", // NEEDS_INPUT: Provide actual showreel video URL
    duration: "",
    tags: ["VIDEO EDITING", "360° / VR", "MOTION", "COMMERCIALS"]
  },
  creativeProjects: [
    {
      id: "vr-alpine-expedition",
      title: "Alpine 360° Immersion",
      category: "360° / VR",
      description: "Immersive 360-degree journey capturing high-altitude ridge traverses using Insta360 and GoPro MAX with advanced manual keyframing and horizon leveling.",
      software: ["Insta360 Studio", "Adobe Premiere Pro"],
      duration: "02:15",
      aspectRatio: "16:9 / 360",
      thumbnail: "/thumbnails/alpine-360.jpg"
    },
    {
      id: "commercial-apex-tech",
      title: "Apex Tech Brand Commercial",
      category: "Promotional & Commercial",
      description: "High-impact product commercial blending sleek hardware macro shots, dynamic speed ramping, and precise sound design.",
      software: ["Adobe Premiere Pro", "After Effects"],
      duration: "01:00",
      aspectRatio: "16:9",
      thumbnail: "/thumbnails/apex-commercial.jpg"
    },
    {
      id: "urban-pulse-reels",
      title: "Urban Pulse Short-Form Series",
      category: "Social Media",
      description: "Fast-paced vertical edits optimized for Instagram Reels and YouTube Shorts, featuring rhythmic cutdowns and kinetic typography.",
      software: ["Adobe Premiere Pro", "After Effects"],
      duration: "00:45",
      aspectRatio: "9:16",
      thumbnail: "/thumbnails/urban-pulse.jpg"
    },
    {
      id: "coastal-drone-journey",
      title: "Coastal Horizons Cinematic",
      category: "Travel & Adventure",
      description: "Cinematic travel documentary capturing dramatic coastal cliffs and golden hour drone vistas with color grading inspired by analog film stock.",
      software: ["Adobe Premiere Pro", "DaVinci Resolve"],
      duration: "03:30",
      aspectRatio: "2.39:1",
      thumbnail: "/thumbnails/coastal-drone.jpg"
    }
  ] as CreativeVideoProject[],
  creativeWorkflow: [
    {
      step: "01",
      title: "Footage Review",
      description: "Deep dive into raw clips, audio logs, and multi-cam sync to establish narrative potential and technical quality."
    },
    {
      step: "02",
      title: "Story & Direction",
      description: "Structuring pacing, beat-matching edits, and framing the core emotional or informational arc."
    },
    {
      step: "03",
      title: "Editing & Reframing",
      description: "Manual 360° keyframing, multi-angle stitching, timeline assembly, and kinetic pacing adjustments."
    },
    {
      step: "04",
      title: "Color & Finishing",
      description: "Cinematic color grading, skin tone balancing, noise reduction, and immersive sound design."
    },
    {
      step: "05",
      title: "Final Delivery",
      description: "Export optimization tailored for cinema projection, web platforms, and mobile vertical feeds."
    }
  ],
  creativeToolkit: [
    {
      name: "Adobe Premiere Pro",
      role: "Editing & Storytelling",
      description: "Core timeline assembly, multi-cam workflows, advanced speed ramping, and seamless narrative flow."
    },
    {
      name: "Adobe After Effects",
      role: "Motion Graphics & VFX",
      description: "Kinetic typography, visual effects, tracking, and bespoke motion branding elements."
    },
    {
      name: "Insta360 Studio",
      role: "360° / VR Processing",
      description: "Immersive perspective reframing, horizon stabilization, and high-resolution panoramic export pipelines."
    }
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "United International University, Bangladesh",
      period: "2022 – Present",
      status: "Undergraduate",
    },
    {
      degree: "Higher Secondary Certificate (HSC) - Science",
      institution: "Government Shahid Bulbul College",
      period: "2020",
      gpa: "5.00 / 5.00",
    },
    {
      degree: "Secondary School Certificate (SSC) - Science",
      institution: "Radhanagar Majumder Academy",
      period: "2018",
      gpa: "5.00 / 5.00",
    }
  ],
  skills: [
    {
      category: "Programming & Development",
      items: ["Python", "PHP", "JavaScript", "TypeScript", "Laravel", "Next.js", "React", "REST APIs", "MySQL", "Redis", "Git"]
    },
    {
      category: "AI & Research",
      items: ["Machine Learning", "Deep Learning", "Protein Stability Prediction", "Computational Biology", "Bioinformatics", "Scientific Computing", "Data Analysis"]
    },
    {
      category: "Hardware & Systems",
      items: ["ESP32", "Embedded Systems", "IoT", "Drone Communication"]
    },
    {
      category: "Creative & Digital Media",
      items: ["Adobe Premiere Pro", "After Effects", "360° / VR Video Editing", "Content Creation", "Digital Media Strategy"]
    }
  ],
  projects: [
    {
      id: "earnstackbd",
      title: "EarnStackBD",
      year: "2026",
      category: "Software Engineering",
      description: "A comprehensive survey and rewards platform designed for high throughput and modular scalability.",
      technologies: ["Laravel", "Next.js 14", "MySQL", "Redis", "REST APIs"],
      features: [
        "Robust backend architecture following modular monolith design principles",
        "Dynamic survey management and automated user reward distribution",
        "High-performance caching layer using Redis for real-time survey updates",
        "Responsive, modern user interface built with Next.js and Tailwind CSS"
      ],
      status: "Active"
    },
    {
      id: "cubiq",
      title: "CUBIQ",
      year: "2026",
      category: "Hardware / IoT",
      description: "An AI-powered physical productivity assistant integrating microcontroller hardware with smart voice workflows.",
      technologies: ["ESP32-S3", "INMP441 Microphone", "ILI9341 Display", "Embedded Systems", "AI APIs"],
      features: [
        "Seamless hardware-software integration using ESP32-S3 microcontroller",
        "High-fidelity audio capture via INMP441 digital I2S microphone",
        "Real-time visual feedback and UI rendering on ILI9341 TFT display",
        "Intelligent task management and voice-driven productivity assistance"
      ],
      status: "Completed"
    },
    {
      id: "crocsify",
      title: "Crocsify",
      year: "2026",
      category: "Entrepreneurship",
      description: "An experimental e-commerce business focused on curated imported footwear and lifestyle products.",
      technologies: ["Next.js", "Tailwind CSS", "E-commerce", "Logistics & Supply Chain"],
      features: [
        "Curated catalog for premium imported lifestyle footwear",
        "Sleek digital storefront with optimized conversion funnels",
        "Brand identity and direct-to-consumer fulfillment strategy"
      ],
      link: "https://crocsify.com",
      status: "Active"
    },
    {
      id: "mealmama",
      title: "Meal Mama",
      year: "2025",
      category: "Software Engineering",
      description: "A streamlined culinary and meal management platform connecting users with home-cooked meals.",
      technologies: ["Web Technologies", "UI/UX", "REST APIs"],
      features: [
        "User-friendly meal discovery and ordering interface",
        "Vendor management and menu scheduling dashboard",
        "Optimized mobile web experience"
      ],
      link: "https://mealmama.page.gd/",
      status: "Completed"
    },
    {
      id: "optiscan",
      title: "OptiScan",
      year: "2025",
      category: "AI / ML",
      description: "An intelligent document and image scanning solution with computer vision assisted extraction.",
      technologies: ["Python", "OpenCV", "Computer Vision", "Machine Learning"],
      features: [
        "Automated edge detection and document perspective correction",
        "Image enhancement pipelines for low-light captures",
        "Clean developer API for integration"
      ],
      status: "Completed"
    },
    {
      id: "buildtrack",
      title: "BuildTrack",
      year: "2024",
      category: "Software Engineering",
      description: "A project tracking and progress monitoring tool built for engineering teams.",
      technologies: ["JavaScript", "React", "Node.js", "Database"],
      features: [
        "Real-time task board and milestone tracking",
        "Team collaboration metrics and progress reporting",
        "Intuitive dark-mode dashboard interface"
      ],
      status: "Completed"
    }
  ] as Project[],
  research: {
    title: "Beyond Random Splits: Evaluating Cross-Family Generalization, Distribution Shift, and Predictive Uncertainty in Protein Stability Prediction",
    motivation: "Standard machine learning benchmarks in computational biology often rely on random train-test splits that lead to overly optimistic performance estimates due to sequence homology leakage. Building robust models requires rigorous evaluation under realistic distribution shifts.",
    problemStatement: "Investigating how machine learning models generalize across unseen protein structural families and how predictive uncertainty quantification can identify out-of-distribution failure modes in protein stability prediction.",
    methodology: [
      "Cluster-based and homology-aware data splitting to simulate realistic out-of-distribution (OOD) scenarios.",
      "Benchmarking protein language models (pLMs) and structure-aware embedding extractors.",
      "Evaluating calibration techniques (temperature scaling, ensemble variance, MC Dropout) for reliable predictive uncertainty.",
      "Analyzing error landscapes across diverse CATH/SCOP structural classifications."
    ],
    datasetsAndModels: [
      "ProTherm and engineered stability benchmark datasets",
      "Protein Language Models (ESM-2, ProtT5)",
      "Graph Neural Networks for protein structure representation"
    ],
    experimentalWorkflow: [
      "Data preprocessing & homology clustering (CD-HIT / MMseqs2)",
      "Feature extraction via pre-trained protein language models",
      "Model training with cross-validation on family-split partitions",
      "Uncertainty estimation and robustness stress-testing against mutation shifts"
    ],
    currentProgress: "Active undergraduate research phase. Currently establishing baseline OOD evaluation pipelines, curating homology-partitioned benchmark sets, and benchmarking uncertainty calibration metrics."
  },
  experience: [
    {
      role: "Team Member — Aerial Communication & Media",
      organization: "UIU Aerial Robotics Team (SUAS 2026)",
      period: "Current",
      type: "Current",
      highlights: [
        "Involved in aerial communication systems, drone remote signal telemetry, and high-reliability data transfer.",
        "Developing and maintaining official team web portals and digital infrastructure.",
        "Managing public relations communications and technical documentation for SUAS international competitions."
      ]
    },
    {
      role: "Freelance VR / 360° Video Creator",
      organization: "Fiverr Marketplace",
      period: "Present",
      type: "Current",
      highlights: [
        "Delivered professional 360° and virtual reality video editing services for global clients.",
        "Processed high-resolution footage from Insta360 and GoPro cameras with advanced stabilization.",
        "Executed manual reframing, keyframing, and color grading using Adobe Premiere Pro and After Effects.",
        "Created high-impact promotional videos, travel documentaries, and immersive brand commercials."
      ]
    },
    {
      role: "Digital Media Coordinator & Strategist",
      organization: "Bangladesh Blood Network",
      period: "Previous",
      type: "Previous",
      highlights: [
        "Directed digital media campaigns and social strategy to coordinate emergency blood donation networks.",
        "Produced multimedia awareness content reaching thousands of active donors across Bangladesh."
      ]
    },
    {
      role: "Video Editor",
      organization: "PC Builder Bangladesh",
      period: "Previous",
      type: "Previous",
      highlights: [
        "Produced high-engagement technical review videos, hardware showcase reels, and tech vlogs.",
        "Optimized post-production workflows for rapid-turnaround digital content."
      ]
    },
    {
      role: "Video Editor",
      organization: "PR COMMS (UIU)",
      period: "Previous",
      type: "Previous",
      highlights: [
        "Edited promotional media and event recaps for university club initiatives and tech fests.",
        "Collaborated with creative team on institutional branding videos."
      ]
    }
  ] as Experience[],
  certifications: [
    {
      name: "Cisco Networking Academy Certifications",
      issuer: "Cisco",
      date: "Verified",
      link: "https://www.netacad.com"
    }
  ] as Certification[]
};
