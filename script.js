document.addEventListener('DOMContentLoaded', function() {
    // TAB SYSTEMS 
    const mainTabs = document.querySelectorAll('.sidebar li');
    const mainTabContents = document.querySelectorAll('.tab-content');
    const contentArea = document.querySelector('.content');

    mainTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            mainTabs.forEach(t => t.classList.remove('active'));
            mainTabContents.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');

            // THIS IS THE SCROLLING FIX 
            if (contentArea) {
                contentArea.scrollTop = 0;
            }
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;

        });
    });

    const projectTabs = document.querySelectorAll('.project-tabs .tab-btn');
    const projectContainers = document.querySelectorAll('.projects-container');

    projectTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            projectTabs.forEach(b => b.classList.remove('active'));
            projectContainers.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.dataset.target;
            document.getElementById(target).classList.add('active');
        });
    });

    // TYPEWRITER EFFECT
    const typingText = document.querySelector('.typing-text');
    
    if (typingText) {
        const text="BIKRAM<br>SOREN";
    
        let i = 0;
    
        typingText.innerHTML = "";
    
        function typeWriter() {
    
            if (i < text.length) {
    
                if (text.substring(i, i + 4) === "<br>") {
    
                    typingText.innerHTML += "<br>";
                    i += 4;
    
                } else {
    
                    typingText.innerHTML += text.charAt(i);
                    i++;
    
                }
    
                setTimeout(typeWriter, 100);
            }
        }
    
        typeWriter();
    }
    // DYNAMIC CONTENT RENDERING 

    // 1. PROJECTS
    // const projects = [
    //     { title: "Personal Portfolio Website", description: "A responsive portfolio built with HTML, CSS, and vanilla JavaScript.", tags: ["HTML", "CSS", "JavaScript"], image: "https://placehold.co/600x400/2C3E50/FFFFFF?text=Portfolio", demo: "#", code: "#", status: "completed" },
    //     { title: "Cattlytix", description: "A dynamic form for research. Further details are confidential (For Now).", tags: ["HTML", "CSS", "JS", "Python", "Excel"], image: "https://placehold.co/600x400/2ecc71/FFFFFF?text=Cattlytix", demo: "#", code: "#", status: "completed" },
    //     { title: "OncoSense", description: "An innovative oral cancer detection device. Further details are confidential (For Now).", tags: ["Python", "C", "C++", "Arduino", "TensorFlow"], image: "https://placehold.co/600x400/e74c3c/FFFFFF?text=OncoSense", demo: "#", code: "#", status: "ongoing" },
    //     { title: "Indian PorkValueChain", description: "Developing a pork value chain traceability system using blockchain technology to ensure transparency and security in supply chains. Further details are confidential (For Now).", tags: ["Blockchain", "Security", "Web3"], image: "https://placehold.co/600x400/3498db/FFFFFF?text=Blockchain", demo: "#", code: "#", status: "ongoing" },
    //     { title: "Bollworm Counter", description: "An agricultural tech project to automatically count bollworms, aiding in pest control and crop management.", tags: ["HTML", "JS", "CSS", "Firebase", "Arduino", "C++"], image: "https://placehold.co/600x400/9b59b6/FFFFFF?text=Bollworm Counter", demo: "#", code: "#", status: "ongoing" }
    // ];
    const projects = [
        { 
            title: "Cattlytix", 
            affiliations: [
                "ICAR-Agricultural Technology Application Research Institute, Kolkata",
                "ImageIDGP Laboratory",
                "Kalyani Government Engineering College"
            ],
            copyright: { status: "Registered", diaryNumber: "SW-2840/2026-CO" },
            description: "A specialized digital data entry and analysis system designed to collect and process comprehensive spatial and socioeconomic data from integrated farming systems.", 
            tags: ["HTML", "CSS", "JS", "Python", "Excel"], 
            image: "https://placehold.co/600x400/2ecc71/FFFFFF?text=Cattlytix", 
            status: "completed" 
        },
        {
            title: "PorkPath-India",
            affiliations: [
                "ICAR-National Research Centre on Pig",
                "ImageIDGP Laboratory",
                "Kalyani Government Engineering College"
            ],
            copyright: { status: "Applied(Scrutiny)", diaryNumber: "SW-12631/2026-CO" },
            description: "Blockchain-based farm-to-fork pork value chain traceability system ensuring transparency, security, and immutable tracking across the entire supply chain. Further details are confidential (For Now).",
            tags: ["Blockchain", "Security", "Web3"],
            image: "https://placehold.co/600x400/3498db/FFFFFF?text=PorkPath-India",
            status: "completed"
        },
        { 
            title: "Terai-IFS",
            affiliations: [
                "Uttar Banga Krishi Vishwavidyalaya",
                "ImageIDGP Laboratory",
                "Kalyani Government Engineering College"
            ],
            copyright: { status: "Applied(Scrutiny)", diaryNumber: "SW-16412/2026-CO" },
            description: "Engineered a Decision Support System (DSS) for Integrated Farming Systems in the Terai region. Optimized resource allocation for farmers by 40% by building a logic-heavy web platform that provides data-driven agricultural insights.", 
            tags: ["React", "Node.js", "Express.js", "HTML", "CSS", "MongoDB"], 
            image: "https://placehold.co/600x400/2ecc71/FFFFFF?text=Terai-IFS", 
            status: "completed" 
        },
        { 
            title: "OncoSense", 
            affiliations: [
                "National Institute of Biomedical Genomics, Kalyani",
                "Kalyani Government Engineering College"
            ],
            description: "An innovative oral cancer detection device. Further details are confidential (For Now).", 
            tags: ["Python", "C", "C++", "Arduino", "TensorFlow"], 
            image: "https://placehold.co/600x400/e74c3c/FFFFFF?text=OncoSense", 
            status: "ongoing" 
        },
        { 
            title: "Bollworm Counter & Alert System", 
            affiliations: [
                "ImageIDGP Laboratory",
                "Kalyani Government Engineering College"
            ],
            description: "An agricultural tech project to automatically count bollworms and alert the farmer, aiding in pest control and crop management.", 
            tags: ["HTML", "JS", "CSS", "Firebase", "Arduino", "C++"], 
            image: "https://placehold.co/600x400/9b59b6/FFFFFF?text=Bollworm Counter and Alert System", 
            status: "completed" 
        },
        { 
            title: "Personal Portfolio Website", 
            affiliations: [
                "Independent"
            ],
            description: "A responsive portfolio built with HTML, CSS, and JavaScript.", 
            tags: ["HTML", "CSS", "JavaScript"], 
            image: "https://placehold.co/600x400/2C3E50/FFFFFF?text=Portfolio", 
            status: "completed" 
        },
        { 
            title: "ESP32 Bitcoin Lottery Miner", 
            affiliations: [
                "Independent"
            ],
            description: "A dual-core ESP32 based Bitcoin lottery miner with real Stratum protocol support, SHA-256 hashing, live BTC price tracking, WiFi synced clock, OLED dashboard UI, and solo mining integration using ckpool. [Version 1.0]", 
            tags: ["ESP32", "C++", "Arduino", "SHA-256", "WiFi", "OLED", "Bitcoin", "Stratum"], 
            image: "https://placehold.co/600x400/ff8c00/FFFFFF?text=ESP32+Bitcoin+Miner", 
            status: "completed"
        },
        { 
            title: "SafeStep", 
            affiliations: [
                "Independent"
            ],
            description: "A secure personal finance management application featuring a 'Safe to Spend' engine for longitudinal spending analysis and multi-account tracking.", 
            tags: ["React Native", "Expo", "Tailwind CSS", "Biometric Auth"], 
            image: "https://placehold.co/600x400/28a745/FFFFFF?text=SafeStep", 
            status: "completed" },
        { 
            title: "AI in Pig", 
            affiliations: [
                "ICAR-National Research Centre on Pig",
                "ImageIDGP Laboratory",
                "Kalyani Government Engineering College"
            ],
            description: "A specialized data tracking and analytics mobile application featuring an optimized core engine for livestock reproductive management, custom layout architectures, and secure local data synchronization.", 
            tags: ["Android SDK", "Java", "XML", "Gradle Build System", "Play Console Deployment"], 
            image: "https://placehold.co/600x400/17a2b8/FFFFFF?text=AI in Pig", 
            status: "completed" 
        },
        { 
            title: "B Bank", 
            affiliations: [
                "Independent"
            ],
            description: "An Smart Expenses Management Application. [Version 1.4]", 
            tags: ["React", "Node.js", "HTML", "CSS", "MongoDB"], 
            image: "https://placehold.co/600x400/3177e8/FFFFFF?text=B Bank", 
            status: "completed" 
        },
        { 
            title: "Gurukul Computer Academy", 
            affiliations: [
                "Gurukul Computer Academy"
            ],
            description: "I have developed a comprehensive website for Gurukul Computer Academy, a institution dedicated to providing quality computer education to students.", 
            tags: ["HTML", "CSS", "JS"], 
            image: "https://placehold.co/600x400/F1C40F/FFFFFF?text=GCA", 
            status: "completed"
        },
        { 
            title: "RFID-Portfolio-Gemini-Opener", 
            affiliations: [
                "Independent"
            ],
            description: "An Arduino and Python-based system that uses RFID authentication to automatically launch predefined applications or websites, such as a personal portfolio or Google Gemini.", 
            tags: ["Arduino", "Python", "RFID", "Automation", "IoT"], 
            image: "https://placehold.co/600x400/d60d5d/FFFFFF?text=RFID-P-G-O", 
            status: "completed"
        },
    ];

    const completedGrid = document.getElementById('completed-projects-grid');
    const ongoingGrid = document.getElementById('ongoing-projects-grid');

    if (completedGrid) completedGrid.innerHTML = '';
    if (ongoingGrid) ongoingGrid.innerHTML = '';

    const completedProjects = projects.filter(p => p.status === 'completed');
    const ongoingProjects = projects.filter(p => p.status === 'ongoing');

    <div class="project-status ${project.status}">
        ${project.status === "completed"
            ? '<i class="fas fa-check-circle"></i> Completed'
            : '<i class="fas fa-flask"></i> Ongoing'}
    </div>

    // const createProjectCard = (project) => {
    //     const projectCard = document.createElement('div');
    //     projectCard.className = 'project-card hidden';
    //     projectCard.innerHTML = `
    //         <div class="project-image"><img src="${project.image}" alt="${project.title}"></div>
    //         <div class="project-info">
    //             <h3 class="project-title">${project.title}</h3>
    //             <p class="project-description">${project.description}</p>
    //             <div class="project-tags">${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}</div>
    //         </div>`;
    //     return projectCard;
    // };
    const createProjectCard = (project) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card hidden';
    
        // Determine the CSS class based on status
        const copyrightClass = project.copyright && project.copyright.status === "Registered" 
            ? "project-copyright granted" 
            : "project-copyright";
        
        // Change shield emoji/icon to a checkmark badge if granted
        const copyrightStatusText = project.copyright && project.copyright.status === "Registered"
            ? `✅ Copyright ${project.copyright.status}`
            : `🛡 Copyright ${project.copyright ? project.copyright.status : ""}`;
    
        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
    
            <div class="project-info">
    
                <h3 class="project-title">${project.title}</h3>
    
                ${project.affiliations ? `
                <p class="project-affiliations">
                    ${project.affiliations.join(" • ")}
                </p>
                ` : ""}
    
                ${project.copyright ? `
                <p class="${copyrightClass}">
                    ${copyrightStatusText} (${project.copyright.diaryNumber})
                </p>
                ` : ""}
    
                <p class="project-description">${project.description}</p>
    
                <div class="project-tags">
                    ${project.tags.map(tag =>
                        `<span class="project-tag">${tag}</span>`
                    ).join('')}
                </div>
    
            </div>
        `;
    
        return projectCard;
    };
    // const createProjectCard = (project) => {
    //     const projectCard = document.createElement('div');
    //     projectCard.className = 'project-card hidden';
    //     projectCard.innerHTML = `
    //         <div class="project-image"><img src="${project.image}" alt="${project.title}"></div>
    //         <div class="project-info">
    //             <h3 class="project-title">${project.title}</h3>
    //             <p class="project-description">${project.description}</p>
    //             <div class="project-tags">${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}</div>
    //             <div class="project-links">
    //                 <a href="${project.demo}" class="project-link" target="_blank"><i class="fas fa-external-link-alt"></i> Demo</a>
    //                 <a href="${project.code}" class="project-link" target="_blank"><i class="fab fa-github"></i> Code</a>
    //             </div>
    //         </div>`;
    //     return projectCard;
    // };

    if (completedGrid) completedProjects.forEach(project => completedGrid.appendChild(createProjectCard(project)));
    if (ongoingGrid) ongoingProjects.forEach(project => ongoingGrid.appendChild(createProjectCard(project)));

    // WORK EXPERIENCE
    const workExperience = [
        { title: "Researcher", company: "National Institute of Biomedical Genomics", date: "October 2023 - July 2026", description: "Developed a functional prototype for cancer detection using data-driven techniques. Engineered an intelligent, real-time responsive screening system integrating IoT hardware architectures and Machine Learning frameworks." },
        { title: "Full Stack Web & IoT Developer", company: "ImageIDGP Research Laboratory", date: "Jan 2025 - June 2026", description: "Architected multiple real-time Software as well as IoT projects focused on smart systems and automation, alongside deploying several production-ready full-stack web applications. Actively mentored juniors, guiding them through hardware prototyping and hands-on software implementations." },
        { title: "Convenor", company: "Infinitio (Math Club of KGEC)", date: "July 2025 - July 2026", description: "Led the mathematics club of Kalyani Government Engineering College as the Convenor. Oversear the strategic planning, budgeting, and execution of all technical workshops, competitive events, and club activities." },
        { title: "Convenor", company: "Les Quizerables (Quiz Club of KGEC)", date: "July 2025 - July 2026", description: "Served as the Convenor for the official quiz club of Kalyani Government Engineering College. Organized large-scale intra and inter-college quiz competitions, managed core operations, and successfully cultivated a vibrant quizzing culture." },
        { title: "NSS Student Coordinator & NSS Lead", company: "NSS, KGEC Unit", date: "July 2024 - July 2026", description: "Served as the Student Coordinator and Lead Volunter. Directed a large volunteer team in executing structural social service initiatives and community outreach programs, maximizing regional engagement and impact." }
    ];
    const experienceTimeline = document.getElementById('experience-timeline');
    if (experienceTimeline) {
        experienceTimeline.innerHTML = '';
        workExperience.forEach(exp => {
            const item = document.createElement('div');
            item.className = 'timeline-item hidden';
            item.innerHTML = `
                <div class="timeline-date">${exp.date}</div>
                <div class="timeline-content">
                    <h4 class="timeline-title">${exp.title}</h4>
                    <span class="timeline-subtitle">${exp.company}</span>
                    <p class="timeline-description">${exp.description}</p>
                </div>`;
            experienceTimeline.appendChild(item);
        });
    }

    // EDUCATION
    const education = [
        { degree: "M. Tech in Biomedical Engineering", university: "INDIAN INSTITUTE OF TECHNOLOGY BOMBAY", date: "2026 - 2028", description: "Currently pursuing my Master's degree" },
        { degree: "B. Tech in Information Technology", university: "KALYANI GOVERNMENT ENGINEERING COLLEGE", date: "2022 - 2026", description: "Program completed; final semester results awaited." },
        { degree: "Intermediate (H.S.)", university: "UNION ACADEMY, KALCHINI", date: "2020 - 2022", description: "Percentage: 85.40%" },
        { degree: "Matriculation", university: "UNION ACADEMY, KALCHINI", date: "2013 - 2020", description: "Percentage: 91.00%" }
    ];
    const educationTimeline = document.getElementById('education-timeline');
    if (educationTimeline) {
        educationTimeline.innerHTML = '';
        education.forEach(edu => {
            const item = document.createElement('div');
            item.className = 'timeline-item hidden';
            item.innerHTML = `
                <div class="timeline-date">${edu.date}</div>
                <div class="timeline-content">
                    <h4 class="timeline-title">${edu.degree}</h4>
                    <span class="timeline-subtitle">${edu.university}</span>
                    <p class="timeline-description">${edu.description}</p>
                </div>`;
            educationTimeline.appendChild(item);
        });
    }

    // SKILLS
    const skills = {
        "Programming Languages": [
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
            { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
            { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
            { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
            { name: "R", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg", note: "Basics" }
        ],
        "IoT & Hardware Engineering": [
            { name: "PCB Design & Fabrication", icon: "https://img.icons8.com/fluency/48/circuit.png" },
            { name: "ESP32 Ecosystem", icon: "https://cdn.simpleicons.org/espressif/E7352C" },
            { name: "ESP8266 & D1 Mini", icon: "https://cdn.simpleicons.org/espressif/E7352C", note: "NodeMCU/WeMos" },
            { name: "Arduino Boards & IDE", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" }
        ],
        "EDA & CAD Software": [
            { name: "Proteus Design Suite", icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png" },
            { name: "Xilinx Vivado / ISE", icon: "https://cdn.simpleicons.org/amd" },
            { name: "AutoCAD", icon: "https://cdn.simpleicons.org/autodesk/06B6C4" }
        ],
        "Mobile Development": [
            { name: "Android SDK", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
            { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
            { name: "Kotlin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" }
        ],
        "Frontend": [
            { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
            { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
            { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" }
        ],
        "Backend & Blockchain": [
            { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
            { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
            { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
            { name: "Blockchain / Web3", icon: "https://cdn.simpleicons.org/blockchaindotcom/133A8D" }
        ],
        "Database": [
            { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"},
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
            { name: "SQLite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" },
            { name: "Excel", icon: "https://upload.wikimedia.org/wikipedia/commons/7/73/Microsoft_Excel_2013-2019_logo.svg" }
        ],
        "Core CS & Research": [
            { name: "Data Structures & Algorithms", icon: "https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-algorithms-data-analytics-flaticons-flat-flat-icons.png" },
            { name: "Computer Vision", icon: "https://img.icons8.com/ios-filled/50/eye-checked.png" },
            { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
            { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" }
        ],
        "Deployment & Tools": [
            { name: "Git & GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
            { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
            { name: "Render", icon: "https://cdn.simpleicons.org/render/46E3B7" }
        ]
    };
    const skillsContainer = document.querySelector('.skills-container');
    if (skillsContainer) {
        skillsContainer.innerHTML = '';
        for (const category in skills) {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'skill-category hidden';
            let skillsHTML = skills[category].map(skill => `
                <div class="skill-item">
                    <img src="${skill.icon}" alt="${skill.name}" class="skill-icon">
                    <span class="skill-name">${skill.name} ${skill.note ? `<small>(${skill.note})</small>` : ''}</span>
                </div>`).join('');
            categoryDiv.innerHTML = `<h3>${category}</h3>${skillsHTML}`;
            skillsContainer.appendChild(categoryDiv);
        }
    }

    // ACHIEVEMENTS & CERTIFICATIONS
    const achievements = [
        {
            title: "CATTLYTIX – REGISTERED COPYRIGHT BY COPYRIGHT OFFICE, GOVERNMENT OF INDIA",
            issuer: "Copyright Office, Government Of India (in collaboration with Department of IT, KGEC & ICAR-ATARI)",
            date: "14th July 2026",
            description: "Official registration of copyright (Certificate No: SW-2840/2026-CO) for 'Cattlytix', a specialized digital data entry and analysis software system designed to collect, process, and analyze comprehensive spatial and socioeconomic data for non-productive cattle management within integrated farming systems.",
            image: "assets/C_Cattlytix_Copyright.jpg", 
            link: "https://drive.google.com/file/d/1LwP56yP1Ni1HyQv4EHvDxkj8Z4qAPKZY/view?usp=sharing" 
        },
        {
            title: "CERTIFICATE OF COMPLETION OF A RESEARCH & DEVELOPMENT INTERNSHIP AT THE IMAGEIDGP LABORATORY",
            issuer: "ImageIDGP Laboratory, Kalyani Government Engineering College",
            date: "3rd July 2025",
            description: "This certificate is awarded to Bikram Soren, in recognition of successfully completing a research internship at the ImageIDGP Lab, showcasing dedication, expertise, and outstanding contributions to the field.",
            image: "assets/C_imageidgp.jpg",
            link: "https://drive.google.com/file/d/1CaCzByIqbuZ6DsmUO451ZZPsKKDnBNMy/view?usp=sharing"
        },
        {
            title: "CERTIFICATE OF SERVICE – NATIONAL SERVICE SCHEME (NSS)",
            issuer: "National Service Scheme (NSS), Kalyani Government Engineering College",
            date: "15th July 2026",
            description: "Awarded in recognition of four years of dedicated service (2022–2026) to the National Service Scheme (NSS). Served as NSS Student Lead (2024–2025) and NSS Student Coordinator (2025–2026), leading community outreach, environmental awareness, health and educational initiatives while coordinating volunteers and organizing impactful social service programs.",
            image: "assets/C_nss.jpeg",
            link: "https://drive.google.com/file/d/1UDqVyZpPotQgDNYmhJyDGWE1rmTOTY5U/view?usp=drive_link"
        },
        {
            title: "CERTIFICATE OF SERVICE AS CONVENOR OF LES QUIZERABLES (QUIZ CLUB OF KGEC)",
            issuer: "Les Quizerables, Kalyani Government Engineering College",
            date: "14th July 2026",
            description: "Awarded for successfully serving with distinction as the Convenor of LesQuizerables during the Academic Year 2025–2026. Demonstrated exemplary leadership and organizational skills in planning and coordinating intra-college and inter-college quiz competitions, managing club operations, and promoting a vibrant culture of learning and critical thinking.",
            image: "assets/C_Les_Quizerables.jpeg",
            link: "https://drive.google.com/file/d/1FE37UBLaY6ZgC9tLxm4kQWNYDjwmoqM-/view?usp=drive_link" 
        },
        {
            title: "CERTIFICATE OF SERVICE AS CONVENOR OF INFINITIO (MATHEMATICS CLUB OF KGEC)",
            issuer: "Infinitio, Kalyani Government Engineering College",
            date: "14th July 2026",
            description: "Awarded for successfully serving with distinction as the Convenor of Infinitio during the Academic Year 2025–2026. Demonstrated exemplary leadership in planning and organizing mathematics competitions, workshops, and academic events while promoting analytical thinking, problem-solving, and active student engagement.",
            image: "assets/C_Infinitio.jpeg",
            link: "https://drive.google.com/file/d/13r6EefpILhSggED7OQ-KK-zW1rtgRF8V/view?usp=drive_link" 
        },
        {
            title: "PORKPATH-INDIA – BLOCKCHAIN BASED TRACEABILITY SYSTEM",
            issuer: "ICAR-National Research Centre on Pig, Kalyani Government Engineering College, ImageIDGP Laboratory",
            date: "8th June 2025",
            description: "This certificate is awarded to Bikram Soren for successfully completing the innovative project 'PorkVality', a blockchain-based traceability system for the pork value chain. The project showcased expertise in blockchain architecture, backend development, QR-based product tracking, custom mining implementation, and secure immutable record management.",
            image: "assets/C_PorkPath.jpeg",
            link: "https://drive.google.com/file/d/10NWGbJ6YfZdNRhGQ_oq836JvbHDON8If/view?usp=drive_link"
        },
        {
            title: "CATTLYTIX – ADVANCED ANALYTICS FOR NON-PRODUCTIVE CATTLE MANAGEMENT",
            issuer: "ICAR-Agricultural Technology Application Research Institute, Kolkata, Kalyani Government Engineering College, ImageIDGP Laboratory",
            date: "19th January 2026",
            description: "This certificate is awarded to Bikram Soren for successfully completing the innovative project 'Cattlytix', a specialized analytics platform for non-productive cattle management. The project demonstrated strong expertise in software architecture, backend development, offline-capable analytics systems, and livestock data management solutions.",
            image: "assets/C_Cattlytix.jpeg",
            link: "https://drive.google.com/file/d/1cxt5Wk9_IOepUM3KrQD0ibbKTY4Hc_x2/view?usp=drive_link"
        },
        {
            title: "BOLLWORM COUNTER & ALERT SYSTEM – IOT BASED SMART AGRICULTURAL PEST MANAGEMENT SYSTEM",
            issuer: "Kalyani Government Engineering College, ImageIDGP Laboratory",
            date: "8th June 2025",
            description: "This certificate is awarded to Bikram Soren for successfully completing the innovative project 'Bollworm Counter', an IoT-based agricultural pest monitoring system. The project highlighted expertise in embedded systems, ESP8266 programming, IR sensor integration, GSM communication, and real-time automated pest detection and alert systems.",
            image: "assets/C_BCandAS.jpeg",
            link: "https://drive.google.com/file/d/12Ka3FqsPlYdmJMnK96z-tRQzuYuxX7a3/view?usp=drive_link"
        },
        {
            title: "TERAI-IFS – DECISION SUPPORT SYSTEM FOR INTEGRATED FARMING SYSTEM",
            issuer: "Uttar Banga Krishi Viswavidyalaya, Kalyani Government Engineering College, ImageIDGP Laboratory",
            date: "8th June 2026",
            description: "This certificate is awarded to Bikram Soren for successfully completing the project 'Terai-IFS', an advanced web-based agricultural planning and financial forecasting platform. The project highlighted expertise in full-stack web development (React.js, Node.js, Express.js, MongoDB), complex algorithmic logic design, interactive data visualization, and client-side automated PDF report generation.",
            image: "assets/C_TeraiIFS.jpeg",
            link: "https://drive.google.com/file/d/1ZEIkVUkgaPP3QD8fw0mQiKLdjU03yGgN/view?usp=drive_link"
        },
        {
            title: "PIGINSEMINATION MOBILE APPLICATION & OPTIMIZATION SYSTEM – AI IN PIG",
            issuer: "ICAR-National Research Centre on Pig, Kalyani Government Engineering College, ImageIDGP Laboratory",
            date: "8th June 2026",
            description: "This certificate is awarded to Bikram Soren for successfully completing the innovative project 'PigInsemination', a specialized mobile solution for livestock reproductive tracking. The project highlighted expertise in full-stack Android development, SDK migration to target contemporary frameworks (API Level 35), advanced layout component refactoring, custom view engineering, and secure cryptographic keystore deployment to the Google Play Store.",
            image: "assets/C_PigInsemination.jpeg",
            link: "https://drive.google.com/file/d/1La-9fHiT8_z29r6Kk6ImHKAHU3K85RZX/view?usp=drive_link"
        },
        {
            title: "FASTEST TIME TO SOLVE MIRROR RUBIK'S CUBE BLINDFOLDED USING ONE HAND",
            issuer: "World Wide Book of Records",
            date: "27th July 2022",
            description: "THE WORLD RECORD OF FASTEST TIME TO SOLVE MIRROR RUBIK'S CUBE BLINDFOLDED USING ONE HAND IS ACHIEVED BY BIKRAM SOREN ON 27 JULY 2022 IN UTTAR LATABARI, WEST BENGAL ,INDIA. HE (Born 10 March, 2005) SOLVED MIRROR RUBIK'S CUBE BLINDFOLDED USING ONE HAND IN 4 MINUTES 56.70 SECONDS AND HAS SET A RECORD FOR THE WORLDWIDE BOOK OF RECORDS.",
            image: "assets/A_wwbor.png",
            link: "https://www.worldwideworldrecords.com/post/fastest-time-to-solve-mirror-rubik-s-cube-blindfolded-using-one-hand#:~:text=THE%20WORLD%20RECORD%20OF%20FASTEST,LATABARI%2C%20WEST%20BENGAL%20%2CINDIA." // TODO: Add the actual verification link
        }
    ];

    const achievementsGrid = document.getElementById('achievements-grid');
    if (achievementsGrid) {
        achievementsGrid.innerHTML = '';
        achievements.forEach(ach => {
            const card = document.createElement('div');
            card.className = 'achievement-card hidden';
            card.innerHTML = `
                <div class="achievement-image">
                    <img src="${ach.image}" alt="${ach.title}">
                </div>
                <div class="achievement-info">
                    <h3 class="achievement-title">${ach.title}</h3>
                    <p class="achievement-issuer">${ach.issuer} - <span class="achievement-date">${ach.date}</span></p>
                    <p class="achievement-description">${ach.description}</p>
                    <div class="achievement-links">
                         <a href="${ach.link}" class="achievement-link" target="_blank"><i class="fas fa-link"></i> Verify</a>
                    </div>
                </div>`;
            achievementsGrid.appendChild(card);
        });
    }

    // FORM SUBMISSION LOGIC 
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const form = e.target;
            const data = new FormData(form);
            const status = document.getElementById('formStatus');

            fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    status.innerHTML = "Thanks for your message!";
                    status.style.color = 'var(--accent)';
                    form.reset();
                } else {
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                        } else {
                            status.innerHTML = "Oops! There was a problem submitting your form.";
                        }
                        status.style.color = '#e74c3c';
                    });
                }
            }).catch(error => {
                status.innerHTML = "Oops! There was a problem submitting your form.";
                status.style.color = '#e74c3c';
            });
        });
    }

    // SHARE BUTTON LOGIC
    const shareBtn = document.getElementById('share-btn');
    const modal = document.getElementById('share-modal');
    const closeBtn = document.querySelector('.close-btn');
    const shareLinkInput = document.getElementById('share-link-input');
    const copyLinkBtn = document.getElementById('copy-link-btn');
    
    if (shareBtn) {
        shareBtn.addEventListener('click', async (event) => {
            event.preventDefault();
    
            const shareData = {
                title: "Bikram Soren | Portfolio",
                text: "Check out Bikram Soren's portfolio!",
                url: window.location.href
            };
    
            if (navigator.share) {
                try {
                    await navigator.share(shareData);
                    console.log('Portfolio shared successfully');
                } catch (err) {
                    console.log(`Couldn't share portfolio: ${err}`);
                }
            } else {
                shareLinkInput.value = window.location.href;
                modal.classList.remove('hidden');
            }
        });
    }
    
    if (modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    
        window.addEventListener('click', (event) => {
            if (event.target == modal) {
                modal.classList.add('hidden');
            }
        });
    
        copyLinkBtn.addEventListener('click', () => {
            shareLinkInput.select();
            navigator.clipboard.writeText(shareLinkInput.value).then(() => {
                copyLinkBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyLinkBtn.textContent = 'Copy';
                }, 2000);
            });
        });
    }
    
    // SCROLL ANIMATION 
    function setupObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, {
            threshold: 0.1
        });

        const hiddenElements = document.querySelectorAll('.hidden');
        hiddenElements.forEach((el) => observer.observe(el));
    }
    setupObserver();
    
    mainTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            setTimeout(setupObserver, 50); 
        });
    });


    // THEME SWITCHER LOGIC 
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme) {
            document.body.classList.add(currentTheme);
        }
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            let theme = document.body.classList.contains('light-theme') ? 'light-theme' : 'dark-theme';
            localStorage.setItem('theme', theme);
        });
    }
});
