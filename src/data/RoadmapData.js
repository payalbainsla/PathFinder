import { Code, Brain, BarChart, Coffee, Smartphone, Shield, Cloud, Palette } from "lucide-react";

export const roadmapFields = [
  {
    id: "web-dev",
    title: "Web Development",
    icon: Code,
    color: "#AFA9EC",
    description: "Build websites and web applications",
    prerequisites: [
      "Basic computer operations and file handling",
      "Logical thinking and problem-solving mindset",
      "No prior coding experience needed"
    ],
    steps: [
  {
  stepNumber: 1,
  title: "HTML & CSS Fundamentals",
  description: "Learn structure and styling of web pages — foundation of everything",
   skills: ["HTML", "CSS", "Flexbox", "Grid", "Responsive Design"],
  resources: [
    { 
      name: "Code With Harry — Sigma Web Dev Course", 
      url: "https://www.youtube.com/@CodeWithHarry",
      lang: "Hindi"
    },
    { 
      name: "Sheryians Coding School", 
      url: "https://www.youtube.com/@sheryians",
      lang: "Hindi"
    },
    { 
      name: "Kevin Powell — CSS", 
      url: "https://www.youtube.com/@KevinPowell",
      lang: "English"
    },
    { 
      name: "freeCodeCamp HTML/CSS", 
      url: "https://www.youtube.com/@freecodecamp",
      lang: "English"
    }
  ]
},
  {
    stepNumber: 2,
    title: "JavaScript Basics",
    description: "Learn programming logic, DOM manipulation and events",
     skills: ["JavaScript", "DOM Manipulation", "ES6+", "Fetch API"],
    resources: [
     {
       name: "Code With Harry JavaScript (Hindi)",
      url: "https://www.youtube.com/watch?v=ER9SspLe4Hg&list=PLu0W_9lII9ahR1blWXxgSlL4y9iQBnLpR",
      lang:"Hindi",
     },
     {
        name: "Apna College JavaScript (Hindi)",
        url:"https://www.youtube.com/watch?v=ajdRvxDWH4w&list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW",
        lang:"Hindi",
     },
     {
      name:"Piyush Garg JavaScript (Hindi)",
      url:"https://www.youtube.com/watch?v=5hqLNHCq_l8&list=PLinedj3B30sDFRdgPYvjnBs2JsDdHPIMv",
      lang:"Hindi",
     },
     {
      name:"SuperSimpleDev JavaScript (English)",
      url:"https://www.youtube.com/watch?v=EerdGm-ehJQ",
      lang:"English",
    },
    {
      name:"Bro Code JavaScript (English)",
      url:"https://www.youtube.com/watch?v=lfmg-EJ8gm4",
      lang:"English",
    }
    ]
  },
  {
    stepNumber: 3,
    title: "React.js",
    description: "Build dynamic and reusable UI components",
     skills: ["React", "JSX", "Hooks", "Props & State", "Component Lifecycle"],
    resources: [
      {
        name: "SuperSimpleDev React (English)",
        url: "https://www.youtube.com/watch?v=TtPXvEcE11E",
        lang: "English"
      },
      {
        name: "Sheryians Coding School React (Hindi)",
        url: "https://www.youtube.com/watch?v=3LRZRSIh_KE&t=5203s",
        lang: "Hindi"
      },
      {
        name: "School4U | Programming School React (Hindi)",
        url: "https://www.youtube.com/watch?v=1jmVAv7zMjw&t=8149s",
        lang: "Hindi"
      },
      {
        name: "Programming with Mosh React (English)",
        url: "https://www.youtube.com/watch?v=SqcY0GlETPk",
        lang: "English"
      }
    ]
  },
  {
    stepNumber: 4,
    title: "Git & GitHub",
    description: "Version control — save, track and share your code professionally",
     skills: ["Git", "GitHub", "Branching", "Pull Requests"],
    resources: [
      {
        name: "Apna College Git & GitHub (Hindi)",
        url: "https://www.youtube.com/watch?v=Ez8F0nW6S-w",
        lang: "Hindi"
      },
      {
        name: "Sheryians Coding School Git & GitHub (Hindi)",
        url: "https://www.youtube.com/watch?v=3LRZRSIh_KE&t=5203s",
        lang: "Hindi"
      },
      {
        name: "freeCodeCamp Git & GitHub (English)",
        url: "https://www.youtube.com/watch?v=mAFoROnOfHs",
        lang: "English"
      },
      {
        name: "Kunal Kushwaha Git & GitHub (English)",
        url: "https://www.youtube.com/watch?v=apGV9Kg7ics",
        lang: "English"
      }

    ]
  },
  {
    stepNumber: 5,
    title: "Node.js & Express",
    description: "Build backend servers and REST APIs using JavaScript",
     skills: ["Node.js", "Express.js", "REST APIs", "Middleware"],
    resources: [
     {
      name: "Sheryians Coding School Node.js & Express (Hindi)",
      url:"https://www.youtube.com/watch?v=0IciwnJ6PJI&t=9900s",
      lang:"Hindi",
     },
     {
      name: "freeCodeCamp Node.js & Express (English)",
      url: "https://www.youtube.com/watch?v=KOutPbKc9UM",
      lang: "English"
     },
     {
      name: "Code Step by Step Node.js & Express (Hindi)",
      url: "https://www.youtube.com/watch?v=Eafgk0GbEUg",
      lang: "Hindi"
     },
     {
      name: "JavaScript Mastery Node.js & Express (English)",
      url: "https://www.youtube.com/watch?v=rOpEN1JDaD0",
      lang: "English"
     }
    ]
  },
  {
    stepNumber: 6,
    title: "Database Basics",
    description: "Learn to store and manage data using MySQL or MongoDB",
    skills: ["MySQL", "MongoDB", "CRUD Operations", "Database Design"],
    resources: [
      {
        name: "Apna College MySQL (Hindi)",
        url: "https://www.youtube.com/watch?v=hlGoQC332VM",
      },
      {
        name: "CodeWithHarry MySQL (Hindi)",
        url: "https://www.youtube.com/watch?v=yE6tIle64tU&t=3875s",
      
      },
      {
        name: "Programming with Mosh MySQL (English)",
        url: "https://www.youtube.com/watch?v=7S_tz1z_5bA&t=290s",
      
      },
      {
        name: "Bro Code MongoDB (English)",
        url: "https://www.youtube.com/watch?v=c2M-rlkkT5o",
        
      },
      {
        name: "CodeWithHarry MongoDB (Hindi)",
        url: "https://www.youtube.com/watch?v=M1dKYQ7GsTg&t=130s",
        
      }
    ]
  },
  {
    stepNumber: 7,
    title: "REST APIs",
    description: "Understand how frontend and backend communicate using APIs",
     skills: ["API Design", "HTTP Methods", "JSON", "Postman"],
    resources: [
      {
        name: "Traversy Media REST API Crash Course (English)",
        url: "https://www.youtube.com/watch?v=-0exw-9YJBo"
      },
      {
        name: "Piyush Garg REST API (Hindi)",
        url: "https://www.youtube.com/watch?v=uNCrMvkPUAE",

      },
      {
        name: "Fireship REST API (English)",
        url: "https://www.youtube.com/watch?v=-MTSQjw5DrM"
      }
    ]
  },
  {
    stepNumber: 8,
    title: "Deployment",
    description: "Make your website live on the internet using Netlify or Vercel",
     skills: ["Vercel", "Netlify", "CI/CD Basics", "Environment Variables"],
    resources: [
      {
        name: "Mindly Nova Deployment (Netlify) (English)",
        url: "https://www.youtube.com/watch?v=i842NKGS1FQ"
      },
      {
        name: "School4U | Programming School Deployment (Netlify | Vercel) (Hindi)",
        url: "https://www.youtube.com/watch?v=KuMbhQ4CLQ8"
      },
      {
        name: "KnowledgeBase Deployment (Vercel)  (English)",
        url: "https://www.youtube.com/watch?v=E8xaV6fiTaA",
        
      }
    ]
  }
]
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    icon: Brain,
    color: "#5DCAA5",
    description: "Build intelligent systems and models",
    prerequisites: [
      "Basic Python programming",
      "Basic statistics and probability",
      "Linear algebra fundamentals (helpful, not mandatory)"
    ],
    steps: [
  {
    stepNumber: 1,
    title: "Python for Data Science",
    description: "Learn Python — NumPy, Pandas, Matplotlib",
    skills: ["Python", "NumPy", "Pandas", "Matplotlib"],
    resources: [
      { name: "Sheriyansh AI School — Python for DS",
         url: "https://www.youtube.com/watch?v=_aWbUudZ5Yo&t=14726s", 
        lang: "Hindi" },
      { name: "Code With Harry — Python",
         url: "https://www.youtube.com/watch?v=UrsmFxEIp5k", 
         lang: "Hindi" },
      { name: "Bro Code — Python for Beginners", 
        url: "https://www.youtube.com/watch?v=ix9cRaBkVe0", 
        lang: "English" },
      { name: "Programming with Mosh — Python for Beginners",
         url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc", 
         lang: "English" }
    ]
  },
  {
    stepNumber: 2,
    title: "Mathematics for ML",
    description: "Linear Algebra, Statistics and Probability — foundation of ML",
    skills: ["Linear Algebra", "Statistics", "Probability"],
    resources: [
       { name: "RoboSathi", 
        url: "https://www.youtube.com/playlist?list=PLnpa6KP2ZQxen-R6NytSMigAri7piPhFp",
         lang: "English" },

      { name: "Coding With Sagar", 
        url: "https://www.youtube.com/watch?v=xs3YM5GoGcQ", 
        lang: "Hindi" },

      { name: "Data Dissection",
         url: "https://www.youtube.com/watch?v=cO9xmfsJJu4", 
         lang: "Hindi" }
    ]
  },
  {
    stepNumber: 3,
    title: "Machine Learning Basics",
    description: "Core ML algorithms — regression, classification, clustering",
    skills: ["Scikit-learn", "Regression", "Classification", "Clustering"],
    resources: [
      { name: "WsCube Tech — ML Tutorials",
         url: "https://www.youtube.com/watch?v=LvC68w9JS4Y",
          lang: "Hindi" },

      { name: "freeCodeCamp — ML Full Course", 
        url: "https://www.youtube.com/watch?v=i_LwzRVP7bg", 
        lang: "English" },

      { name: "Sheryians AI School — ML Playlist",
         url: "https://www.youtube.com/playlist?list=PLaldQ9PzZd9qT0KsKJ7yCq70iFFP3MFJ5",
          lang: "Hindi" },

      { name: "by Simplilearn",
         url: "https://www.youtube.com/playlist?list=PLEiEAq2VkUULYYgj13YHUWmRePqiu8Ddy", lang: "English" }
    ]
  },
  {
    stepNumber: 4,
    title: "Deep Learning",
    description: "Neural Networks, CNNs, RNNs using TensorFlow or PyTorch",
    skills: ["Neural Networks", "TensorFlow", "PyTorch", "CNN", "RNN"],
    resources: [
       { name: "freeCodeCamp.org", 
        url: "https://www.youtube.com/watch?v=VyWAvY2CF9c", 
        lang: "English" },

      { name: "Sheryians AI School", 
        url: "https://www.youtube.com/playlist?list=PLaldQ9PzZd9qRfmaHF1SB7E_vDHuYs--f", lang: "Hindi" },

      { name: "fast.ai — Practical Deep Learning", url: "https://www.fast.ai", lang: "English" },

      { name: "by CampusX",
         url: "https://www.youtube.com/playlist?list=PLKnIA16_RmvYuZauWaPlRTC54KxSNLtNn",
          lang: "Hindi" }
    ]
  },
  {
    stepNumber: 5,
    title: "Real Projects on Datasets",
    description: "Apply skills on real-world datasets, build portfolio projects",
    skills: ["Data Cleaning", "EDA", "Model Deployment", "Kaggle"],
    resources: [
      { name: "Alex The Analyst",
         url: "https://www.youtube.com/watch?v=PExdWWcxmro",
          lang: "English" },

      { name: "Data Science Diaries",
         url: "https://www.youtube.com/watch?v=278nPWZNpzY&list=PLfFqtQvlXuWkPN-iHOppHZThreX2mSYH6",
          lang: "Hindi" },

      { name: "Onur Balta — Data Cleaning",
         url: "https://www.youtube.com/watch?v=I7DZP4rVQOU&list=PLTsu3dft3CWhOUPyXdLw8DGy_1l2oK1yy",
          lang: "English" },
    ]
  }
]
     },
    //  
  {
    id: "data-analyst",
    title: "Data Analyst",
    icon: BarChart,
    color: "#F0997B",
    description: "Turn raw data into meaningful insights using analytics tools",
    prerequisites: [ "Basic mathematics and statistics knowledge",
    "Logical thinking and problem-solving mindset",
    "Basic computer operations"],
    steps: [
       {
      stepNumber: 1,
      title: "Excel & Google Sheets",
      description: "Learn spreadsheet basics — data entry, formulas, pivot tables",
      skills: ["Excel", "Pivot Tables", "VLOOKUP", "Google Sheets"],
      resources: [
        { name: "Alex The Analyst — Excel", url: "https://www.youtube.com/@AlexTheAnalyst", lang: "English" },
        { name: "WsCube Tech — Excel Hindi", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 2,
      title: "SQL for Data Analysis",
      description: "Query databases to extract and analyze data",
      skills: ["SQL", "Joins", "Aggregations", "Subqueries"],
      resources: [
        { name: "Alex The Analyst — SQL", url: "https://www.youtube.com/@AlexTheAnalyst", lang: "English" },

        { name: "Apna College — SQL", url: "https://www.youtube.com/@ApnaCollegeOfficial", lang: "Hindi" },

        { name: "freeCodeCamp — SQL Full Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },

    {
      stepNumber: 3,
      title: "Python for Data Analysis",
      description: "Use Pandas, NumPy, Matplotlib for data manipulation and visualization",
      skills: ["Python", "Pandas", "NumPy", "Data Visualization"],
      resources: [
        { name: "CampusX — Python for DS", url: "https://www.youtube.com/@campusx-official", lang: "Hindi" },
        { name: "Krish Naik — Python DS", url: "https://www.youtube.com/@krishnaik06", lang: "Hindi/English" },
        { name: "Corey Schafer — Pandas", url: "https://www.youtube.com/@coreyms", lang: "English" }
      ]
    },
    {
      stepNumber: 4,
      title: "Statistics for Data Analysis",
      description: "Learn descriptive statistics, probability and hypothesis testing",
      skills: ["Descriptive Statistics", "Hypothesis Testing", "Probability"],
      resources: [
        { name: "StatQuest — Statistics", url: "https://www.youtube.com/@statquest", lang: "English" },
        { name: "CampusX — Statistics", url: "https://www.youtube.com/@campusx-official", lang: "Hindi" },
        { name: "Khan Academy — Statistics", url: "https://www.khanacademy.org/math/statistics-probability", lang: "English" }
      ]
    },
    {
      stepNumber: 5,
      title: "Data Visualization",
      description: "Create dashboards and charts using Power BI or Tableau",
      skills: ["Power BI", "Tableau", "Matplotlib", "Seaborn"],
      resources: [
        { name: "Alex The Analyst — Power BI", url: "https://www.youtube.com/@AlexTheAnalyst", lang: "English" },
        { name: "WsCube Tech — Power BI Hindi", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" },
        { name: "freeCodeCamp — Tableau", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 6,
      title: "Real World Projects",
      description: "Build portfolio projects using real datasets — EDA, dashboards",
      skills: ["EDA", "Dashboard Creation", "Data Storytelling"],
      resources: [
        { name: "Kaggle Datasets", url: "https://www.kaggle.com/datasets", lang: "English" },
        { name: "Ken Jee — DS Projects", url: "https://www.youtube.com/@KenJee_DS", lang: "English" },
        { name: "Alex The Analyst — Portfolio Projects", url: "https://www.youtube.com/@AlexTheAnalyst", lang: "English" }
      ]
    }
    ]
  },
  {
    id: "java-backend",
    title: "Java Backend",
    icon: Coffee,
    color: "#ED93B1",
    description: "Build robust, scalable backend systems using Java and Spring Boot",
    prerequisites: [
      "Basic programming logic and problem solving",
    "OOP concepts (Class, Object, Inheritance) — basic understanding",
    "Basic understanding of how web works (HTTP, Request/Response)"
    ],
    steps: [
      {
      stepNumber: 1,
      title: "Core Java Fundamentals",
      description: "Learn Java basics — variables, loops, OOP, collections, exception handling",
      skills: ["Java", "OOP", "Collections", "Exception Handling"],
      resources: [
        { name: "CoderArmy — Java Full Course", url: "https://www.youtube.com/@CoderArmy9", lang: "Hindi" },
        { name: "Telusko — Java Tutorials", url: "https://www.youtube.com/@Telusko", lang: "Hindi/English" },
        { name: "Programming with Mosh — Java", url: "https://www.youtube.com/@programmingwithmosh", lang: "English" },
        { name: "Apna College — Java", url: "https://www.youtube.com/@ApnaCollegeOfficial", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 2,
      title: "Data Structures & Algorithms in Java",
      description: "Learn DSA — arrays, linked lists, trees, sorting — essential for interviews",
      skills: ["Arrays", "Linked Lists", "Trees", "Sorting", "Searching"],
      resources: [
        { name: "CoderArmy — DSA Java", url: "https://www.youtube.com/@CoderArmy9", lang: "Hindi" },
        { name: "Apna College — DSA Java", url: "https://www.youtube.com/@ApnaCollegeOfficial", lang: "Hindi" },
        { name: "freeCodeCamp — DSA Java", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 3,
      title: "Database & SQL",
      description: "Learn MySQL — CRUD operations, joins, relationships, transactions",
      skills: ["MySQL", "JDBC", "CRUD Operations", "Joins"],
      resources: [
        { name: "Apna College — SQL", url: "https://www.youtube.com/@ApnaCollegeOfficial", lang: "Hindi" },
        { name: "WsCube Tech — MySQL", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" },
        { name: "Traversy Media — SQL", url: "https://www.youtube.com/@TraversyMedia", lang: "English" }
      ]
    },
    {
      stepNumber: 4,
      title: "Spring Boot",
      description: "Build production-ready REST APIs using Spring Boot framework",
      skills: ["Spring Boot", "REST APIs", "Dependency Injection", "Annotations"],
      resources: [
        { name: "CoderArmy — Spring Boot", url: "https://www.youtube.com/@CoderArmy9", lang: "Hindi" },
        { name: "Java Techie — Spring Boot", url: "https://www.youtube.com/@Javatechie", lang: "Hindi/English" },
        { name: "Amigoscode — Spring Boot", url: "https://www.youtube.com/@amigoscode", lang: "English" },
        { name: "Java Brains — Spring Boot", url: "https://www.youtube.com/@JavaBrainsChannel", lang: "English" }
      ]
    },
    {
      stepNumber: 5,
      title: "Spring Security & JWT",
      description: "Secure your APIs with authentication and authorization",
      skills: ["Spring Security", "JWT", "Authentication", "Authorization"],
      resources: [
        { name: "Java Techie — Spring Security", url: "https://www.youtube.com/@Javatechie", lang: "Hindi/English" },
        { name: "Amigoscode — Spring Security", url: "https://www.youtube.com/@amigoscode", lang: "English" },
        { name: "Java Brains — Spring Security", url: "https://www.youtube.com/@JavaBrainsChannel", lang: "English" }
      ]
    },
    {
      stepNumber: 6,
      title: "Hibernate & JPA",
      description: "Connect Java application to database using ORM — Hibernate/JPA",
      skills: ["Hibernate", "JPA", "ORM", "Entity Mapping"],
      resources: [
        { name: "Telusko — Hibernate", url: "https://www.youtube.com/@Telusko", lang: "Hindi/English" },
        { name: "Java Brains — JPA", url: "https://www.youtube.com/@JavaBrainsChannel", lang: "English" },
        { name: "in28minutes — Hibernate", url: "https://www.youtube.com/@in28minutes", lang: "English" }
      ]
    },
    {
      stepNumber: 7,
      title: "Microservices & Docker",
      description: "Break monolithic apps into microservices, containerize using Docker",
      skills: ["Microservices", "Docker", "API Gateway", "Service Discovery"],
      resources: [
        { name: "Java Techie — Microservices", url: "https://www.youtube.com/@Javatechie", lang: "Hindi/English" },
        { name: "Amigoscode — Docker Java", url: "https://www.youtube.com/@amigoscode", lang: "English" },
        { name: "in28minutes — Microservices", url: "https://www.youtube.com/@in28minutes", lang: "English" }
      ]
    }
    ]
  },
  {
    id: "app-dev",
    title: "App Development",
    icon: Smartphone,
    color: "#AFA9EC",
    description: "Build mobile apps for Android and iOS using modern frameworks",
    prerequisites: [
       "Basic programming knowledge (any language)",
    "OOP concepts basic understanding",
    "Basic understanding of how mobile apps work"
    ],
    steps: [
      {
      stepNumber: 1,
      title: "Choose Your Path",
      description: "Decide: Android (Kotlin), iOS (Swift), or Cross-platform (Flutter/React Native) — beginners should start with Flutter",
      skills: ["Flutter", "Dart", "React Native", "Mobile Dev Basics"],
      resources: [
        { name: "Fireship — Flutter in 100 Seconds", url: "https://www.youtube.com/@Fireship", lang: "English" },
        { name: "Traversy Media — App Dev Overview", url: "https://www.youtube.com/@TraversyMedia", lang: "English" }
      ]
    },
    {
      stepNumber: 2,
      title: "Dart Programming (Flutter ke liye)",
      description: "Learn Dart language — Flutter ka base language hai",
      skills: ["Dart", "Variables", "Functions", "OOP in Dart"],
      resources: [
        { name: "Flutter Official — Dart Tutorial", url: "https://www.youtube.com/@flutterdev", lang: "English" },
        { name: "Net Ninja — Dart & Flutter", url: "https://www.youtube.com/@NetNinja", lang: "English" },
        { name: "WsCube Tech — Flutter Hindi", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 3,
      title: "Flutter Basics",
      description: "Learn Widgets, Layouts, Navigation, State Management in Flutter",
      skills: ["Widgets", "Layouts", "Navigation", "Flutter UI"],
      resources: [
        { name: "Flutter Official Channel", url: "https://www.youtube.com/@flutterdev", lang: "English" },
        { name: "Net Ninja — Flutter", url: "https://www.youtube.com/@NetNinja", lang: "English" },
        { name: "freeCodeCamp — Flutter Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 4,
      title: "State Management",
      description: "Learn Provider, Riverpod or GetX — manage app data professionally",
      skills: ["Provider", "Riverpod", "GetX", "State Management"],
      resources: [
        { name: "Reso Coder — Riverpod", url: "https://www.youtube.com/@ResoCoder", lang: "English" },
        { name: "Net Ninja — State Management", url: "https://www.youtube.com/@NetNinja", lang: "English" }
      ]
    },
    {
      stepNumber: 5,
      title: "Firebase Integration",
      description: "Add backend features — Authentication, Database, Storage using Firebase",
      skills: ["Firebase", "Authentication", "Firestore", "Storage"],
      resources: [
        { name: "Net Ninja — Flutter & Firebase", url: "https://www.youtube.com/@NetNinja", lang: "English" },
        { name: "freeCodeCamp — Firebase Flutter", url: "https://www.youtube.com/@freecodecamp", lang: "English" },
        { name: "WsCube Tech — Firebase Hindi", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 6,
      title: "REST API Integration",
      description: "Connect your app to backend APIs — fetch and display real data",
      skills: ["HTTP Requests", "JSON Parsing", "Dio Package", "API Integration"],
      resources: [
        { name: "Reso Coder — API Flutter", url: "https://www.youtube.com/@ResoCoder", lang: "English" },
        { name: "Net Ninja — HTTP Requests", url: "https://www.youtube.com/@NetNinja", lang: "English" }
      ]
    },
    {
      stepNumber: 7,
      title: "Publish to Play Store / App Store",
      description: "Build, sign and publish your app on Google Play Store or Apple App Store",
      skills: ["App Signing", "Play Store", "App Store", "Release Build"],
      resources: [
        { name: "Flutter Official — Publishing", url: "https://www.youtube.com/@flutterdev", lang: "English" },
        { name: "freeCodeCamp — Deploy Flutter App", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: Shield,
    color: "#5DCAA5",
    description: "Learn to protect systems, networks and data from cyber attacks",
    prerequisites: [
       "Basic networking knowledge (IP addresses, DNS, HTTP)",
    "Basic Linux command line familiarity",
    "Logical thinking and problem-solving mindset"
    ],
    steps: [
       {
      stepNumber: 1,
      title: "Networking Fundamentals",
      description: "Learn TCP/IP, DNS, HTTP, Firewalls — how internet actually works",
      skills: ["TCP/IP", "DNS", "HTTP/HTTPS", "Firewalls", "Networking Basics"],
      resources: [
        { name: "NetworkChuck — Networking Basics", url: "https://www.youtube.com/@NetworkChuck", lang: "English" },
        { name: "WsCube Tech — Networking Hindi", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" },
        { name: "freeCodeCamp — Computer Networking", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 2,
      title: "Linux Basics",
      description: "Learn Linux OS — terminal commands, file system, permissions (Kali Linux)",
      skills: ["Linux", "Terminal Commands", "File System", "Shell Scripting"],
      resources: [
        { name: "NetworkChuck — Linux for Hackers", url: "https://www.youtube.com/@NetworkChuck", lang: "English" },
        { name: "The Cyber Mentor — Linux Basics", url: "https://www.youtube.com/@TCMSecurityAcademy", lang: "English" },
        { name: "Bitten Tech — Linux Hindi", url: "https://www.youtube.com/@BittenTech", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 3,
      title: "Cybersecurity Fundamentals",
      description: "Learn CIA Triad, types of attacks, encryption, security principles",
      skills: ["CIA Triad", "Encryption", "Threats & Attacks", "Security Principles"],
      resources: [
        { name: "NetworkChuck — Cybersecurity Basics", url: "https://www.youtube.com/@NetworkChuck", lang: "English" },
        { name: "WsCube Tech — Cybersecurity Hindi", url: "https://www.youtube.com/@wscubetech", lang: "Hindi" },
        { name: "freeCodeCamp — Cybersecurity Full Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 4,
      title: "Ethical Hacking & Penetration Testing",
      description: "Learn to legally test systems for vulnerabilities using tools like Metasploit, Burp Suite",
      skills: ["Penetration Testing", "Metasploit", "Burp Suite", "Vulnerability Assessment"],
      resources: [
        { name: "The Cyber Mentor — Ethical Hacking", url: "https://www.youtube.com/@TCMSecurityAcademy", lang: "English" },
        { name: "HackerSploit — Penetration Testing", url: "https://www.youtube.com/@HackerSploit", lang: "English" },
        { name: "Bitten Tech — Ethical Hacking Hindi", url: "https://www.youtube.com/@BittenTech", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 5,
      title: "Web Application Security",
      description: "Learn OWASP Top 10 — SQL Injection, XSS, CSRF and how to prevent them",
      skills: ["OWASP Top 10", "SQL Injection", "XSS", "CSRF"],
      resources: [
        { name: "The Cyber Mentor — Web App Hacking", url: "https://www.youtube.com/@TCMSecurityAcademy", lang: "English" },
        { name: "John Hammond — Web Security", url: "https://www.youtube.com/@_JohnHammond", lang: "English" },
        { name: "NetworkChuck — Web Security", url: "https://www.youtube.com/@NetworkChuck", lang: "English" }
      ]
    },
    {
      stepNumber: 6,
      title: "CTF Challenges & Practice",
      description: "Practice real hacking challenges on TryHackMe and HackTheBox platforms",
      skills: ["TryHackMe", "HackTheBox", "CTF", "Security Tools"],
      resources: [
        { name: "John Hammond — TryHackMe", url: "https://www.youtube.com/@_JohnHammond", lang: "English" },
        { name: "IppSec — HackTheBox", url: "https://www.youtube.com/@ippsec", lang: "English" },
        { name: "TryHackMe Platform", url: "https://tryhackme.com", lang: "English" }
      ]
    }
    ]
  },
  {
    id: "cloud-devops",
    title: "Cloud / DevOps",
    icon: Cloud,
    color: "#F0997B",
    description: "Learn to deploy, manage and automate applications on cloud infrastructure",
    prerequisites: [
      "Basic Linux command line knowledge",
    "Basic understanding of networking (IP, DNS, HTTP)",
    "Any programming language basics (Python preferred)"
    ],
    steps: [
      {
      stepNumber: 1,
      title: "Linux Fundamentals",
      description: "Master Linux commands, file system, shell scripting — DevOps ka base",
      skills: ["Linux", "Shell Scripting", "Terminal", "File Permissions"],
      resources: [
        { name: "NetworkChuck — Linux for Hackers", url: "https://www.youtube.com/@NetworkChuck", lang: "English" },
        { name: "TrainWithShubham — Linux Hindi", url: "https://www.youtube.com/@TrainWithShubham", lang: "Hindi" },
        { name: "freeCodeCamp — Linux Full Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 2,
      title: "Git & Version Control",
      description: "Learn Git — branching, merging, pull requests — collaborative coding",
      skills: ["Git", "GitHub", "Branching", "Pull Requests"],
      resources: [
        { name: "Kunal Kushwaha — Git & GitHub", url: "https://www.youtube.com/@KunalKushwaha", lang: "Hindi/English" },
        { name: "Traversy Media — Git Crash Course", url: "https://www.youtube.com/@TraversyMedia", lang: "English" }
      ]
    },
    {
      stepNumber: 3,
      title: "Docker & Containers",
      description: "Learn containerization — package apps with all dependencies using Docker",
      skills: ["Docker", "Containers", "Dockerfile", "Docker Compose"],
      resources: [
        { name: "TechWorld with Nana — Docker", url: "https://www.youtube.com/@TechWorldwithNana", lang: "English" },
        { name: "TrainWithShubham — Docker Hindi", url: "https://www.youtube.com/@TrainWithShubham", lang: "Hindi" },
        { name: "freeCodeCamp — Docker Full Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 4,
      title: "Kubernetes",
      description: "Learn container orchestration — manage and scale apps using Kubernetes",
      skills: ["Kubernetes", "Pods", "Services", "Deployments", "Helm"],
      resources: [
        { name: "TechWorld with Nana — Kubernetes", url: "https://www.youtube.com/@TechWorldwithNana", lang: "English" },
        { name: "KodeKloud — Kubernetes", url: "https://www.youtube.com/@KodeKloud", lang: "English" },
        { name: "TrainWithShubham — Kubernetes Hindi", url: "https://www.youtube.com/@TrainWithShubham", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 5,
      title: "CI/CD Pipelines",
      description: "Automate testing and deployment using Jenkins, GitHub Actions",
      skills: ["Jenkins", "GitHub Actions", "CI/CD Pipeline", "Automation"],
      resources: [
        { name: "TechWorld with Nana — Jenkins", url: "https://www.youtube.com/@TechWorldwithNana", lang: "English" },
        { name: "TrainWithShubham — CI/CD Hindi", url: "https://www.youtube.com/@TrainWithShubham", lang: "Hindi" },
        { name: "freeCodeCamp — GitHub Actions", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 6,
      title: "Cloud Platform — AWS",
      description: "Learn AWS core services — EC2, S3, RDS, Lambda, IAM — most in-demand cloud",
      skills: ["AWS", "EC2", "S3", "RDS", "Lambda", "IAM"],
      resources: [
        { name: "NetworkChuck — AWS", url: "https://www.youtube.com/@NetworkChuck", lang: "English" },
        { name: "TrainWithShubham — AWS Hindi", url: "https://www.youtube.com/@TrainWithShubham", lang: "Hindi" },
        { name: "freeCodeCamp — AWS Full Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" }
      ]
    },
    {
      stepNumber: 7,
      title: "Infrastructure as Code",
      description: "Learn Terraform — manage cloud infrastructure using code, not manual clicks",
      skills: ["Terraform", "IaC", "Cloud Infrastructure", "Configuration Management"],
      resources: [
        { name: "TechWorld with Nana — Terraform", url: "https://www.youtube.com/@TechWorldwithNana", lang: "English" },
        { name: "freeCodeCamp — Terraform Course", url: "https://www.youtube.com/@freecodecamp", lang: "English" },
        { name: "KodeKloud — Terraform", url: "https://www.youtube.com/@KodeKloud", lang: "English" }
      ]
    }
    ]
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    icon: Palette,
    color: "#ED93B1",
    description: "Design beautiful, user-friendly interfaces and experiences",
    prerequisites: [
       "Basic understanding of how apps and websites work",
    "Creative thinking and attention to detail",
    "No coding required — but basic HTML/CSS is a plus"
    ],
    steps: [
       {
      stepNumber: 1,
      title: "Design Fundamentals",
      description: "Learn color theory, typography, spacing, visual hierarchy — design ki basic language",
      skills: ["Color Theory", "Typography", "Spacing", "Visual Hierarchy"],
      resources: [
        { name: "Ansh Mehra — UI/UX Hindi", url: "https://www.youtube.com/@AnshMehra", lang: "Hindi" },
        { name: "DesignCourse — UI Fundamentals", url: "https://www.youtube.com/@DesignCourse", lang: "English" },
        { name: "The Futur — Design Basics", url: "https://www.youtube.com/@thefutur", lang: "English" }
      ]
    },
    {
      stepNumber: 2,
      title: "Figma — Design Tool",
      description: "Learn Figma — industry standard design tool for UI screens, prototypes and design systems",
      skills: ["Figma", "Frames", "Components", "Auto Layout", "Prototyping"],
      resources: [
        { name: "Figma Official Channel", url: "https://www.youtube.com/@Figma", lang: "English" },
        { name: "Ansh Mehra — Figma Hindi", url: "https://www.youtube.com/@AnshMehra", lang: "Hindi" },
        { name: "DesignCourse — Figma Course", url: "https://www.youtube.com/@DesignCourse", lang: "English" },
        { name: "Flux Academy — Figma Basics", url: "https://www.youtube.com/@FluxAcademy", lang: "English" }
      ]
    },
    {
      stepNumber: 3,
      title: "UX Research & User Thinking",
      description: "Learn user personas, user journeys, wireframes, usability testing",
      skills: ["User Personas", "User Journey", "Wireframes", "Usability Testing"],
      resources: [
        { name: "Ansh Mehra — UX Research", url: "https://www.youtube.com/@AnshMehra", lang: "Hindi" },
        { name: "The Futur — UX Thinking", url: "https://www.youtube.com/@thefutur", lang: "English" },
        { name: "DesignCourse — UX Crash Course", url: "https://www.youtube.com/@DesignCourse", lang: "English" }
      ]
    },
    {
      stepNumber: 4,
      title: "UI Design — App & Web Screens",
      description: "Design real mobile and web app screens — buttons, cards, navigation, forms",
      skills: ["UI Design", "Mobile Design", "Web Design", "Design Patterns"],
      resources: [
        { name: "Ansh Mehra — UI Design Hindi", url: "https://www.youtube.com/@AnshMehra", lang: "Hindi" },
        { name: "DesignCourse — UI Projects", url: "https://www.youtube.com/@DesignCourse", lang: "English" },
        { name: "Mizko — Figma UI Design", url: "https://www.youtube.com/@Mizko", lang: "English" }
      ]
    },
    {
      stepNumber: 5,
      title: "Design Systems & Components",
      description: "Build reusable component libraries — buttons, typography, color systems",
      skills: ["Design System", "Component Library", "Style Guide", "Tokens"],
      resources: [
        { name: "Figma Official — Design Systems", url: "https://www.youtube.com/@Figma", lang: "English" },
        { name: "Mizko — Design System Series", url: "https://www.youtube.com/@Mizko", lang: "English" }
      ]
    },
    {
      stepNumber: 6,
      title: "Prototyping & Interactions",
      description: "Add clickable flows and animations to your designs in Figma",
      skills: ["Interactive Prototypes", "Animations", "Micro-interactions", "User Flow"],
      resources: [
        { name: "Figma Official — Prototyping", url: "https://www.youtube.com/@Figma", lang: "English" },
        { name: "DesignCourse — Figma Prototypes", url: "https://www.youtube.com/@DesignCourse", lang: "English" },
        { name: "Ansh Mehra — Prototyping Hindi", url: "https://www.youtube.com/@AnshMehra", lang: "Hindi" }
      ]
    },
    {
      stepNumber: 7,
      title: "Portfolio & Career",
      description: "Build a design portfolio, get freelance clients or UI/UX job",
      skills: ["Portfolio", "Case Studies", "Freelancing", "Design Career"],
      resources: [
        { name: "Ansh Mehra — Design Career Hindi", url: "https://www.youtube.com/@AnshMehra", lang: "Hindi" },
        { name: "The Futur — Design Business", url: "https://www.youtube.com/@thefutur", lang: "English" },
        { name: "Flux Academy — Portfolio Tips", url: "https://www.youtube.com/@FluxAcademy", lang: "English" }
      ]
    }
    ]
  }
];