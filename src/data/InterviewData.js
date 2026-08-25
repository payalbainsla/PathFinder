export const hrQuestions = [
  {
    id: 1,
    question: "Tell me about yourself.",
    tip: "Structure: Present → Past → Future. 2-3 minutes max.",
    sampleAnswer: "I am a final year B.Tech CSE student from [College]. I have strong skills in Java and Spring Boot, and I have built projects like [Project Name]. I am passionate about backend development and looking for opportunities where I can contribute and grow."
  },
  {
    id: 2,
    question: "What are your strengths?",
    tip: "Choose strengths relevant to the role. Give examples.",
    sampleAnswer: "My biggest strength is problem-solving. When I face a bug in my code, I systematically debug it rather than randomly trying fixes. This helped me resolve a complex database issue in my PathFinder project."
  },
  {
    id: 3,
    question: "What are your weaknesses?",
    tip: "Be honest but show you are working on it. Never say 'I work too hard'.",
    sampleAnswer: "I sometimes overthink before starting a task. But I have been working on this by breaking tasks into smaller steps and setting time limits for planning."
  },
  {
    id: 4,
    question: "Why do you want to join this company?",
    tip: "Research the company before interview. Mention specific things.",
    sampleAnswer: "I admire [Company]'s culture of innovation and the scale at which they operate. I believe my skills in Java backend development align well with the kind of work your engineering team does."
  },
  {
    id: 5,
    question: "Where do you see yourself in 5 years?",
    tip: "Show ambition but be realistic. Align with company growth.",
    sampleAnswer: "In 5 years, I see myself as a senior backend developer, leading a team and building scalable systems. I want to grow with a company that values engineering excellence."
  },
  {
    id: 6,
    question: "Why should we hire you?",
    tip: "This is your sales pitch — be confident, give specific reasons.",
    sampleAnswer: "I bring a combination of strong technical skills in Java and Spring Boot, a project-driven learning approach, and a growth mindset. I am a quick learner and I deliver results."
  },
  {
    id: 7,
    question: "Do you have any questions for us?",
    tip: "Always ask questions — it shows interest. Never say 'No'.",
    sampleAnswer: "Yes — What does the onboarding process look like? What are the biggest technical challenges the team is currently facing?"
  }
];

export const technicalTopics = [
  {
    id: "oops",
    title: "OOP Concepts",
    icon: "🧱",
    questions: [
      { q: "What are the 4 pillars of OOP?", a: "Encapsulation, Abstraction, Inheritance, Polymorphism." },
      { q: "Difference between Abstract class and Interface?", a: "Abstract class can have method implementations; Interface (Java 8+) can have default methods. A class can implement multiple interfaces but extend only one abstract class." },
      { q: "What is method overloading vs overriding?", a: "Overloading — same method name, different parameters (compile time). Overriding — child class redefines parent method (runtime)." },
      { q: "What is polymorphism?", a: "One interface, multiple implementations. Example: Animal reference pointing to Dog/Cat objects." }
    ]
  },
  {
    id: "dsa",
    title: "DSA Basics",
    icon: "📊",
    questions: [
      { q: "What is time complexity?", a: "Measure of how runtime grows with input size. O(1) constant, O(n) linear, O(n²) quadratic." },
      { q: "Difference between Array and LinkedList?", a: "Array — fixed size, O(1) access. LinkedList — dynamic size, O(n) access, O(1) insert/delete at head." },
      { q: "What is a Stack? Where is it used?", a: "LIFO data structure. Used in: function call stack, undo operations, expression evaluation." },
      { q: "What is Binary Search?", a: "Search algorithm on sorted array — divide and conquer. O(log n) time complexity." }
    ]
  },
  {
    id: "java",
    title: "Core Java",
    icon: "☕",
    questions: [
      { q: "What is the difference between == and .equals()?", a: "== compares references (memory address). .equals() compares content/values." },
      { q: "What is a constructor?", a: "Special method called when object is created. Same name as class, no return type." },
      { q: "What is static keyword?", a: "Belongs to class, not object. Static members shared across all instances." },
      { q: "What is Exception handling?", a: "try-catch-finally block. Checked exceptions must be declared. Unchecked (RuntimeException) don't need to be." }
    ]
  },
  {
    id: "springboot",
    title: "Spring Boot",
    icon: "🍃",
    questions: [
      { q: "What is Spring Boot?", a: "Framework that simplifies Spring application setup with auto-configuration, embedded server, and starter dependencies." },
      { q: "What is REST API?", a: "Architectural style for APIs using HTTP methods — GET, POST, PUT, DELETE." },
      { q: "What is @RestController?", a: "Combines @Controller + @ResponseBody. Returns JSON/XML response directly." },
      { q: "What is Dependency Injection?", a: "Design pattern where dependencies are injected by Spring container instead of creating them manually." }
    ]
  },
  {
    id: "dbms",
    title: "DBMS & SQL",
    icon: "🗄️",
    questions: [
      { q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation, Durability — ensures reliable database transactions." },
      { q: "Difference between INNER JOIN and LEFT JOIN?", a: "INNER JOIN — only matching rows. LEFT JOIN — all rows from left table + matching from right." },
      { q: "What is normalization?", a: "Organizing database to reduce redundancy. 1NF, 2NF, 3NF are common forms." },
      { q: "What is an index?", a: "Data structure that speeds up data retrieval. Like a book index — avoids full table scan." }
    ]
  },
  {
    id: "os",
    title: "Operating Systems",
    icon: "💻",
    questions: [
      { q: "What is a process vs thread?", a: "Process — independent program with own memory. Thread — lightweight unit within process, shares memory." },
      { q: "What is deadlock?", a: "Two or more processes waiting for each other's resources — none can proceed." },
      { q: "What is virtual memory?", a: "Technique that uses disk space as RAM extension — allows running programs larger than physical RAM." }
    ]
  }
];

export const companies = [
  {
    id: "tcs",
    name: "TCS",
    type: "Service",
    difficulty: "Easy-Medium",
    color: "#3B82F6",
    process: ["Online Test (Aptitude + Coding)", "Technical Interview", "HR Interview"],
    focusAreas: ["DSA basics", "OOP concepts", "DBMS", "Verbal ability", "Aptitude"],
    tips: [
      "TCS NQT has Aptitude + Programming section — practice both",
      "Coding questions are usually easy (arrays, strings, basic logic)",
      "HR round is very standard — prepare basic HR questions",
      "Good communication skills matter a lot"
    ],
    resources: [
      { name: "TCS NQT Preparation", url: "https://www.tcsion.com" }
    ]
  },
  {
    id: "infosys",
    name: "Infosys",
    type: "Service",
    difficulty: "Easy-Medium",
    color: "#10B981",
    process: ["Online Hackathon/Test", "Technical Interview", "HR Interview"],
    focusAreas: ["Puzzles", "Logical reasoning", "Basic coding", "OOP", "SQL"],
    tips: [
      "InfyTQ certification can directly lead to interview",
      "Focus on puzzles and logical reasoning",
      "Know your projects very well — they ask in depth",
      "Be clear about your basics"
    ],
    resources: [
      { name: "InfyTQ Platform", url: "https://infytq.onlineinfosys.com" }
    ]
  },
  {
    id: "wipro",
    name: "Wipro",
    type: "Service",
    difficulty: "Easy",
    color: "#8B5CF6",
    process: ["NLTH Test", "Technical Interview", "HR Interview"],
    focusAreas: ["Aptitude", "English", "Basic coding", "Core CS subjects"],
    tips: [
      "NLTH (National Level Talent Hunt) — online test",
      "Focus on time management in aptitude",
      "Basic Java/Python questions in technical round",
      "Projects knowledge is important"
    ],
    resources: [
      { name: "Wipro NLTH Prep", url: "https://www.wipro.com/careers/" }
    ]
  },
  {
    id: "amazon",
    name: "Amazon",
    type: "Product",
    difficulty: "Hard",
    color: "#F59E0B",
    process: ["Online Assessment (2 coding)", "Technical Rounds (2-3)", "Bar Raiser", "HR"],
    focusAreas: ["DSA (Trees, Graphs, DP)", "System Design", "Leadership Principles", "Problem solving"],
    tips: [
      "Amazon's 16 Leadership Principles are very important — prepare examples",
      "LeetCode medium-hard level DSA required",
      "System design for senior roles",
      "STAR format for behavioral questions (Situation, Task, Action, Result)"
    ],
    resources: [
      { name: "Amazon Leadership Principles", url: "https://www.amazon.jobs/content/en/our-workplace/leadership-principles" },
      { name: "LeetCode", url: "https://leetcode.com" }
    ]
  },
  {
    id: "google",
    name: "Google",
    type: "Product",
    difficulty: "Very Hard",
    color: "#EF4444",
    process: ["Resume Screening", "Phone Screen", "4-5 Technical Rounds", "Hiring Committee"],
    focusAreas: ["DSA (advanced)", "System Design", "Algorithms", "Problem solving approach"],
    tips: [
      "Think out loud — interviewers want to see your thought process",
      "LeetCode hard level required",
      "Practice on whiteboard/shared editor",
      "Ask clarifying questions before solving"
    ],
    resources: [
      { name: "Google Interview Prep", url: "https://grow.google/certificates/" },
      { name: "LeetCode", url: "https://leetcode.com" }
    ]
  },
  {
    id: "microsoft",
    name: "Microsoft",
    type: "Product",
    difficulty: "Hard",
    color: "#06B6D4",
    process: ["Online Assessment", "3-4 Technical Rounds", "HR Round"],
    focusAreas: ["DSA", "OOP Design", "Problem solving", "Behavioral questions"],
    tips: [
      "Focus on clean, readable code",
      "Explain your approach before coding",
      "Know complexity analysis well",
      "Growth mindset questions — prepare examples"
    ],
    resources: [
      { name: "Microsoft Careers", url: "https://careers.microsoft.com" }
    ]
  }
];

// Mock interview questions with tips and feedback
export const mockQuestions = {
  hr: [
    { 
      q: "Tell me about yourself.", 
      tip: "Structure: Present → Past → Future. Keep it under 2 minutes.",
      feedback: [
        "Good structure with clear narrative",
        "Add specific achievements with numbers",
        "Practice keeping it under 90 seconds"
      ]
    },
    { 
      q: "What are your greatest strengths?", 
      tip: "Give 2-3 strengths with real examples from your projects.",
      feedback: [
        "Good use of examples",
        "Be more specific about measurable impact",
        "Relate strengths to the role"
      ]
    },
    { 
      q: "Why do you want to join this company?", 
      tip: "Research the company. Mention specific products or culture.",
      feedback: [
        "Shows genuine interest",
        "Mention specific company projects",
        "Connect your goals with company mission"
      ]
    },
    { 
      q: "Where do you see yourself in 5 years?", 
      tip: "Be ambitious but realistic. Align with company growth.",
      feedback: [
        "Clear career vision",
        "Show how company growth aligns with your goals",
        "Mention specific skills you want to develop"
      ]
    },
    { 
      q: "Why should we hire you?", 
      tip: "Your 60-second sales pitch. Be confident and specific.",
      feedback: [
        "Confident delivery",
        "Use specific technical achievements",
        "Summarize your unique value proposition"
      ]
    },
    {
      q: "Tell me about a challenge you faced and how you overcame it.",
      tip: "Use STAR method: Situation, Task, Action, Result.",
      feedback: [
        "Good problem-solving demonstration",
        "Quantify the result if possible",
        "Focus more on your specific actions"
      ]
    },
    {
      q: "Do you have any questions for us?",
      tip: "Always ask 2-3 questions. Shows interest and preparation.",
      feedback: [
        "Good curiosity shown",
        "Ask about team culture and tech stack",
        "Avoid asking about salary in first round"
      ]
    }
  ],
  technical: {
    "java-backend": [
      { q: "Explain OOP concepts with real examples.", tip: "Cover all 4 pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.", feedback: ["Good conceptual understanding", "Add code examples", "Relate to your projects"] },
      { q: "Difference between ArrayList and LinkedList in Java?", tip: "Talk about time complexity, memory, and use cases.", feedback: ["Correct technical answer", "Mention Big O notation", "Give a practical use case"] },
      { q: "How does Spring Boot auto-configuration work?", tip: "Mention @SpringBootApplication, @EnableAutoConfiguration.", feedback: ["Shows framework knowledge", "Explain startup process", "Mention customization options"] },
      { q: "Explain REST API design principles.", tip: "Cover: stateless, HTTP methods, status codes, resource naming.", feedback: ["Good REST understanding", "Mention versioning and error handling", "Add security considerations"] },
      { q: "What is JPA and how does it work with Hibernate?", tip: "Explain ORM concept, Entity mapping, Repository pattern.", feedback: ["Good ORM understanding", "Explain Entity relationships", "Mention performance considerations"] }
    ],
    "web-dev": [
      { q: "Explain the difference between let, const, and var in JavaScript.", tip: "Cover scope, hoisting, and mutability.", feedback: ["Good JavaScript knowledge", "Explain temporal dead zone", "Give practical examples"] },
      { q: "What is React Virtual DOM and how does it work?", tip: "Explain reconciliation, diffing algorithm, and re-rendering.", feedback: ["Good React understanding", "Explain when re-renders happen", "Mention optimization techniques"] },
      { q: "What is CSS Flexbox and Grid? When to use which?", tip: "Flexbox = 1D layout, Grid = 2D layout. Give use cases.", feedback: ["Good layout knowledge", "Give real project examples", "Mention browser compatibility"] },
      { q: "Explain event bubbling and event delegation in JavaScript.", tip: "Start from target, bubble up to window. Delegation uses parent.", feedback: ["Good DOM understanding", "Explain stopPropagation", "Give a real use case"] },
      { q: "What are React hooks and why were they introduced?", tip: "Cover useState, useEffect, useContext. Problems they solved.", feedback: ["Good hooks knowledge", "Explain class vs functional components", "Mention custom hooks"] }
    ],
    "ai-ml": [
      { q: "What is the difference between supervised and unsupervised learning?", tip: "Give examples of algorithms for each.", feedback: ["Good ML foundation", "Add specific algorithm examples", "Explain use cases"] },
      { q: "Explain overfitting and how to prevent it.", tip: "Cover regularization, dropout, cross-validation, more data.", feedback: ["Good understanding", "Mention specific techniques with examples", "Explain bias-variance tradeoff"] },
      { q: "What is gradient descent?", tip: "Explain how model learns by minimizing loss function.", feedback: ["Good optimization knowledge", "Explain learning rate impact", "Mention variants: SGD, Adam"] },
      { q: "Difference between precision and recall?", tip: "Use confusion matrix. When to prioritize which metric.", feedback: ["Good metrics knowledge", "Explain F1 score", "Give a medical/spam example"] },
      { q: "What is a neural network and how does it work?", tip: "Explain layers, activation functions, backpropagation.", feedback: ["Good deep learning basics", "Explain activation functions", "Mention practical applications"] }
    ],
    "data-analyst": [
      { q: "Explain the difference between INNER JOIN and LEFT JOIN.", tip: "Use a simple example with 2 tables.", feedback: ["Good SQL knowledge", "Draw the Venn diagram mentally", "Mention NULL handling"] },
      { q: "What is the difference between COUNT(*) and COUNT(column)?", tip: "COUNT(*) counts all rows, COUNT(column) ignores NULLs.", feedback: ["Good SQL understanding", "Explain NULL behavior", "Give practical use case"] },
      { q: "How do you handle missing data in a dataset?", tip: "Cover: drop, mean/median imputation, forward fill, prediction.", feedback: ["Good data cleaning knowledge", "Mention when each method is appropriate", "Explain impact on analysis"] },
      { q: "What is the difference between mean, median, and mode?", tip: "Explain when to use each, especially with skewed data.", feedback: ["Good statistics foundation", "Explain outlier impact", "Give real examples"] },
      { q: "How would you approach an EDA (Exploratory Data Analysis)?", tip: "Cover: shape, dtypes, missing values, distributions, correlations.", feedback: ["Good EDA approach", "Mention visualization tools", "Explain what insights you look for"] }
    ]
  }
};