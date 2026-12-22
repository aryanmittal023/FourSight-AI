"use strict";

/* =====================================================
   FOUR SIGHT AI - MAIN JAVASCRIPT
   ===================================================== */

/* ================= PAGE NAVIGATION ================= */

const pageTitles = {
    dashboard: {
        title: "Dashboard",
        subtitle: "Welcome back! Here's your learning overview."
    },
    skills: {
        title: "Skill Analysis",
        subtitle: "Understand your technical strengths."
    },
    academics: {
        title: "Academics",
        subtitle: "Monitor your academic progress."
    },
    projects: {
        title: "Projects",
        subtitle: "Manage and showcase your projects."
    },
    interview: {
        title: "Interview Preparation",
        subtitle: "Prepare for technical and HR interviews."
    },
    career: {
        title: "Career Readiness",
        subtitle: "Build skills and prepare for your future career."
    },
    recommendations: {
        title: "AI Recommendations",
        subtitle: "Suggestions to improve your career readiness."
    }
};

function showPage(pageId, clickedButton) {
    const sections = document.querySelectorAll(".section");
    const navItems = document.querySelectorAll(".nav-item");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    navItems.forEach(item => {
        item.classList.remove("active");
    });

    const selectedSection = document.getElementById(pageId);

    if (!selectedSection) {
        console.error("Page not found:", pageId);
        return;
    }

    selectedSection.classList.add("active");

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        const matchingButton = Array.from(navItems).find(button =>
            button.getAttribute("onclick")?.includes(`'${pageId}'`)
        );

        if (matchingButton) {
            matchingButton.classList.add("active");
        }
    }

    const title = document.getElementById("pageTitle");
    const subtitle = document.getElementById("pageSubtitle");

    if (pageTitles[pageId]) {
        if (title) title.textContent = pageTitles[pageId].title;
        if (subtitle) subtitle.textContent = pageTitles[pageId].subtitle;
    }

    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
        sidebar.classList.remove("show");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ================= MOBILE SIDEBAR ================= */

function toggleMenu() {
    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
        sidebar.classList.toggle("show");
    }
}

/* ================= DARK / LIGHT THEME ================= */

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    const themeButton = document.getElementById("themeToggle");

    if (themeButton) {
        themeButton.textContent = isDark ? "☀" : "☾";
    }

    try {
        localStorage.setItem("foursight-theme", isDark ? "dark" : "light");
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

    updateChartsTheme();
}

function loadTheme() {
    try {
        const savedTheme = localStorage.getItem("foursight-theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");

            const themeButton = document.getElementById("themeToggle");

            if (themeButton) {
                themeButton.textContent = "☀";
            }
        }
    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }
}

/* ================= CAREER LEARNING DATA ================= */

const CAREER_TRACKS = [

    {
        id: "c",
        title: "C Programming",
        category: "programming",
        icon: "C",
        level: "Beginner",
        description: "Learn programming fundamentals using C language.",
        topics: [
            "Variables and Data Types",
            "Operators and Expressions",
            "Conditional Statements",
            "Loops",
            "Functions",
            "Arrays and Strings",
            "Pointers",
            "Structures and Unions",
            "File Handling"
        ],
        benefits: [
            "Develops strong programming fundamentals.",
            "Helps understand memory and pointers.",
            "Builds a foundation for learning other languages."
        ],
        roles: [
            "Programming Trainee",
            "Software Developer Trainee",
            "Embedded Systems Beginner"
        ],
        resources: [
            {
                name: "Programiz C Tutorial",
                url: "https://www.programiz.com/c-programming"
            },
            {
                name: "GeeksforGeeks C Programming",
                url: "https://www.geeksforgeeks.org/c/"
            }
        ]
    },

    {
        id: "cpp",
        title: "C++ Programming",
        category: "programming",
        icon: "C++",
        level: "Beginner to Intermediate",
        description: "Learn C++ programming, object-oriented concepts and STL.",
        topics: [
            "C++ Basics",
            "Variables and Data Types",
            "Functions",
            "Arrays and Strings",
            "Pointers and References",
            "Classes and Objects",
            "Inheritance",
            "Polymorphism",
            "STL",
            "Exception Handling"
        ],
        benefits: [
            "Useful for competitive programming.",
            "Helps build strong DSA concepts.",
            "Introduces object-oriented programming."
        ],
        roles: [
            "C++ Developer",
            "Software Engineer",
            "Competitive Programmer"
        ],
        resources: [
            {
                name: "Learn C++",
                url: "https://www.learncpp.com/"
            },
            {
                name: "Programiz C++ Tutorial",
                url: "https://www.programiz.com/cpp-programming"
            }
        ]
    },

    {
        id: "java",
        title: "Java Programming",
        category: "programming",
        icon: "J",
        level: "Beginner to Advanced",
        description: "Learn Java from fundamentals to object-oriented programming.",
        topics: [
            "Java Basics",
            "Variables and Data Types",
            "Control Statements",
            "Methods",
            "Arrays and Strings",
            "Classes and Objects",
            "Inheritance",
            "Polymorphism",
            "Abstraction and Encapsulation",
            "Exception Handling",
            "Collections Framework",
            "Multithreading",
            "File Handling"
        ],
        benefits: [
            "Widely used in enterprise applications.",
            "Useful for backend development.",
            "Strong choice for technical interviews."
        ],
        roles: [
            "Java Developer",
            "Backend Developer",
            "Software Engineer"
        ],
        resources: [
            {
                name: "Oracle Java Tutorials",
                url: "https://docs.oracle.com/javase/tutorial/"
            },
            {
                name: "W3Schools Java",
                url: "https://www.w3schools.com/java/"
            }
        ]
    },

    {
        id: "python",
        title: "Python Programming",
        category: "programming",
        icon: "Py",
        level: "Beginner",
        description: "Learn Python for software development, automation and data applications.",
        topics: [
            "Python Syntax",
            "Variables and Data Types",
            "Conditional Statements",
            "Loops",
            "Functions",
            "Lists and Tuples",
            "Dictionaries and Sets",
            "OOP in Python",
            "Modules and Packages",
            "File Handling",
            "Exception Handling"
        ],
        benefits: [
            "Beginner-friendly programming language.",
            "Useful in automation and data analysis.",
            "Foundation for AI and machine learning."
        ],
        roles: [
            "Python Developer",
            "Automation Developer",
            "Junior Software Developer"
        ],
        resources: [
            {
                name: "Official Python Tutorial",
                url: "https://docs.python.org/3/tutorial/"
            },
            {
                name: "Programiz Python",
                url: "https://www.programiz.com/python-programming"
            }
        ]
    },

    {
        id: "dsa-cpp",
        title: "DSA with C++",
        category: "dsa",
        icon: "DS",
        level: "Intermediate",
        description: "Learn data structures and algorithms using C++.",
        topics: [
            "Time and Space Complexity",
            "Arrays",
            "Strings",
            "Searching and Sorting",
            "Linked Lists",
            "Stacks and Queues",
            "Recursion and Backtracking",
            "Trees and BST",
            "Heaps",
            "Graphs",
            "Dynamic Programming"
        ],
        benefits: [
            "Improves coding and logical thinking.",
            "Important for technical placement rounds.",
            "Helps solve competitive programming problems."
        ],
        roles: [
            "Software Development Engineer",
            "Software Engineer",
            "Competitive Programmer"
        ],
        resources: [
            {
                name: "GeeksforGeeks DSA",
                url: "https://www.geeksforgeeks.org/data-structures/"
            },
            {
                name: "LeetCode",
                url: "https://leetcode.com/"
            }
        ]
    },

    {
        id: "dsa-java",
        title: "DSA with Java",
        category: "dsa",
        icon: "DJ",
        level: "Intermediate",
        description: "Practice data structures and algorithms using Java.",
        topics: [
            "Java Collections",
            "Complexity Analysis",
            "Arrays and Strings",
            "Searching and Sorting",
            "Linked Lists",
            "Stacks and Queues",
            "Recursion",
            "Trees and Binary Search Trees",
            "Graphs",
            "Greedy Algorithms",
            "Dynamic Programming"
        ],
        benefits: [
            "Improves Java coding ability.",
            "Useful for product-based company interviews.",
            "Builds algorithmic thinking."
        ],
        roles: [
            "Java Developer",
            "Software Engineer",
            "Backend Developer"
        ],
        resources: [
            {
                name: "Java DSA - GeeksforGeeks",
                url: "https://www.geeksforgeeks.org/dsa-with-java/"
            },
            {
                name: "LeetCode",
                url: "https://leetcode.com/"
            }
        ]
    },

    {
        id: "dsa-core",
        title: "Core DSA Concepts",
        category: "dsa",
        icon: "DSA",
        level: "Intermediate",
        description: "Understand the fundamental concepts of data structures and algorithms.",
        topics: [
            "Algorithm Analysis",
            "Big O Notation",
            "Arrays",
            "Linked Lists",
            "Stacks",
            "Queues",
            "Trees",
            "Graphs",
            "Hashing",
            "Searching",
            "Sorting",
            "Dynamic Programming"
        ],
        benefits: [
            "Strengthens problem-solving ability.",
            "Helps in coding interviews.",
            "Useful across multiple programming languages."
        ],
        roles: [
            "Software Engineer",
            "SDE Trainee",
            "Algorithm Developer"
        ],
        resources: [
            {
                name: "VisuAlgo",
                url: "https://visualgo.net/en"
            },
            {
                name: "GeeksforGeeks DSA",
                url: "https://www.geeksforgeeks.org/data-structures/"
            }
        ]
    },

    {
        id: "html-css",
        title: "HTML and CSS",
        category: "web",
        icon: "HC",
        level: "Beginner",
        description: "Learn the structure and styling of modern websites.",
        topics: [
            "HTML Document Structure",
            "HTML Elements and Attributes",
            "Forms and Tables",
            "Semantic HTML",
            "CSS Selectors",
            "Box Model",
            "Flexbox",
            "CSS Grid",
            "Responsive Design",
            "CSS Animations"
        ],
        benefits: [
            "Foundation of frontend development.",
            "Helps create responsive websites.",
            "Useful for building personal projects."
        ],
        roles: [
            "Frontend Developer Trainee",
            "Web Designer",
            "UI Developer"
        ],
        resources: [
            {
                name: "MDN HTML",
                url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
            },
            {
                name: "MDN CSS",
                url: "https://developer.mozilla.org/en-US/docs/Web/CSS"
            }
        ]
    },

    {
        id: "javascript",
        title: "JavaScript",
        category: "web",
        icon: "JS",
        level: "Beginner to Advanced",
        description: "Learn the programming language used to make websites interactive.",
        topics: [
            "JavaScript Basics",
            "Variables and Data Types",
            "Functions",
            "Arrays and Objects",
            "DOM Manipulation",
            "Events",
            "ES6 Features",
            "Promises",
            "Async and Await",
            "Fetch API",
            "Local Storage",
            "Error Handling"
        ],
        benefits: [
            "Essential for frontend development.",
            "Used in both frontend and backend.",
            "Foundation for React and Node.js."
        ],
        roles: [
            "Frontend Developer",
            "JavaScript Developer",
            "Web Developer"
        ],
        resources: [
            {
                name: "MDN JavaScript",
                url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
            },
            {
                name: "JavaScript.info",
                url: "https://javascript.info/"
            }
        ]
    },

    {
        id: "react",
        title: "React.js",
        category: "web",
        icon: "R",
        level: "Intermediate",
        description: "Learn component-based frontend development using React.",
        topics: [
            "React Introduction",
            "Components",
            "JSX",
            "Props",
            "State",
            "Event Handling",
            "Conditional Rendering",
            "Lists and Keys",
            "Hooks",
            "React Router",
            "Context API",
            "API Integration",
            "State Management"
        ],
        benefits: [
            "Used to build modern user interfaces.",
            "Helps create reusable components.",
            "Popular in frontend development jobs."
        ],
        roles: [
            "React Developer",
            "Frontend Developer",
            "UI Developer"
        ],
        resources: [
            {
                name: "React Official Documentation",
                url: "https://react.dev/learn"
            },
            {
                name: "W3Schools React",
                url: "https://www.w3schools.com/react/"
            }
        ]
    },

    {
        id: "node",
        title: "Node.js",
        category: "web",
        icon: "N",
        level: "Intermediate",
        description: "Learn server-side JavaScript development using Node.js.",
        topics: [
            "Node.js Introduction",
            "Node.js Installation",
            "Modules",
            "NPM",
            "File System",
            "Events",
            "HTTP Module",
            "Asynchronous Programming",
            "Environment Variables",
            "Creating Servers"
        ],
        benefits: [
            "Enables backend development using JavaScript.",
            "Useful for building APIs.",
            "Works well with React applications."
        ],
        roles: [
            "Node.js Developer",
            "Backend Developer",
            "Full Stack Developer"
        ],
        resources: [
            {
                name: "Node.js Official Docs",
                url: "https://nodejs.org/en/learn"
            },
            {
                name: "W3Schools Node.js",
                url: "https://www.w3schools.com/nodejs/"
            }
        ]
    },

    {
        id: "express",
        title: "Express.js",
        category: "web",
        icon: "EX",
        level: "Intermediate",
        description: "Build backend applications and REST APIs with Express.js.",
        topics: [
            "Express Introduction",
            "Creating a Server",
            "Routing",
            "Middleware",
            "Request and Response",
            "REST APIs",
            "Error Handling",
            "Authentication",
            "JWT Basics",
            "API Integration"
        ],
        benefits: [
            "Simplifies backend development.",
            "Useful for creating REST APIs.",
            "Commonly used in MERN stack projects."
        ],
        roles: [
            "Backend Developer",
            "Node.js Developer",
            "MERN Stack Developer"
        ],
        resources: [
            {
                name: "Express Official Guide",
                url: "https://expressjs.com/en/guide/routing.html"
            },
            {
                name: "MDN Express Tutorial",
                url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs"
            }
        ]
    },

    {
        id: "mongodb",
        title: "MongoDB",
        category: "database",
        icon: "DB",
        level: "Beginner to Intermediate",
        description: "Learn NoSQL database concepts and MongoDB operations.",
        topics: [
            "Database Fundamentals",
            "NoSQL Concepts",
            "Documents and Collections",
            "CRUD Operations",
            "Queries",
            "Filtering and Sorting",
            "Indexes",
            "Aggregation",
            "MongoDB Atlas",
            "Database Integration"
        ],
        benefits: [
            "Useful for modern web applications.",
            "Works with Node.js applications.",
            "Important part of the MERN stack."
        ],
        roles: [
            "Database Developer Trainee",
            "Backend Developer",
            "MERN Stack Developer"
        ],
        resources: [
            {
                name: "MongoDB University",
                url: "https://learn.mongodb.com/"
            },
            {
                name: "MongoDB Documentation",
                url: "https://www.mongodb.com/docs/"
            }
        ]
    },

    {
        id: "sql",
        title: "SQL and DBMS",
        category: "database",
        icon: "SQL",
        level: "Beginner to Intermediate",
        description: "Learn relational databases, SQL queries and database concepts.",
        topics: [
            "DBMS Fundamentals",
            "Database Models",
            "Tables and Relationships",
            "DDL Commands",
            "DML Commands",
            "DQL Commands",
            "Joins",
            "Subqueries",
            "Constraints",
            "Normalization",
            "Transactions",
            "Indexing"
        ],
        benefits: [
            "Important for backend development.",
            "Frequently asked in technical interviews.",
            "Useful for working with structured data."
        ],
        roles: [
            "SQL Developer",
            "Database Administrator Trainee",
            "Backend Developer"
        ],
        resources: [
            {
                name: "W3Schools SQL",
                url: "https://www.w3schools.com/sql/"
            },
            {
                name: "SQLBolt",
                url: "https://sqlbolt.com/"
            }
        ]
    },

    {
        id: "oops",
        title: "Object Oriented Programming",
        category: "core",
        icon: "OOP",
        level: "Intermediate",
        description: "Understand the four pillars and practical concepts of OOP.",
        topics: [
            "Classes and Objects",
            "Encapsulation",
            "Inheritance",
            "Polymorphism",
            "Abstraction",
            "Constructors",
            "Method Overloading",
            "Method Overriding",
            "Interfaces",
            "Access Modifiers"
        ],
        benefits: [
            "Important for software development.",
            "Frequently asked in interviews.",
            "Helps design maintainable applications."
        ],
        roles: [
            "Software Developer",
            "Java Developer",
            "Application Developer"
        ],
        resources: [
            {
                name: "GeeksforGeeks OOP",
                url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/"
            },
            {
                name: "W3Schools Java OOP",
                url: "https://www.w3schools.com/java/java_oop.asp"
            }
        ]
    },

    {
        id: "os",
        title: "Operating Systems",
        category: "core",
        icon: "OS",
        level: "Intermediate",
        description: "Understand how operating systems manage computer resources.",
        topics: [
            "OS Introduction",
            "Process Management",
            "Process Scheduling",
            "Threads",
            "CPU Scheduling",
            "Deadlocks",
            "Memory Management",
            "Virtual Memory",
            "Paging",
            "Segmentation",
            "File Systems",
            "Synchronization"
        ],
        benefits: [
            "Important for technical interviews.",
            "Helps understand computer resource management.",
            "Useful for software engineering fundamentals."
        ],
        roles: [
            "Software Engineer",
            "System Programmer Trainee",
            "Technical Support Engineer"
        ],
        resources: [
            {
                name: "OSTEP Book",
                url: "https://pages.cs.wisc.edu/~remzi/OSTEP/"
            },
            {
                name: "GeeksforGeeks OS",
                url: "https://www.geeksforgeeks.org/operating-systems/"
            }
        ]
    },

    {
        id: "cn",
        title: "Computer Networks",
        category: "core",
        icon: "CN",
        level: "Intermediate",
        description: "Learn how computers communicate over networks.",
        topics: [
            "Network Fundamentals",
            "OSI Model",
            "TCP/IP Model",
            "IP Addressing",
            "Subnetting",
            "TCP and UDP",
            "DNS",
            "HTTP and HTTPS",
            "Routing",
            "Switching",
            "Network Security"
        ],
        benefits: [
            "Frequently covered in interviews.",
            "Useful for understanding web communication.",
            "Foundation for networking concepts."
        ],
        roles: [
            "Network Engineer Trainee",
            "Software Engineer",
            "Network Support Engineer"
        ],
        resources: [
            {
                name: "GeeksforGeeks Computer Networks",
                url: "https://www.geeksforgeeks.org/computer-network-tutorials/"
            },
            {
                name: "Cisco Networking Basics",
                url: "https://www.netacad.com/"
            }
        ]
    },

    {
        id: "git",
        title: "Git and GitHub",
        category: "tools",
        icon: "GH",
        level: "Beginner",
        description: "Learn version control and collaborative development.",
        topics: [
            "Version Control",
            "Git Installation",
            "Git Init",
            "Git Add and Commit",
            "Git Branches",
            "Merge",
            "Git Push and Pull",
            "GitHub Repositories",
            "Pull Requests",
            "Collaboration"
        ],
        benefits: [
            "Helps manage project code.",
            "Useful for team collaboration.",
            "Important for maintaining a developer portfolio."
        ],
        roles: [
            "Frontend Developer",
            "Backend Developer",
            "Software Developer"
        ],
        resources: [
            {
                name: "Git Official Documentation",
                url: "https://git-scm.com/doc"
            },
            {
                name: "GitHub Skills",
                url: "https://skills.github.com/"
            }
        ]
    },

    {
        id: "system-design",
        title: "System Design",
        category: "core",
        icon: "SD",
        level: "Advanced",
        description: "Learn how scalable software systems are designed.",
        topics: [
            "System Design Fundamentals",
            "Scalability",
            "Load Balancing",
            "Caching",
            "Database Scaling",
            "Replication",
            "Sharding",
            "Message Queues",
            "Microservices",
            "System Architecture"
        ],
        benefits: [
            "Helps understand large software systems.",
            "Useful for advanced technical interviews.",
            "Develops architectural thinking."
        ],
        roles: [
            "Software Engineer",
            "Backend Engineer",
            "System Design Engineer"
        ],
        resources: [
            {
                name: "System Design Primer",
                url: "https://github.com/donnemartin/system-design-primer"
            },
            {
                name: "ByteByteGo",
                url: "https://bytebytego.com/"
            }
        ]
    },

    {
        id: "cloud",
        title: "Cloud Computing",
        category: "tools",
        icon: "CL",
        level: "Beginner to Intermediate",
        description: "Understand cloud computing and modern deployment concepts.",
        topics: [
            "Cloud Computing Basics",
            "IaaS, PaaS and SaaS",
            "Virtualization",
            "Cloud Storage",
            "Compute Services",
            "Networking Basics",
            "Deployment",
            "Security Basics",
            "AWS Fundamentals",
            "Cloud Architecture"
        ],
        benefits: [
            "Useful for modern application deployment.",
            "Helps understand scalable infrastructure.",
            "Adds value to software development skills."
        ],
        roles: [
            "Cloud Support Associate",
            "Cloud Engineer Trainee",
            "DevOps Trainee"
        ],
        resources: [
            {
                name: "AWS Skill Builder",
                url: "https://skillbuilder.aws/"
            },
            {
                name: "Microsoft Learn",
                url: "https://learn.microsoft.com/en-us/training/azure/"
            }
        ]
    }

];

/* ================= INTERVIEW PREPARATION DATA ================= */

const INTERVIEW_TRACKS = [

    {
        id: "communication",
        title: "Communication Skills",
        category: "communication",
        icon: "CS",
        level: "Beginner",
        description: "Improve your verbal communication and professional speaking.",
        topics: [
            "Clear Communication",
            "Active Listening",
            "Speaking with Confidence",
            "Explaining Technical Concepts",
            "Professional Conversations",
            "Presentation Skills"
        ],
        benefits: [
            "Helps communicate ideas clearly.",
            "Useful during interviews and presentations.",
            "Improves teamwork."
        ],
        resources: [
            {
                name: "British Council Learn English",
                url: "https://learnenglish.britishcouncil.org/"
            },
            {
                name: "Toastmasters",
                url: "https://www.toastmasters.org/"
            }
        ]
    },

    {
        id: "soft-skills",
        title: "Soft Skills",
        category: "communication",
        icon: "SS",
        level: "Beginner",
        description: "Develop professional skills required in the workplace.",
        topics: [
            "Teamwork",
            "Leadership",
            "Time Management",
            "Adaptability",
            "Critical Thinking",
            "Problem Solving",
            "Professional Etiquette"
        ],
        benefits: [
            "Improves workplace collaboration.",
            "Helps handle professional situations.",
            "Supports career growth."
        ],
        resources: [
            {
                name: "Coursera Soft Skills",
                url: "https://www.coursera.org/"
            },
            {
                name: "LinkedIn Learning",
                url: "https://www.linkedin.com/learning/"
            }
        ]
    },

    {
        id: "aptitude",
        title: "Quantitative Aptitude",
        category: "aptitude",
        icon: "QA",
        level: "Beginner to Intermediate",
        description: "Practice numerical aptitude questions commonly used in placement tests.",
        topics: [
            "Number System",
            "Percentages",
            "Profit and Loss",
            "Ratio and Proportion",
            "Average",
            "Time and Work",
            "Time Speed and Distance",
            "Simple and Compound Interest",
            "Probability",
            "Permutations and Combinations"
        ],
        benefits: [
            "Useful for placement assessment rounds.",
            "Improves numerical reasoning.",
            "Helps improve calculation accuracy."
        ],
        resources: [
            {
                name: "IndiaBIX Aptitude",
                url: "https://www.indiabix.com/aptitude/questions-and-answers/"
            },
            {
                name: "GeeksforGeeks Aptitude",
                url: "https://www.geeksforgeeks.org/aptitude/"
            }
        ]
    },

    {
        id: "logical",
        title: "Logical Reasoning",
        category: "aptitude",
        icon: "LR",
        level: "Beginner to Intermediate",
        description: "Develop analytical thinking and logical reasoning skills.",
        topics: [
            "Number Series",
            "Coding and Decoding",
            "Blood Relations",
            "Direction Sense",
            "Seating Arrangement",
            "Puzzles",
            "Syllogisms",
            "Statement and Conclusion"
        ],
        benefits: [
            "Improves analytical ability.",
            "Useful in aptitude tests.",
            "Develops structured thinking."
        ],
        resources: [
            {
                name: "IndiaBIX Logical Reasoning",
                url: "https://www.indiabix.com/logical-reasoning/questions-and-answers/"
            },
            {
                name: "GeeksforGeeks Reasoning",
                url: "https://www.geeksforgeeks.org/logical-reasoning/"
            }
        ]
    },

    {
        id: "verbal",
        title: "Verbal Ability",
        category: "aptitude",
        icon: "VA",
        level: "Beginner",
        description: "Improve English comprehension, grammar and vocabulary.",
        topics: [
            "Reading Comprehension",
            "Sentence Correction",
            "Vocabulary",
            "Synonyms and Antonyms",
            "Fill in the Blanks",
            "Para Jumbles",
            "Grammar",
            "Sentence Completion"
        ],
        benefits: [
            "Useful in verbal assessment rounds.",
            "Improves written communication.",
            "Helps understand interview questions."
        ],
        resources: [
            {
                name: "IndiaBIX Verbal Ability",
                url: "https://www.indiabix.com/verbal-ability/questions-and-answers/"
            },
            {
                name: "British Council",
                url: "https://learnenglish.britishcouncil.org/"
            }
        ]
    },

    {
        id: "coding",
        title: "Coding Interview Practice",
        category: "coding",
        icon: "CP",
        level: "Intermediate",
        description: "Practice programming problems asked in technical coding rounds.",
        topics: [
            "Arrays",
            "Strings",
            "Searching and Sorting",
            "Linked Lists",
            "Stacks and Queues",
            "Recursion",
            "Trees",
            "Graphs",
            "Hash Maps",
            "Dynamic Programming"
        ],
        benefits: [
            "Improves coding confidence.",
            "Prepares for technical assessments.",
            "Strengthens DSA knowledge."
        ],
        resources: [
            {
                name: "LeetCode",
                url: "https://leetcode.com/"
            },
            {
                name: "HackerRank",
                url: "https://www.hackerrank.com/"
            },
            {
                name: "GeeksforGeeks Practice",
                url: "https://www.geeksforgeeks.org/explore"
            }
        ]
    },

    {
        id: "core-subjects",
        title: "Core CS Subjects",
        category: "technical",
        icon: "CS",
        level: "Intermediate",
        description: "Prepare important computer science subjects for technical interviews.",
        topics: [
            "DBMS",
            "Operating Systems",
            "Computer Networks",
            "OOP Concepts",
            "SQL Queries",
            "Process Management",
            "Normalization",
            "Networking Protocols"
        ],
        benefits: [
            "Builds strong computer science fundamentals.",
            "Useful in technical interviews.",
            "Helps explain theoretical concepts clearly."
        ],
        resources: [
            {
                name: "GeeksforGeeks Computer Science",
                url: "https://www.geeksforgeeks.org/computer-science/"
            },
            {
                name: "InterviewBit",
                url: "https://www.interviewbit.com/"
            }
        ]
    },

    {
        id: "hr",
        title: "HR Interview Preparation",
        category: "hr",
        icon: "HR",
        level: "Beginner",
        description: "Prepare for common HR interview questions.",
        topics: [
            "Tell Me About Yourself",
            "Strengths and Weaknesses",
            "Career Goals",
            "Why Should We Hire You?",
            "Why This Company?",
            "Teamwork Examples",
            "Handling Challenges",
            "Questions for Interviewer"
        ],
        benefits: [
            "Helps prepare structured answers.",
            "Improves interview confidence.",
            "Helps communicate career goals."
        ],
        resources: [
            {
                name: "Indeed Interview Tips",
                url: "https://www.indeed.com/career-advice/interviewing"
            },
            {
                name: "Naukri Interview Preparation",
                url: "https://www.naukri.com/"
            }
        ]
    },

    {
        id: "company-pyq",
        title: "Company-wise Placement Questions",
        category: "placement",
        icon: "PQ",
        level: "Intermediate",
        description: "Prepare for placement assessments and company-style interview questions.",
        topics: [
            "Aptitude Practice",
            "Coding Questions",
            "Technical MCQs",
            "Logical Reasoning",
            "Verbal Ability",
            "Company Assessment Patterns",
            "Technical Interview Questions"
        ],
        benefits: [
            "Helps understand assessment formats.",
            "Improves placement preparation.",
            "Provides structured practice."
        ],
        resources: [
            {
                name: "PrepInsta",
                url: "https://prepinsta.com/"
            },
            {
                name: "IndiaBIX",
                url: "https://www.indiabix.com/"
            }
        ]
    },

    {
        id: "resume",
        title: "Resume and LinkedIn Preparation",
        category: "placement",
        icon: "CV",
        level: "Beginner",
        description: "Build a professional resume and improve your online career profile.",
        topics: [
            "Resume Structure",
            "Professional Summary",
            "Technical Skills",
            "Project Description",
            "ATS-Friendly Resume",
            "GitHub Profile",
            "LinkedIn Profile",
            "Professional Networking"
        ],
        benefits: [
            "Helps present skills professionally.",
            "Makes projects easier to understand.",
            "Supports job and internship applications."
        ],
        resources: [
            {
                name: "Canva Resume Builder",
                url: "https://www.canva.com/resumes/"
            },
            {
                name: "LinkedIn",
                url: "https://www.linkedin.com/"
            }
        ]
    },

    {
        id: "gd",
        title: "Group Discussion",
        category: "communication",
        icon: "GD",
        level: "Beginner",
        description: "Learn how to participate effectively in group discussions.",
        topics: [
            "Introduction",
            "Starting a Discussion",
            "Expressing Opinions",
            "Supporting Arguments",
            "Active Listening",
            "Respectful Disagreement",
            "Summarizing Discussions"
        ],
        benefits: [
            "Improves communication skills.",
            "Builds confidence in group settings.",
            "Develops listening and teamwork."
        ],
        resources: [
            {
                name: "IndiaBIX Group Discussion",
                url: "https://www.indiabix.com/group-discussion/topics-with-answers/"
            },
            {
                name: "Toastmasters",
                url: "https://www.toastmasters.org/"
            }
        ]
    },

    {
        id: "mock",
        title: "Mock Interview Practice",
        category: "placement",
        icon: "MI",
        level: "All Levels",
        description: "Practice interview situations and improve your answers.",
        topics: [
            "Self Introduction",
            "Technical Questions",
            "Project Explanation",
            "DSA Questions",
            "Core CS Questions",
            "HR Questions",
            "Follow-up Questions",
            "Interview Etiquette"
        ],
        benefits: [
            "Helps identify preparation gaps.",
            "Improves answer structure.",
            "Builds familiarity with interview formats."
        ],
        resources: [
            {
                name: "Pramp",
                url: "https://www.pramp.com/"
            },
            {
                name: "InterviewBit",
                url: "https://www.interviewbit.com/"
            }
        ]
    }

];

/* ================= LEARNING PROGRESS ================= */

const STORAGE_KEYS = {
    career: "foursight-career-progress",
    interview: "foursight-interview-progress",
    projects: "foursight-projects"
};

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.warn("Could not read saved data:", key);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        showToast("Your browser could not save this change.");
    }
}

let careerProgress = readStorage(STORAGE_KEYS.career, []);
let interviewProgress = readStorage(STORAGE_KEYS.interview, []);

/* ================= CARD RENDERING ================= */

function createLearningCard(track, type) {
    const completedList = type === "career"
        ? careerProgress
        : interviewProgress;

    const isCompleted = completedList.includes(track.id);

    const card = document.createElement("article");
    card.className = "learning-card";

    card.innerHTML = `
        <div class="learning-card-top">
            <div class="learning-icon">${escapeHTML(track.icon)}</div>
            <span class="level-tag">${escapeHTML(track.level)}</span>
        </div>

        <h3>${escapeHTML(track.title)}</h3>

        <p class="learning-description">
            ${escapeHTML(track.description)}
        </p>

        <div class="learning-meta">
            <span>📚 ${track.topics.length} topics</span>
            <span class="${isCompleted ? "completed-label" : "pending-label"}">
                ${isCompleted ? "✓ Completed" : "In Progress"}
            </span>
        </div>

        <div class="learning-card-actions">
            <button class="primary-btn small-btn" data-action="details"
                data-id="${escapeHTML(track.id)}" data-type="${type}">
                Explore Roadmap
            </button>
        </div>
    `;

    return card;
}

function renderTrackCards(type) {
    const isCareer = type === "career";

    const grid = document.getElementById(
        isCareer ? "careerGrid" : "interviewGrid"
    );

    const searchInput = document.getElementById(
        isCareer ? "careerSearch" : "interviewSearch"
    );

    const categorySelect = document.getElementById(
        isCareer ? "careerCategory" : "interviewCategory"
    );

    const countElement = document.getElementById(
        isCareer ? "careerCount" : "interviewCount"
    );

    if (!grid) return;

    const tracks = isCareer ? CAREER_TRACKS : INTERVIEW_TRACKS;

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedCategory = categorySelect
        ? categorySelect.value
        : "all";

    const filteredTracks = tracks.filter(track => {

        const matchesSearch =
            track.title.toLowerCase().includes(searchTerm) ||
            track.description.toLowerCase().includes(searchTerm) ||
            track.topics.some(topic =>
                topic.toLowerCase().includes(searchTerm)
            );

        const matchesCategory =
            selectedCategory === "all" ||
            track.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    grid.innerHTML = "";

    if (filteredTracks.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div>🔍</div>
                <h3>No topics found</h3>
                <p>Try another search term or category.</p>
            </div>
        `;
    } else {
        filteredTracks.forEach(track => {
            grid.appendChild(createLearningCard(track, type));
        });
    }

    if (countElement) {
        countElement.textContent =
            `${filteredTracks.length} ${isCareer ? "learning paths" : "topics"} available`;
    }
}

function renderAllTracks() {
    renderTrackCards("career");
    renderTrackCards("interview");
}

/* ================= DETAIL MODAL ================= */

function openDetails(trackId, type) {
    const tracks = type === "career"
        ? CAREER_TRACKS
        : INTERVIEW_TRACKS;

    const track = tracks.find(item => item.id === trackId);

    if (!track) return;

    const completedList = type === "career"
        ? careerProgress
        : interviewProgress;

    const isCompleted = completedList.includes(track.id);

    const overlay = document.getElementById("detailOverlay");
    const content = document.getElementById("detailContent");

    if (!overlay || !content) return;

    const topicsHTML = track.topics.map((topic, index) => `
        <li>
            <span class="topic-number">${String(index + 1).padStart(2, "0")}</span>
            <span>${escapeHTML(topic)}</span>
        </li>
    `).join("");

    const benefitsHTML = track.benefits.map(benefit => `
        <li>${escapeHTML(benefit)}</li>
    `).join("");

    const rolesHTML = track.roles
        ? track.roles.map(role => `<span class="role-tag">${escapeHTML(role)}</span>`).join("")
        : "";

    const resourcesHTML = track.resources.map(resource => `
        <a
            class="resource-link"
            href="${escapeHTML(resource.url)}"
            target="_blank"
            rel="noopener noreferrer"
        >
            <span>↗</span>
            ${escapeHTML(resource.name)}
        </a>
    `).join("");

    content.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon">${escapeHTML(track.icon)}</div>

            <div>
                <span class="detail-label">
                    ${type === "career" ? "CAREER LEARNING PATH" : "INTERVIEW PREPARATION"}
                </span>

                <h2 id="detailTitle">${escapeHTML(track.title)}</h2>
                <p>${escapeHTML(track.description)}</p>
            </div>
        </div>

        <div class="detail-tags">
            <span>${escapeHTML(track.level)}</span>
            <span>${track.topics.length} Learning Topics</span>
        </div>

        <div class="detail-section">
            <h3>📚 What You Should Learn</h3>
            <ul class="topic-list">
                ${topicsHTML}
            </ul>
        </div>

        <div class="detail-section">
            <h3>✦ Why Is This Important?</h3>
            <ul class="benefit-list">
                ${benefitsHTML}
            </ul>
        </div>

        ${rolesHTML ? `
            <div class="detail-section">
                <h3>💼 Potential Career Roles</h3>
                <div class="role-list">${rolesHTML}</div>
            </div>
        ` : ""}

        <div class="detail-section">
            <h3>🔗 Learning Resources</h3>
            <div class="resource-list">${resourcesHTML}</div>
        </div>

        <div class="detail-completion">
            <button
                class="primary-btn"
                id="detailComplete"
                data-id="${escapeHTML(track.id)}"
                data-type="${type}"
            >
                ${isCompleted ? "✓ Mark as Incomplete" : "✓ Mark as Completed"}
            </button>
        </div>
    `;

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const closeButton = document.getElementById("closeDetail");

    if (closeButton) {
        closeButton.focus();
    }
}

function closeDetails() {
    const overlay = document.getElementById("detailOverlay");

    if (!overlay) return;

    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

/* ================= MARK COMPLETE ================= */

function toggleTrackCompletion(trackId, type) {
    const isCareer = type === "career";

    let progress = isCareer ? careerProgress : interviewProgress;

    if (progress.includes(trackId)) {
        progress = progress.filter(id => id !== trackId);
        showToast("Learning path marked as incomplete.");
    } else {
        progress.push(trackId);
        showToast("Great work! Learning path completed.");
    }

    if (isCareer) {
        careerProgress = progress;
        writeStorage(STORAGE_KEYS.career, careerProgress);
    } else {
        interviewProgress = progress;
        writeStorage(STORAGE_KEYS.interview, interviewProgress);
    }

    renderAllTracks();

    openDetails(trackId, type);
}

/* ================= INTERVIEW ANSWER EVALUATOR ================= */

function evaluateAnswer() {
    const answerInput = document.getElementById("answer");
    const feedback = document.getElementById("feedback");

    if (!answerInput || !feedback) return;

    const answer = answerInput.value.trim();

    if (answer.length < 20) {
        feedback.innerHTML = `
            <h3>Keep Practicing!</h3>
            <p>Please write a more detailed answer before evaluating it.</p>
        `;

        feedback.classList.add("visible");
        return;
    }

    const words = answer.split(/\s+/).filter(Boolean);
    const lowerAnswer = answer.toLowerCase();

    const hasIntroduction =
        lowerAnswer.includes("my name") ||
        lowerAnswer.includes("i am") ||
        lowerAnswer.includes("myself");

    const hasEducation =
        lowerAnswer.includes("student") ||
        lowerAnswer.includes("bca") ||
        lowerAnswer.includes("mca") ||
        lowerAnswer.includes("degree") ||
        lowerAnswer.includes("graduation");

    const hasSkills =
        lowerAnswer.includes("javascript") ||
        lowerAnswer.includes("java") ||
        lowerAnswer.includes("react") ||
        lowerAnswer.includes("python") ||
        lowerAnswer.includes("skills") ||
        lowerAnswer.includes("programming");

    const hasProject =
        lowerAnswer.includes("project") ||
        lowerAnswer.includes("developed") ||
        lowerAnswer.includes("built");

    let score = 0;

    if (hasIntroduction) score += 25;
    if (hasEducation) score += 25;
    if (hasSkills) score += 25;
    if (hasProject) score += 25;

    const suggestions = [];

    if (!hasIntroduction) {
        suggestions.push("Start with your name and a brief introduction.");
    }

    if (!hasEducation) {
        suggestions.push("Mention your educational background.");
    }

    if (!hasSkills) {
        suggestions.push("Include your technical or professional skills.");
    }

    if (!hasProject) {
        suggestions.push("Explain one project or practical experience.");
    }

    if (words.length < 50) {
        suggestions.push("Try adding more relevant details to your answer.");
    }

    if (words.length > 180) {
        suggestions.push("Keep your answer concise and well structured.");
    }

    feedback.innerHTML = `
        <div class="feedback-heading">
            <h3>Practice Feedback</h3>
            <span class="feedback-score">${score}/100</span>
        </div>

        <p>
            Your answer contains approximately ${words.length} words.
        </p>

        <h4>What you included:</h4>

        <ul>
            <li>${hasIntroduction ? "✓" : "○"} Introduction</li>
            <li>${hasEducation ? "✓" : "○"} Educational Background</li>
            <li>${hasSkills ? "✓" : "○"} Skills</li>
            <li>${hasProject ? "✓" : "○"} Project Experience</li>
        </ul>

        <h4>Suggestions to improve:</h4>

        ${
            suggestions.length
                ? `<ul>${suggestions.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
                : "<p>Your answer includes all the basic sections. Keep practicing your delivery!</p>"
        }
    `;

    feedback.classList.add("visible");
}

/* ================= PROJECT MANAGEMENT ================= */

const defaultProjects = [
    {
        name: "Job Portal",
        tech: "React, Node.js, MongoDB",
        description: "A web application connecting job seekers and recruiters."
    },
    {
        name: "FourSight AI",
        tech: "HTML, CSS, JavaScript",
        description: "A student success dashboard for career and academic development."
    },
    {
        name: "SetLix",
        tech: "JavaScript, Express, MySQL",
        description: "A travelling-friends expense splitting application."
    }
];

let projects = readStorage(STORAGE_KEYS.projects, null);

if (!Array.isArray(projects)) {
    projects = defaultProjects;
    writeStorage(STORAGE_KEYS.projects, projects);
}

function renderProjects() {
    const projectList = document.getElementById("projectList");
    const projectTotal = document.getElementById("projectTotal");

    if (!projectList) return;

    projectList.innerHTML = "";

    if (projects.length === 0) {
        projectList.innerHTML = `
            <div class="empty-state">
                <div>▣</div>
                <h3>No projects yet</h3>
                <p>Add your first project to get started.</p>
            </div>
        `;
    } else {
        projects.forEach((project, index) => {
            const card = document.createElement("div");

            card.className = "project-card";

            const tags = project.tech
                .split(",")
                .map(tech => `<span>${escapeHTML(tech.trim())}</span>`)
                .join("");

            card.innerHTML = `
                <div class="project-card-icon">▣</div>

                <h3>${escapeHTML(project.name)}</h3>

                <p>${escapeHTML(project.description)}</p>

                <div class="project-tags">${tags}</div>

                <button
                    class="delete-project-btn"
                    data-project-index="${index}"
                    aria-label="Delete ${escapeHTML(project.name)}"
                >
                    Delete Project
                </button>
            `;

            projectList.appendChild(card);
        });
    }

    if (projectTotal) {
        projectTotal.textContent = String(projects.length).padStart(2, "0");
    }
}

function addProject() {
    const nameInput = document.getElementById("projectName");
    const techInput = document.getElementById("projectTech");
    const descriptionInput = document.getElementById("projectDescription");

    if (!nameInput || !techInput || !descriptionInput) return;

    const name = nameInput.value.trim();
    const tech = techInput.value.trim();
    const description = descriptionInput.value.trim();

    if (!name || !tech || !description) {
        showToast("Please fill in all project fields.");
        return;
    }

    projects.push({
        name,
        tech,
        description
    });

    writeStorage(STORAGE_KEYS.projects, projects);

    renderProjects();

    nameInput.value = "";
    techInput.value = "";
    descriptionInput.value = "";

    showToast("Project added successfully!");
}

/* ================= DELETE PROJECT ================= */

function deleteProject(index) {
    if (index < 0 || index >= projects.length) return;

    projects.splice(index, 1);

    writeStorage(STORAGE_KEYS.projects, projects);

    renderProjects();

    showToast("Project deleted.");
}

/* ================= TOAST MESSAGE ================= */

let toastTimeout;

function showToast(message) {
    const toast = document.getElementById("toastMessage");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

/* ================= SAFE HTML TEXT ================= */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

/* ================= CHARTS ================= */

const chartInstances = {};

function getChartTextColor() {
    return document.body.classList.contains("dark-mode")
        ? "#d8def0"
        : "#566078";
}

function getChartGridColor() {
    return document.body.classList.contains("dark-mode")
        ? "rgba(255,255,255,0.08)"
        : "rgba(30,40,70,0.08)";
}

function createChart(canvasId, type, labels, datasets, options = {}) {
    const canvas = document.getElementById(canvasId);

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    if (chartInstances[canvasId]) {
        chartInstances[canvasId].destroy();
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: getChartTextColor(),
                    usePointStyle: true
                }
            }
        },
        scales: type === "doughnut" ? {} : {
            x: {
                ticks: {
                    color: getChartTextColor()
                },
                grid: {
                    color: getChartGridColor()
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: getChartTextColor()
                },
                grid: {
                    color: getChartGridColor()
                }
            }
        }
    };

    chartInstances[canvasId] = new Chart(canvas, {
        type,
        data: {
            labels,
            datasets
        },
        options: {
            ...chartOptions,
            ...options
        }
    });
}

function initializeCharts() {
    if (typeof Chart === "undefined") {
        console.warn("Chart.js is not available. The rest of the dashboard will still work.");
        return;
    }

    const textColor = getChartTextColor();

    createChart(
        "performanceChart",
        "bar",
        ["Career", "Technical", "Academics"],
        [
            {
                label: "Performance (%)",
                data: [78, 82, 85],
                backgroundColor: [
                    "#8b5cf6",
                    "#3b82f6",
                    "#10b981"
                ],
                borderRadius: 8
            }
        ]
    );

    createChart(
        "skillChart",
        "doughnut",
        ["Frontend", "Backend", "Programming", "Database"],
        [
            {
                data: [35, 25, 25, 15],
                backgroundColor: [
                    "#8b5cf6",
                    "#3b82f6",
                    "#10b981",
                    "#f59e0b"
                ],
                borderWidth: 0
            }
        ],
        {
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        color: textColor,
                        padding: 18
                    }
                }
            }
        }
    );

    createChart(
        "academicChart",
        "line",
        ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"],
        [
            {
                label: "Academic Performance",
                data: [70, 74, 76, 79, 82, 85],
                borderColor: "#8b5cf6",
                backgroundColor: "rgba(139,92,246,0.12)",
                fill: true,
                tension: 0.4
            }
        ]
    );

    createChart(
        "skillAnalysisChart",
        "radar",
        ["Programming", "Frontend", "Backend", "Database", "DSA", "Core CS"],
        [
            {
                label: "Skill Level",
                data: [80, 85, 75, 78, 70, 82],
                borderColor: "#8b5cf6",
                backgroundColor: "rgba(139,92,246,0.18)",
                pointBackgroundColor: "#8b5cf6"
            }
        ],
        {
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: textColor,
                        backdropColor: "transparent"
                    },
                    pointLabels: {
                        color: textColor
                    },
                    grid: {
                        color: getChartGridColor()
                    },
                    angleLines: {
                        color: getChartGridColor()
                    }
                }
            }
        }
    );
}

function updateChartsTheme() {
    Object.values(chartInstances).forEach(chart => {
        if (!chart) return;

        const textColor = getChartTextColor();
        const gridColor = getChartGridColor();

        if (chart.options.plugins?.legend?.labels) {
            chart.options.plugins.legend.labels.color = textColor;
        }

        if (chart.options.scales) {
            Object.values(chart.options.scales).forEach(scale => {
                if (scale.ticks) scale.ticks.color = textColor;
                if (scale.grid) scale.grid.color = gridColor;
                if (scale.pointLabels) scale.pointLabels.color = textColor;
                if (scale.angleLines) scale.angleLines.color = gridColor;
            });
        }

        chart.update();
    });
}

/* ================= EVENT LISTENERS ================= */

function initializeEventListeners() {

    const careerSearch = document.getElementById("careerSearch");
    const careerCategory = document.getElementById("careerCategory");

    const interviewSearch = document.getElementById("interviewSearch");
    const interviewCategory = document.getElementById("interviewCategory");

    if (careerSearch) {
        careerSearch.addEventListener("input", () => {
            renderTrackCards("career");
        });
    }

    if (careerCategory) {
        careerCategory.addEventListener("change", () => {
            renderTrackCards("career");
        });
    }

    if (interviewSearch) {
        interviewSearch.addEventListener("input", () => {
            renderTrackCards("interview");
        });
    }

    if (interviewCategory) {
        interviewCategory.addEventListener("change", () => {
            renderTrackCards("interview");
        });
    }

    // Learning card actions
    document.addEventListener("click", event => {

        const detailsButton = event.target.closest('[data-action="details"]');

        if (detailsButton) {
            openDetails(
                detailsButton.dataset.id,
                detailsButton.dataset.type
            );
            return;
        }

        // Mark learning path complete
        const completeButton = event.target.closest("#detailComplete");

        if (completeButton) {
            toggleTrackCompletion(
                completeButton.dataset.id,
                completeButton.dataset.type
            );
            return;
        }

        // Delete project
        const deleteButton = event.target.closest("[data-project-index]");

        if (deleteButton) {
            deleteProject(Number(deleteButton.dataset.projectIndex));
        }
    });

    // Close modal by clicking outside
    const overlay = document.getElementById("detailOverlay");

    if (overlay) {
        overlay.addEventListener("click", event => {
            if (event.target === overlay) {
                closeDetails();
            }
        });
    }

    // Close modal using Escape key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeDetails();
        }
    });

}

/* ================= INITIALIZATION ================= */

function initializeApp() {
    loadTheme();

    renderAllTracks();

    renderProjects();

    initializeEventListeners();

    initializeCharts();

    console.log("FourSight AI initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initializeApp);
