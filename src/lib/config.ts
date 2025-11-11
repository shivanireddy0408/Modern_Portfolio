import type { PortfolioConfig } from './types';

export const config: PortfolioConfig = {
    name: 'Shivani Reddy',
    role: 'Full Stack AI intern',
    about: 'I build innovative and scalable AI-powered applications for the web.',
    bio: "I’m passionate about combining artificial intelligence with full-stack development to create smart, data-driven solutions. I love writing clean, efficient code and designing systems that make technology feel effortless. Outside of coding, I enjoy exploring new technologies, learning new skills, and contributing to open-source projects.",
    contact: {
        email: 'shivanimreddy48@gmail.com',
        github: 'https://github.com/shivanireddy0408',
        linkedin: 'https://www.linkedin.com/in/shivani-reddy-998a36268',
        phone: '9353618001',
    },
    skills: [
        'React',
        'TypeScript',
        'JavaScript',
        'Next.js',
        'Node.js',
        'Tailwind CSS',
        'Python',
        'Express.js',
        'MongoDB',
        'GenAI'
    ],
    experience: [
        {
            duration: '2025 — Present',
            company: 'GN Jerbi Foundation',
            role: 'Full Stack AI intern',
            link: 'https://vtu.internyet.in/internships/90-full-stack-ai-internship',
            description: [
                'Developed a full-stack Task Manager application using Next.js and Prisma, integrating AI features for intelligent task automation.',
                'Built a To-Do app with Express.js for efficient task handling and RESTful API management.',
                'Implemented clean, scalable architecture and optimized database interactions for seamless performance.'
            ],
        }
   ],
    projects: [
        {
            name: 'personal portfolio',
            description:
                "My personal portfolio site (the one you're on) built with React, Next.js, and Tailwind CSS to showcase my work and skills.",
            technologies: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
            github: 'https://github.com',
            link: 'https://example.com',
        },
        {
            name: 'E-Commerce-Spa',
            description:
                'Developed a secure full-stack task management app using HTML, CSS, JS, Node.js, Express, and MongoDB Atlas with JWT authentication and cloud deployment.',
            technologies: [
                'HTML',
                'CSS',
                'JavaScript',
                'Node.js',
                'Express',
                'MongoDB Atlas',
                'JSON web Tokens (JWT)',
            ],
            github: 'https://github.com/shivanireddy0408/ecommerce-spa',
        },
        {
            name: 'Task Management App',
            description:
                'A Kanban-style task management tool with drag-and-drop functionality, user authentication, and real-time collaboration.',
            technologies: [
                'React',
                'Firebase',
                'React DnD',
                'Styled Components',
            ],
            github: 'https://github.com/shivanireddy0408',
            link: 'https://example.com',
        },
        {
            name: 'Data Visualization Dashboard',
            description:
                'Designed interactive Power BI dashboards to visualize and analyze key business metrics for data-driven decision-making.',
            technologies: ['PowerBI'],
            github: 'https://github.com/shivanireddy0408',
        },
    ],
};
