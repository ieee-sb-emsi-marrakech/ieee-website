export interface Speaker {
    name: string;
    role: string;
}

export interface Media {
    type: "image" | "video";
    url: string;
    thumbnail?: string; // Optional for videos
}

export interface Event {
    id: string; // Used for identifying folder in public/assets/events/[id]
    title: string;
    description: string;
    date: string;
    image: string; // Keep this as main thumbnail
    category: "Workshop" | "Competition" | "Talk" | "Bootcamp";
    isPast: boolean;
    type: "workshop" | "bootcamp" | "competition" | "talk";
    location: string;
    detailedDescription: string;
    speakers?: Speaker[];
    objectives?: string[];
    tools?: string[];
    gallery?: string[]; // Deprecated in favor of media
    media?: Media[];
    registrationLink?: string;
    year: string;
}

export const EVENT_YEARS = ["2026/2027", "2025/2026", "2024/2025"] as const;
export type EventYear = (typeof EVENT_YEARS)[number];
export const DEFAULT_EVENT_YEAR: EventYear = "2026/2027";

export const events: Event[] = [
    /* Upcoming Events */
    {
        id: "vision-ai-27",
        title: "Vision AI Competition 2027 2nd Edition",
        description: "A competition that offers the perfect opportunity to showcase your project and contribute to the development of intelligent technologies for a sustainable and inclusive future.",
        date: "Feb 20, 2027",
        image: "/assets/events/2026-2027/vision_ai/thumb.webp",
        category: "Competition",
        type: "competition",
        location: "EMSI Marrakesh",
        isPast: false,
        year: "2026/2027",
        detailedDescription: "IEEE Student Branch EMSI Marrakech presents the 2nd edition of the Vision AI Competition, themed Smart Tourism and Mobility. Whether you're a beginner or experienced, join solo or in a team of up to 5 and turn your idea into a working app or prototype powered by AI. On February 20, you'll pitch your project, demo it live and answer the jury's questions, with three winning teams to be awarded. Register and submit your project document by February 10, 2027.",
        objectives: [
            "Use AI to solve real tourism and mobility challenges",
            "Turn ideas into working apps or prototypes",
            "Build teamwork, communication and pitching skills",
            "Connect with students and AI enthusiasts from all backgrounds"
        ],
        media: [
            { type: "image", url: "/assets/events/2026-2027/vision_ai/thumb.webp" },
        ],
        registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSeo-KdMG7hpzoCQRWOLgwxNOBRy2uAfwGRZTnA7AtIKDv_3fA/viewform?usp=preview",
    },

    /* Past Events - 2026/2027 */
    {
        id: "n8n-workshop",
        title: "N8N Workshop",
        description: "Discover workflow automation through practice: connect tools, automate repetitive tasks, and build your own workflows with n8n.",
        date: "December 16, 2026",
        image: "/assets/events/2026-2027/n8n/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "Room C, EMSI Targa",
        isPast: true,
        year: "2026/2027",
        detailedDescription: "The N8N Workshop was a hands-on session introducing students to the power of workflow automation with n8n. Through live demonstrations and practical exercises, participants learned how to connect tools, automate repetitive tasks, and build their own workflows, with no programming experience required.",
        speakers: [
            {
                name: "Abdellah ZAHID",
                role: "IT & Website Manager at IEEE SB EMSI Marrakech"
            }
        ],
        objectives: [
            "Discover workflow automation with n8n",
            "Learn how to connect different tools together",
            "Automate repetitive tasks",
            "Build your own workflows through hands-on exercises"
        ],
        tools: [
            "n8n",
            "Workflow Automation"
        ],
        media: [
            { type: "image", url: "/assets/events/2026-2027/n8n/thumb.webp" },
            { type: "image", url: "/assets/events/2026-2027/n8n/1.webp" },
            { type: "image", url: "/assets/events/2026-2027/n8n/2.webp" },
            { type: "image", url: "/assets/events/2026-2027/n8n/3.webp" },
            { type: "image", url: "/assets/events/2026-2027/n8n/4.webp" },
            { type: "image", url: "/assets/events/2026-2027/n8n/5.webp" },
            { type: "image", url: "/assets/events/2026-2027/n8n/6.webp" },
        ]
    },
    {
        id: "first-medical-aid-training",
        title: "First Medical Aid Training",
        description: "A practical training on first aid gestures and how to react effectively in an emergency. Learn, act and save lives.",
        date: "December 9, 2026",
        image: "/assets/events/2026-2027/first_aid/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "Amphi EMSI Targa",
        isPast: true,
        year: "2026/2027",
        detailedDescription: "The First Medical Aid Training was a practical session organized at EMSI Marrakech by IEEE SB EMSI Marrakech in collaboration with Bahja Association. Participants discovered essential first aid gestures and learned how to react calmly and effectively in an emergency, with the goal of being able to help when it matters most.",
        speakers: [
            {
                name: "Bahja Association",
                role: "Partner association, first aid trainers"
            }
        ],
        objectives: [
            "Discover the essential first aid gestures",
            "Learn how to react calmly and effectively in an emergency",
            "Practice first aid techniques through hands-on exercises",
            "Raise awareness about the importance of acting quickly to save lives"
        ],
        tools: [
            "First Aid",
            "Emergency Response"
        ],
        media: [
            { type: "image", url: "/assets/events/2026-2027/first_aid/thumb.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/1.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/2.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/3.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/4.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/5.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/6.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/7.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/8.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/9.webp" },
            { type: "image", url: "/assets/events/2026-2027/first_aid/10.webp" },
        ]
    },
    {
        id: "ai-workshop",
        title: "AI Workshop",
        description: "A two-session workshop on AI, from neural network fundamentals to the architecture of modern AI systems: LLMs, RAG, agents and MCP.",
        date: "November 25 & December 5, 2026",
        image: "/assets/events/2026-2027/ai_workshop/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "Room C, EMSI Targa (Session 1) · Online on Discord (Session 2)",
        isPast: true,
        year: "2026/2027",
        detailedDescription: "The AI Workshop was a two-session program led by Rayan HADDI. Session 1, \"Découvrir, comprendre et explorer l'IA\", introduced the fundamentals of artificial intelligence and neural networks through a visual and interactive approach, with a practical demonstration and a code-along on Google Colab. Session 2, held online on Discord, approached AI as a system design problem: behind every AI assistant lies a complete architecture. Through a concrete use case and a live demo, participants explored LLMs, RAG, embeddings, agents, MCP and multi-agent orchestration. No math background was required, only curiosity.",
        speakers: [
            {
                name: "Rayan HADDI",
                role: "IT & Website Manager at IEEE SB EMSI Marrakech"
            }
        ],
        objectives: [
            "Discover and understand the fundamentals of artificial intelligence",
            "Explore neural networks through a visual and interactive approach",
            "Experiment hands-on with a code-along on Google Colab",
            "Understand the key components of a modern AI system",
            "Discover how LLMs, RAG, embeddings, agents and MCP work together",
            "Learn how multi-agent systems are orchestrated through a real use case and a live demo"
        ],
        tools: [
            "Neural Networks",
            "Google Colab",
            "LLMs",
            "RAG",
            "Embeddings",
            "AI Agents",
            "MCP",
            "Multi-Agent Orchestration"
        ],
        media: [
            { type: "image", url: "/assets/events/2026-2027/ai_workshop/thumb.webp" },
            { type: "image", url: "/assets/events/2026-2027/ai_workshop/1.webp" },
            { type: "image", url: "/assets/events/2026-2027/ai_workshop/2.webp" },
            { type: "image", url: "/assets/events/2026-2027/ai_workshop/3.webp" },
            { type: "image", url: "/assets/events/2026-2027/ai_workshop/4.webp" }
        ]
    },
    {
        id: "initiation-entrepreneuriat-2026",
        title: "Initiation en Entrepreneuriat",
        description: "Discover the key steps of starting a business and learn how to turn an idea into a concrete project.",
        date: "November 11, 2026",
        image: "/assets/events/2026-2027/entrepreneuriat/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "Amphi EMSI Targa",
        isPast: true,
        year: "2026/2027",
        detailedDescription: "A training session introducing students to the fundamentals of entrepreneurship. Participants discovered the key steps of creating a business, developed their entrepreneurial mindset and learned how to turn an idea into a concrete project, from the preliminary study and funding to marketing strategy and financial management.",
        speakers: [
            {
                name: "Dr. Inass BOUBEKRI",
                role: "Doctor in Economics and Management - Professor - Business Consultant"
            }
        ],
        objectives: [
            "Discover the key steps of creating a business",
            "Develop an entrepreneurial mindset",
            "Learn how to turn an idea into a concrete project",
            "Understand funding, marketing strategy and financial management basics"
        ],
        media: [
            { type: "image", url: "/assets/events/2026-2027/entrepreneuriat/thumb.webp" },
            { type: "image", url: "/assets/events/2026-2027/entrepreneuriat/1.webp" },
            { type: "image", url: "/assets/events/2026-2027/entrepreneuriat/2.webp" },
        ]
    },

    /* Past Events - 2025/2026 */
    {
        id: "emsistes-innov26",
        title: "EMSIstes INNOV'26",
        description: "A competition that offers the perfect opportunity to showcase your project and contribute to the development of intelligent technologies for a sustainable and inclusive future.",
        date: "May 16, 2026",
        image: "/assets/events/2025-2026/emsistes_innov/thumb.webp",
        category: "Competition",
        type: "competition",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "Join us for an exciting innovation competition where participants showcase their projects in intelligent and emerging technologies. Competitors will tackle real-world challenges, contribute to building solutions for a sustainable and inclusive future, and present their ideas to a panel of experts and industry professionals.",
        objectives: [
            "Showcase innovative projects in intelligent and emerging technologies",
            "Contribute to the development of solutions for a sustainable and inclusive future",
            "Apply advanced technical and creative skills to real-world challenges",
            "Present ideas and solutions to experts and industry professionals",
            "Collaborate and network with like-minded innovators and peers"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/emsistes_innov/thumb.webp" },
        ],
        registrationLink: "https://docs.google.com/forms/d/1Qi6WkSJHSKbc_bZj1OxLzblbOd6XIo3aI0z_Vt78yDs/",
    },
    {
        id: "git-github",
        title: "Git & GitHub Workshop",
        description: "A comprehensive hands-on workshop on version control fundamentals and collaboration using Git and GitHub.",
        date: "April 16, 2026",
        image: "/assets/events/2025-2026/git_and_github/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "The Git & GitHub Workshop was an essential hands-on session for students to master version control and collaborative development. Participants learned the core concepts of Git, including repositories, commits, branching, and merging. The workshop also covered GitHub features such as pull requests, issues, and collaboration workflows. Attendees gained practical experience in managing code history and working effectively in team environments.",
        speakers: [
            {
                name: "Youness SBAI",
                role: "Student at EMSI Marrakech"
            }
        ],
        objectives: [
            "Understand the importance of version control in modern software development",
            "Master basic Git commands: init, add, commit, push, pull, and clone",
            "Learn effective branching and merging strategies for collaborative work",
            "Navigate the GitHub interface and use its collaboration tools (PRs, Issues)",
            "Resolve merge conflicts and manage code history with confidence"
        ],
        tools: [
            "Git",
            "GitHub",
            "Version Control",
            "Collaboration",
            "Command Line"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/git_and_github/thumb.webp" },
            { type: "image", url: "/assets/events/2025-2026/git_and_github/1.webp" },
            { type: "image", url: "/assets/events/2025-2026/git_and_github/2.webp" },
            { type: "image", url: "/assets/events/2025-2026/git_and_github/3.webp" },
        ]
    },
    {
        id: "tia-portal",
        title: "Tia Portal Workshop",
        description: "A hands-on workshop focused on industrial automation and PLC programming using Siemens TIA Portal.",
        date: "April 9, 2026",
        image: "/assets/events/2025-2026/tia_portal/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "The TIA Portal Workshop was a practical, hands-on session designed to introduce students to the world of industrial automation. Participants learned the fundamentals of PLC (Programmable Logic Controller) programming and HMI (Human Machine Interface) design using Siemens Totally Integrated Automation (TIA) Portal. The workshop covered hardware configuration, ladder logic programming, simulation techniques, and interface creation. Attendees gained real-world skills in automating industrial processes and troubleshooting automated systems.",
        speakers: [
            {
                name: "Imane HAJAOUI",
                role: "Student at EMSI Marrakech"
            },
            {
                name: "Tahra AIT JDI",
                role: "Student at EMSI Marrakech"
            }
        ],
        objectives: [
            "Understand the basics of industrial automation and PLC architecture",
            "Learn to configure hardware and network components in TIA Portal",
            "Master Ladder Logic (LAD) programming for industrial control",
            "Create and simulate HMI screens for process monitoring and control",
            "Gain hands-on experience with industrial automation troubleshooting"
        ],
        tools: [
            "Siemens TIA Portal",
            "PLC Programming (S7-1200/1500)",
            "HMI Design",
            "Ladder Logic (LAD)",
            "Industrial Automation"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/tia_portal/thumb.webp" },
            { type: "image", url: "/assets/events/2025-2026/tia_portal/1.webp" },
        ]
    },
    {
        id: "power-bi",
        title: "Power BI Workshop",
        description: "A hands-on workshop focused on data visualization and business intelligence using Microsoft Power BI.",
        date: "April 2, 2026",
        image: "/assets/events/2025-2026/power_bi/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "The Power BI Workshop was a hands-on session designed to introduce students to the world of data visualization and business intelligence. Participants learned how to transform raw data into meaningful insights using Microsoft Power BI. The workshop covered data connection, cleaning with Power Query, modeling, and creating interactive dashboards. Attendees gained practical skills in using DAX formulas and designing professional reports to drive data-driven decision-making.",
        speakers: [
            {
                name: "Marwa BOULLY",
                role: "Student at EMSI Marrakech"
            }
        ],
        objectives: [
            "Understand the fundamentals of Business Intelligence and data storytelling",
            "Learn to connect and transform data from various sources using Power Query",
            "Master the creation of interactive dashboards and professional reports",
            "Gain hands-on experience with DAX (Data Analysis Expressions) for complex calculations"
        ],
        tools: [
            "Microsoft Power BI",
            "Power Query",
            "DAX",
            "Data Visualization",
            "Business Intelligence"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/power_bi/thumb.webp" },
            { type: "image", url: "/assets/events/2025-2026/power_bi/1.webp" },
            { type: "image", url: "/assets/events/2025-2026/power_bi/2.webp" },
        ]
    },
    {
        id: "vision-ai-26",
        title: "Vision AI Competition 2026 1st Edition",
        description: "A competition showcasing innovative AI projects and solutions.",
        date: "February 14, 2026",
        image: "/assets/events/2025-2026/vision_ai/thumb.webp",
        category: "Competition",
        type: "competition",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "Vision AI was a competition centered around Artificial Intelligence in all its forms. Participants developed and presented their own AI projects, ranging from problem-solving applications to innovative systems introducing entirely new ideas. Each team pitched their solution in front of a jury, explaining the concept, technical implementation, real-world impact, and future potential. The jury evaluated projects based on creativity, technical depth, feasibility, and presentation quality.",
        objectives: [
            "Encourage students to design and build original AI-based projects",
            "Promote innovative solutions to real-world challenges",
            "Strengthen participants' pitching and technical presentation skills",
            "Foster critical thinking, creativity, and practical AI implementation"
        ],
        tools: [
            "Artificial Intelligence",
            "Machine Learning",
            "Data Science",
            "Computer Vision",
            "Natural Language Processing"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/vision_ai/thumb.webp" },
            { type: "video", url: "/assets/events/2025-2026/vision_ai/thriller.mp4" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo1.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo2.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo3.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo4.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo5.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo6.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo7.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo8.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo9.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo10.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo11.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo12.webp" },
            { type: "image", url: "/assets/events/2025-2026/vision_ai/photo13.webp" },
        ]
    },
    {
        id: "catia-bootcamp",
        title: "CATIA Design Bootcamp",
        description: "Bootcamp featuring two workshops on CATIA for mechanical design and CAD fundamentals.",
        date: "December 24, 2025",
        image: "/assets/events/2025-2026/catia/thumb.webp",
        category: "Bootcamp",
        type: "bootcamp",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "A hands-on CATIA bootcamp composed of two workshops aimed at introducing students to one of the most powerful CAD tools used in the mechanical, automotive, and aerospace industries. The bootcamp focused on building a strong foundation in CATIA, from understanding its industrial relevance to mastering its interface and core functionalities. Through practical guidance and real-world insights, participants strengthened their CAD and design skills while preparing for advanced engineering projects.",
        speakers: [
            {
                name: "Yahya LOUKILI",
                role: "Student at EMSI Marrakech"
            }
        ],
        objectives: [
            "Introduce CATIA and its industrial applications",
            "Understand the CATIA interface and core features",
            "Develop foundational CAD and mechanical design skills",
            "Prepare students for advanced design and engineering projects"
        ],
        tools: [
            "CATIA V5",
            "3D CAD Modeling",
            "Mechanical Design",
            "Part Design",
            "Assembly Design"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/catia/photo1.webp" },
            { type: "image", url: "/assets/events/2025-2026/catia/photo2.webp" },
            { type: "image", url: "/assets/events/2025-2026/catia/photo3.webp" },
            { type: "image", url: "/assets/events/2025-2026/catia/photo4.webp" },
            { type: "image", url: "/assets/events/2025-2026/catia/photo5.webp" },
            { type: "video", url: "/assets/events/2025-2026/catia/video.mp4" },
        ]
    },
    {
        id: "cybersecurity_and_ctfs_bootcamp",
        title: "Cyber Security & CTFs Bootcamp",
        description: "Intensive bootcamp covering cybersecurity fundamentals and Capture The Flag competitions.",
        date: "December 10, 2025",
        image: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/thumb.webp",
        category: "Bootcamp",
        type: "bootcamp",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "An intensive hands-on bootcamp designed to introduce students to the exciting world of cyber security and CTF competitions. Participants learned essential security concepts, practiced penetration testing techniques, and competed in live CTF challenges. The bootcamp covered web security, cryptography and reverse engineering fundamentals.",
        speakers: [
            {
                name: "Youness SBAI",
                role: "Student at EMSI Marrakech"
            }
        ],
        tools: [
            "Kali Linux",
            "Nmap",
            "Burp Suite",
            "Dogbolt"
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo1.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo2.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo3.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo4.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo5.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo6.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo7.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo8.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo9.webp" },
            { type: "image", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/photo10.webp" },
            { type: "video", url: "/assets/events/2025-2026/cybersecurity_and_ctfs_bootcamp/video.mp4" },
        ]
    },
    {
        id: "initiation-entrepreneuriat",
        title: "Initiation en Entrepreneuriat",
        description: "Introduction to entrepreneurship and startup culture.",
        date: "November 19, 2025",
        image: "/assets/events/2025-2026/entrepreneuriat/thumb.webp",
        category: "Talk",
        type: "talk",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2025/2026",
        detailedDescription: "An inspiring talk introducing students to the fundamentals of entrepreneurship and innovation. The session covered essential topics including idea validation, business model development, startup funding, and the entrepreneurial mindset. Attendees learned from successful entrepreneurs about their journey, challenges, and key lessons learned in building successful ventures.",
        speakers: [
            {
                name: "Dr. Inass BOUBEKRI",
                role: "Doctor in Economics - Professor at EMSI Marrakech - Business Consultant"
            }
        ],
        media: [
            { type: "image", url: "/assets/events/2025-2026/entrepreneuriat/photo1.webp" },
            { type: "image", url: "/assets/events/2025-2026/entrepreneuriat/photo2.webp" },
            { type: "image", url: "/assets/events/2025-2026/entrepreneuriat/photo3.webp" },
            { type: "image", url: "/assets/events/2025-2026/entrepreneuriat/photo5.webp" },
            { type: "video", url: "/assets/events/2025-2026/entrepreneuriat/video.mp4" },
        ]
    },

    /* Past Events - 2024/2025 */
    {
        id: "emsistes-innov25",
        title: "EMSIstes INNOV'25",
        description: "Innovation competition focused on smart systems and emerging technologies.",
        date: "May 24, 2025",
        image: "/assets/events/2024-2025/emsistes_innov/thumb.webp",
        category: "Competition",
        type: "competition",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2024/2025",
        detailedDescription: "EMSIstes INNOV is an innovation-driven competition that brought together students to design and prototype smart systems addressing real-world challenges. The competition focused on key domains such as HealthTech, Smart Mobility, Renewable Energy, and Artificial Intelligence. Teams worked collaboratively to develop impactful solutions, combining technical skills, creativity, and entrepreneurial thinking, before presenting their projects to a jury.",
        objectives: [
            "Encourage innovation and problem-solving using smart systems",
            "Apply AI and emerging technologies to real-world challenges",
            "Promote teamwork and interdisciplinary collaboration",
            "Expose students to project pitching and evaluation by a jury"
        ],
        tools: [
            "Artificial Intelligence",
            "IoT & Smart Systems",
            "Renewable Energy Technologies",
            "Data Analysis",
            "Prototyping Tools"
        ],
        media: [
            { type: "image", url: "/assets/events/2024-2025/emsistes_innov/thumb.webp" },
        ]
    },
    {
        id: "solidworks-workshop",
        title: "SolidWorks Workshop",
        description: "Hands-on workshop on 3D CAD modeling using SolidWorks.",
        date: "April 30, 2025",
        image: "/assets/events/2024-2025/solidworks/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2024/2025",
        detailedDescription: "A comprehensive hands-on workshop introducing students to professional 3D CAD modeling using SolidWorks. Participants learned fundamental modeling techniques, assembly creation, technical drawing generation, and simulation basics. The workshop included practical exercises where students designed and modeled real-world mechanical components and assemblies.",
        speakers: [
            {
                name: "Mouad ELCRAFSI",
                role: "Student at EMSI Marrakech"
            }
        ],
        tools: [
            "SolidWorks 2024",
            "3D Modeling",
            "Assembly Design",
            "Technical Drawings"
        ],
        media: [
            { type: "image", url: "/assets/events/2024-2025/solidworks/thumb.webp" },
        ]
    },
    {
        id: "aws-workshop",
        title: "Cloud Computing Basics With AWS",
        description: "Introduction to cloud computing concepts and AWS services.",
        date: "April 24, 2025",
        image: "/assets/events/2024-2025/cloud_computing_with_aws/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2024/2025",
        detailedDescription: "An introductory workshop on cloud computing fundamentals using Amazon Web Services (AWS). Students learned about cloud architecture, core AWS services, and hands-on deployment of applications. The workshop covered EC2, S3, RDS, Lambda, and basic DevOps practices. Participants gained practical experience by deploying their first cloud-based applications and understanding cloud cost optimization.",
        speakers: [
            {
                name: "Majdouline SABRI",
                role: "Student at EMSI Marrakech"
            }
        ],
        tools: [
            "AWS EC2",
            "AWS S3",
            "AWS Lambda",
            "AWS RDS",
            "CloudFormation",
            "AWS CLI"
        ],
        media: [
            { type: "image", url: "/assets/events/2024-2025/cloud_computing_with_aws/photo1.webp" },
            { type: "image", url: "/assets/events/2024-2025/cloud_computing_with_aws/photo2.webp" },
            { type: "image", url: "/assets/events/2024-2025/cloud_computing_with_aws/photo3.webp" },
            { type: "image", url: "/assets/events/2024-2025/cloud_computing_with_aws/photo4.webp" },
            { type: "image", url: "/assets/events/2024-2025/cloud_computing_with_aws/photo5.webp" },
        ]
    },
    {
        id: "linux-workshop",
        title: "Power Up with Linux: Learn, Practice, Advance",
        description: "Comprehensive Linux fundamentals and command-line mastery.",
        date: "April 19, 2025",
        image: "/assets/events/2024-2025/linux/thumb.webp",
        category: "Workshop",
        type: "workshop",
        location: "EMSI Marrakech",
        isPast: true,
        year: "2024/2025",
        detailedDescription: "A comprehensive workshop designed to empower students with essential Linux skills. From basic command-line operations to advanced system administration, participants learned to navigate the Linux ecosystem with confidence. The workshop covered file system management, shell scripting, process management, networking basics, and package management. Students gained hands-on experience through practical exercises and real-world scenarios.",
        speakers: [
            {
                name: "Abdelilah HABIB",
                role: "Student at EMSI Marrakech"
            },
            {
                name: "Mohamed ERRAJI",
                role: "Student at EMSI Marrakech"
            }
        ],
        tools: [
            "Ubuntu/Debian",
            "Bash Scripting",
            "Vim/Nano",
            "Git",
            "SSH",
            "Package Managers (apt, yum)"
        ],
        media: [
            { type: "image", url: "/assets/events/2024-2025/linux/photo1.webp" },
            { type: "image", url: "/assets/events/2024-2025/linux/photo2.webp" },
            { type: "image", url: "/assets/events/2024-2025/linux/photo3.webp" },
        ]
    },
];
