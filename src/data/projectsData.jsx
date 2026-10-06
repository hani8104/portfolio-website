import React from 'react';
import { Target, Layers, Cpu, Smartphone, CheckCircle2 } from 'lucide-react';

export const projectsData = [
  {
    id: "vivera-ai",
    title: "VIVERA AI",
    category: "Life Management App",
    stackCategory: "company",
    workType: "development",
    shortDescription: "A life management app that I work on at Tech Acentria.",
    fullDescription: "VIVERA AI is a life management app and part of my current project work at Tech Acentria.",
    stats: [
      { label: "Type", value: "App" },
      { label: "Focus", value: "Life management" },
      { label: "Company", value: "Tech Acentria" }
    ],
    techStack: [],
    image: "/projects/vivera-ai.svg",
    icon: <Smartphone className="text-purple-400" size={20} />,
    status: "Current work",
    isFeatured: true
  },
  {
    id: "claimo-testing",
    title: "Claimo",
    category: "Manual Testing",
    stackCategory: "testing",
    workType: "testing",
    shortDescription: "Manual testing work for the Claimo web project.",
    fullDescription: "My contribution to the Claimo web project is manual testing, as part of my work at Tech Acentria.",
    stats: [
      { label: "Platform", value: "Web" },
      { label: "Contribution", value: "Manual testing" }
    ],
    techStack: ["Manual Testing", "Web Testing"],
    image: "/projects/claimo.svg",
    liveLink: "https://claimo.live/",
    liveLinkLabel: "Visit website",
    icon: <CheckCircle2 className="text-purple-400" size={20} />,
    status: "Testing work",
    isFeatured: true
  },
  {
    id: "invitehive-testing",
    title: "InviteHive",
    category: "Manual Testing",
    stackCategory: "testing",
    workType: "testing",
    shortDescription: "Manual testing work for the InviteHive web project.",
    fullDescription: "My contribution to the InviteHive web project is manual testing, as part of my work at Tech Acentria.",
    stats: [
      { label: "Platform", value: "Web" },
      { label: "Contribution", value: "Manual testing" }
    ],
    techStack: ["Manual Testing", "Web Testing"],
    image: "/projects/invitehive.svg",
    liveLink: "https://invitehive.projectstatus.co.in/",
    liveLinkLabel: "Visit website",
    icon: <CheckCircle2 className="text-purple-400" size={20} />,
    status: "Testing work",
    isFeatured: true
  },
  {
    id: "rk-care",
    title: "RK The Complete Care",
    category: "Clinic Management",
    stackCategory: "mern",
    shortDescription: "A clinic website with appointment booking and a dashboard for managing patients, doctors, and content.",
    fullDescription: "RK The Complete Care brings a physiotherapy clinic's website and appointment management into one application. Patients can explore services and book a consultation. The admin dashboard handles appointments, patient records, doctor information, and website content.",
    stats: [
      { label: "Platform", value: "Web" },
      { label: "Stack", value: "MERN" },
      { label: "Payments", value: "Razorpay" },
      { label: "Focus", value: "Healthcare" }
    ],
    techFeatures: [
      "JWT authentication for patient and admin accounts",
      "Appointment scheduling and status updates",
      "REST APIs for clinic data",
      "File uploads with Multer",
      "WhatsApp and phone links",
      "Clinic location on Google Maps",
      "Responsive layouts with Tailwind CSS"
    ],
    coreFeatures: [
      "Clinic and video consultation bookings",
      "Patient and appointment management",
      "Services and recovery guides",
      "Testimonials",
      "Contact form"
    ],
    adminFeatures: [
      "Update appointment status",
      "Manage patients and doctors",
      "Update banners and website content",
      "View dashboard summaries"
    ],
    impact: [
      "Appointments and patient information in one place",
      "Online booking for patients",
      "Clinic staff can update content through the dashboard"
    ],
    techStack: ["React", "Express.js", "MongoDB Atlas", "Node.js", "Tailwind CSS", "Razorpay"],
    challenges: "The main challenge was keeping patient and admin access separate while managing appointment data. Role-based authentication and MongoDB queries support those flows.",
    image: "/projects/rk care.png",
    liveLink: "https://rkphysiocare.in",
    liveLinkLabel: "Visit website",
    icon: <Target className="text-blue-400" size={20} />,
    status: "Live",
    isFeatured: true
  },
  {
    id: "pulsefit-mobile",
    title: "PulseFit",
    category: "Mobile Fitness App",
    stackCategory: "flutter",
    shortDescription: "A Flutter fitness app for logging workouts and following progress on mobile.",
    fullDescription: "PulseFit is a Flutter and Dart project focused on workout tracking. It includes workout logs, progress charts, and offline data storage, with Firebase synchronization and BLoC state management.",
    stats: [
      { label: "Platform", value: "Mobile" },
      { label: "Framework", value: "Flutter" },
      { label: "Language", value: "Dart" },
      { label: "State", value: "BLoC" }
    ],
    features: [
      "Workout tracking and progress charts",
      "BLoC and Provider state management",
      "SQLite storage for offline use",
      "Firebase data synchronization",
      "Health data integration"
    ],
    techStack: ["Flutter", "Dart", "BLoC", "Firebase", "SQLite", "REST APIs"],
    challenges: "Managing workout data and chart updates across the app required clear state management. Local storage supports use without a connection, with synchronization handled separately.",
    image: "/projects/workout.png",
    icon: <Smartphone className="text-cyan-400" size={20} />,
    status: "Project",
    isFeatured: true
  },
  {
    id: "grocify",
    title: "Grocify",
    category: "Grocery Shopping App",
    stackCategory: "mern",
    shortDescription: "A MERN grocery app with product browsing, a shopping cart, order tracking, and inventory management.",
    fullDescription: "Grocify covers the grocery shopping flow from browsing products to placing an order. Users can search, filter, and manage their cart. An admin panel handles the product catalog and inventory.",
    stats: [
      { label: "Platform", value: "Web" },
      { label: "Stack", value: "MERN" },
      { label: "Auth", value: "JWT" },
      { label: "Focus", value: "Commerce" }
    ],
    features: [
      "Login with JWT and bcrypt",
      "Product search and filters",
      "Shopping cart and order tracking",
      "Admin inventory management",
      "Responsive web interface"
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Framer Motion"],
    challenges: "Keeping the cart available between visits required persistent state. Local storage preserves cart contents across page sessions.",
    image: "/projects/grocify.png",
    githubLink: "https://github.com/hani8104/grocify",
    icon: <Layers className="text-green-400" size={20} />,
    status: "Completed",
    isFeatured: true
  },
  {
    id: "workout-tracker",
    title: "Workout Tracker",
    category: "Fitness Web App",
    stackCategory: "mern",
    shortDescription: "A web app for recording exercises, sets, and reps, with charts to follow workout progress.",
    fullDescription: "Workout Tracker lets users keep a record of their exercise sessions. Each user has their own activity history, with charts to show progress over time. The application includes APIs for adding, editing, and deleting workout entries.",
    stats: [
      { label: "Platform", value: "Web" },
      { label: "Stack", value: "MERN" },
      { label: "Charts", value: "Recharts" },
      { label: "Focus", value: "Fitness" }
    ],
    features: [
      "Add, edit, and delete workout entries",
      "Progress charts",
      "Individual activity history",
      "Goal tracking",
      "Responsive layouts"
    ],
    techStack: ["MERN Stack", "Tailwind CSS", "Recharts", "Render"],
    challenges: "Turning individual workout entries into useful progress charts required data aggregation. Server-side calculations prepare the data for the interface.",
    image: "/projects/workout.png",
    liveLink: "https://workout-tracker-fawn.vercel.app/",
    liveLinkLabel: "Open app",
    githubLink: "https://github.com/hani8104/workout-tracker",
    icon: <Cpu className="text-orange-400" size={20} />,
    status: "Live",
    isFeatured: false
  }
];
