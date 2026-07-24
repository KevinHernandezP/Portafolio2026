interface Project {
    id: string;
    title: string;
    role: string;
    category: string[];
    image: string;
    description: string;
    highlights: string[];
    tags: string[];
    liveUrl?: string;
    featured?: boolean;
}

const projects: Project[] = [
    {
        id: 'drenvios',
        title: 'DrEnvio',
        role: 'Web & Mobile Developer',
        category: ['Web', 'Mobile', 'Full Stack'],
        image: '/drenvios.png',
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
];

export default projects;
