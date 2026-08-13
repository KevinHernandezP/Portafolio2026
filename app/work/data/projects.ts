export interface Project {
    id: string;
    title: string;
    role: string;
    category: string[];
    image: string | string[];
    description: string;
    highlights: string[];
    tags: string[];
    liveUrl?: string;
    featured?: boolean;
}

const projects: Project[] = [
    {
        id: 'drenvios',
        title: 'Dr Envio',
        role: 'Web & Mobile Developer',
        category: ['Web', 'Mobile', 'Full Stack'],
        image: ['/drenvios.png', '/drenvios1.png'],
        description:
            'Logistics and shipping platform with extensive experience in the sector. It allows you to generate national and international shipping labels at the best prices, connecting more than 10 courier services in one place.',
        highlights: [
            'Comprehensive web and mobile platform for quoting and generating guides in real time.',
            'Integration with more than 10 national and international shipping companies.',
            'Responsive design focused on user experience and operational agility.',
        ],
        tags: ['JavaScript', 'React', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
        liveUrl: 'https://drenvio.com',
        featured: true,
    },
    {
        id: 'idukay',
        title: 'Idukay',
        role: 'Full Stack Developer',
        category: ['Web', 'Full Stack'],
        image: '/idukay.png',
        description:
            'Leading educational management software for the K-12 school system. Innovating and continuously improving communication and interaction between teachers, students, parents, and administrators.',
        highlights: [
            'Development of SaaS modules for academic management and school monitoring.',
            'Direct real-time communication systems between teachers and families.',
            'Robust and scalable backend for high concurrency of educational users.',
        ],
        tags: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
        liveUrl: 'https://idukay.com',
        featured: true,
    },
    {
        id: 'Zen Tab Video',
        title: 'Zen Tab Video',
        role: 'Full Stack Developer',
        category: ['Web'],
        image: '/Extation.png',
        description:
            'Zen Tab Video is a Chrome and Brave extension that replaces the boring "New Tab" screen with a custom video background, an elegant clock, and a "glassmorphic" settings panel. Fully optimized for zero-lag performance using IndexedDB and Blob URLs.',
        highlights: [
            '🕒 Real-time Clock: 24h format with integrated date display.',
            '🎬 Custom Video Background: Upload your own video (WebM/MP4)',
            '⚡ Ultra Lightweight: Instant loading with zero delay (Zero Lag)',
            '🎨 Glassmorphism UI: Modern sidebar with background blur effects',
            '🛠 Opacity Control: Adjust video transparency for better readability'
        ],
        tags: ['JavaScript', 'Html'],
        liveUrl: 'https://github.com/KevinHernandezP/Zen-wallpaper',
        featured: true,
    },
    {
        id: 'CryptoFund',
        title: 'Crypto-Fund',
        role: 'Full Stack Developer',
        category: ['Web', 'Full Stack'],
        image: '/Extation.png',
        description:
            'Crypto-Fund is a full-stack web application designed for tracking cryptocurrency portfolios and executing simulated crypto purchases in real time. It features a responsive dashboard frontend powered by React and Vite, backed by an Express REST API, and integrates with the CoinGecko API for real-time market prices.',
        highlights: [
            '📊 Live Price Monitoring: Integrates with CoinGecko to display up-to-date market rates for BTC, ETH, and SOL, complete with manual and auto-refresh indicators.',
            '💼 Portfolio Summary: Displays remaining USD cash, current value of individual crypto holdings, and total overall portfolio worth.',
            '🛒 Instant Simulated Buy: Buy fractional or full cryptocurrency tokens using available USD funds with automatic validation against your cash balance.',
            '🐳 Fully Containerized: Uses Docker and Docker Compose for zero-configuration, environment-agnostic local deployment.',
        ],
        tags: ['JavaScript', 'Html', 'nextjs', 'docker', 'nodejs', 'express'],
        liveUrl: 'https://github.com/KevinHernandezP/Crypto-Fund',
        featured: true,
    },
    {
        id: 'CVMatcher',
        title: 'CV-Matcher',
        role: 'Full Stack Developer',
        category: ['Web', 'Full Stack'],
        image: '/Cvmatcher.png',
        description:
            'A full-stack application that compares a PDF resume against a job description and returns a compatibility score and missing skills.',
        highlights: [
            '📊 Optimize your job application with AI-powered resume analysis',
            '💼 Analysis the job position with your cv and check if you fit perfect',
        ],
        tags: ['JavaScript', 'Html', 'nextjs', 'docker', 'python', 'numpy', 'fastApi'],
        liveUrl: 'https://github.com/KevinHernandezP/CvMatcher.IA',
        featured: true,
    },
    {
        id: 'finflow-ia',
        title: 'FINFLOW IA',
        role: 'Mobile Developer',
        category: ['Mobile'],
        image: ['/FINFLOW.png', '/FINFLOW1.png'],
        description:
            'AI Expense Optimizer is a modern mobile personal-finance application built with **React Native and Expo** that helps users track their expenses, automatically categorize transactions with AI, visualize their spending habits, and discover personalized opportunities to save money.',
        highlights: [
            '🤖 AI-powered expense categorization',
            '💡 Personalized saving opportunities',
            '📅 Automated weekly financial insights',
            '📊 Visualize your spending habits'
        ],
        tags: ['JavaScript', 'React native', 'zustand', 'android', 'ios', 'node.js', 'express.js'],
        liveUrl: 'https://github.com/KevinHernandezP/FINFLOW-AI',
        featured: true,
    },
    {
        id: 'Glob',
        title: 'Glob',
        role: 'Mobile Developer',
        category: ['Mobile', 'Mobile Game'],
        image: ['/glob1.png', '/glob2.png', '/glob3.png'],
        description:
            'Glob is a mobile game created by me, in which you have to guide a white ball through a maze of obstacles, is only for android ',
        highlights: [
            'Mobile game for android',
        ],
        tags: ['Unity', 'C#', 'android'],
        liveUrl: 'https://github.com/KevinHernandezP/Glob.Game',
        featured: false,
    }
];

export default projects;
