export const github = "https://github.com/alimohamed171";
export const linkedin = "https://www.linkedin.com/in/alimooh/";
export const project = {
  title: "PC Bundle Builder API",
  url: github + "/pc-builder-api",
  description:
    "A PC build can be worth saving even when the parts don’t fit. This API keeps the draft, explains each conflict and suggests compatible replacements.",
  stack: ["Java 17", "Spring Boot 3", "JWT", "MySQL"],
  checks: [
    "CPU socket",
    "Case form factor",
    "Power headroom",
    "Cooler clearance",
  ],
};
export const apps = [
  {
    name: "MeGo",
    publisher: "Triple Agency",
    id: "com.megoo.mego_mobile",
    category: "Transportation & logistics",
    summary:
      "MeGo brings transportation and logistics services together in one app for Cairo.",
    role: "Full-stack development",
    work: "I fixed AWS and authentication issues and added advance ride booking. After migrating from Redis to Firebase, I measured response times below 4 ms for the migrated flow.",
    images: [0, 1],
    alt: ["MeGo account and trip overview", "Services in the MeGo app"],
  },
  {
    name: "Taxi Watani",
    publisher: "Bareeq Company",
    id: "com.nationaltaxi",
    driver: "com.bob.nationaltaxi_driver",
    category: "Ride booking",
    summary:
      "Riders can book and track a taxi. Drivers use a companion app to receive requests and manage trips.",
    role: "Android development",
    work: "I worked on the Android apps for both riders and drivers.",
    images: [1, 1],
    alt: ["Rider destination picker", "Driver availability map"],
  },
  {
    name: "Goalngo",
    publisher: "Goalngo Technologies Co.",
    id: "com.goalngo_tech.goalngo",
    website: "https://www.goalngo.com/",
    category: "Football recruitment",
    summary:
      "A football network where scouts and clubs can discover players and connect with talent.",
    role: "Android & backend",
    work: "I worked on the Android app, maintained the backend and fixed backend issues affecting the AI feature.",
    images: [0, 1],
    alt: ["Goalngo welcome screen", "Football network search"],
  },
  {
    name: "Wajad",
    publisher: "Wajad Platform",
    id: "com.wajad_app",
    category: "Education",
    summary:
      "An Arabic learning platform that brings study materials together for students.",
    role: "Android releases",
    work: "I published updates to the Android app on Google Play.",
    images: [0, 1],
    alt: ["Wajad introduction", "Wajad subjects and lessons"],
  },
  {
    name: "Diva",
    role: "Android development",
    work: "I contributed to the Android app for Diva’s marketplace.",
    publisher: "Ammar Atallah",
    id: "com.lol.diva",
    category: "Shopping",
    summary:
      "A marketplace for Egyptian brands, with personalized recommendations and product browsing.",
    images: [0, 1],
    alt: ["Diva recommendations", "Product search and filters"],
  },
];
export const roles = [
  [
    "Apr 2026 – Oct 2026",
    "Goalngo",
    "Software Engineer · Part-time",
    "I worked on the Android app, maintained backend services and resolved issues in the AI feature.",
  ],
  [
    "Jan 2025 – Apr 2026",
    "Visions Tech",
    "Software Engineer",
    "I built Kotlin and Jetpack Compose apps. Preventing duplicate API requests cut unnecessary bandwidth use by about 30%.",
  ],
];
export const education = [
  [
    "Oct 2025 – Aug 2026",
    "Information Technology Institute",
    "Enterprise Web Development · Java track",
    "Nine months of Java training, including a multi-client chat server and a servlet-based web application.",
  ],
  [
    "Oct 2021 – May 2025",
    "Helwan University",
    "B.Sc. in Information Systems · Excellent",
    "My graduation project, Maskany, manages university housing, from admissions and room assignments to meal requests.",
  ],
];
export const contact = { location: "Cairo, Egypt", phone: "+20 128 727 2445" };
export const skills = {
  "Java backend": [
    "Spring Core",
    "Spring Boot",
    "Spring MVC",
    "Spring Data JPA",
    "Spring Security",
    "Spring AOP",
    "Jakarta EE",
    "Hibernate",
  ],
  "Programming & design": [
    "Java",
    "Kotlin",
    "Object-oriented programming",
    "Data structures & algorithms",
    "Design patterns",
    "Microservices",
  ],
  "APIs & networking": ["REST APIs", "SOAP", "Socket programming"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB"],
  "Testing & teamwork": [
    "JUnit 5",
    "Mockito",
    "Unit testing",
    "Agile",
    "Scrum",
  ],
  "Tools & infrastructure": [
    "Git",
    "GitHub",
    "Apache Tomcat",
    "Maven",
    "Docker",
    "RabbitMQ",
  ],
};
