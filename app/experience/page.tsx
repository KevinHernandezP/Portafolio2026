'use client';

import { Box, Typography, Container, Paper } from "@mui/material";
import { motion, Variants } from "framer-motion";
import FolderIcon from '@mui/icons-material/Folder';

const experiences = [
    {
        id: 1,
        role: "Full-Stack Developer",
        company: "Idukay",
        location: "Ecuador",
        period: "May 2022 – January 2025",
        description: [
            "Identified, analyzed, and resolved complex errors across the entire technology stack, improving performance and user satisfaction.",
            "Developed and integrated new features, collaborating with product managers and designers to translate requirements into technical solutions.",
            "Worked with quality assurance engineers to maintain high quality standards and minimize errors during release cycles.",
            "Contributed to continuous improvement by writing clean, efficient, and maintainable code.",
            "Added end-to-end testing using Cypress E2E."
        ]
    },
    {
        id: 2,
        role: "Front-End & Mobile Developer",
        company: "Dr. Envíos",
        location: "Monterrey, México",
        period: "August 2020 – April 2022",
        description: [
            "Led the design and implementation of mobile and front-end functionalities using React and React Native, focusing on usability, a clean user interface, and cross-device responsiveness.",
            "Developed reusable components and dynamic forms to improve user experience and consistency.",
            "Created secure REST APIs with JWT and OAuth2, integrated with MySQL databases.",
            "Improved website performance and implemented responsive design for a better mobile experience.",
            "Implemented an email notification system."
        ]
    }
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const ExperiencePage = () => {
    return (
        <Box className="pixel-grid scanline" sx={{
            minHeight: 'calc(100vh - 64px)',
            py: { xs: 8, md: 12 },
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            {/* Ambient Background */}
            <Box
                component={motion.div}
                animate={{ opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                sx={{
                    position: 'absolute', top: '20%', left: '20%', width: '60vw', height: '60vw',
                    background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)',
                    zIndex: 0, borderRadius: '50%', filter: 'blur(80px)'
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                    <Typography variant="h2" sx={{
                        fontWeight: 800, mb: 2, textAlign: 'center',
                        background: 'linear-gradient(to right, #60A5FA, #A78BFA)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontSize: { xs: '3rem', md: '4.5rem' }
                    }}>
                        Experience.
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', mb: 10, fontWeight: 400 }}>
                        My professional journey and career milestones.
                    </Typography>
                </motion.div>

                <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ position: 'relative' }}>
                    {/* Centered Line for larger screens */}
                    <Box sx={{
                        position: 'absolute',
                        left: { xs: '28px', md: '50%' },
                        top: 0,
                        bottom: 0,
                        width: '2px',
                        background: 'linear-gradient(to bottom, rgba(14,165,233,0), rgba(14,165,233,0.3) 10%, rgba(14,165,233,0.3) 90%, rgba(14,165,233,0))',
                        transform: { xs: 'none', md: 'translateX(-50%)' },
                        zIndex: 0,
                    }} />

                    {experiences.map((exp, index) => (
                        <motion.div key={exp.id} variants={itemVariants} style={{ position: 'relative', zIndex: 1, marginBottom: '4rem' }}>
                            <Box sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' },
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>

                                {/* Content Card */}
                                <Box sx={{
                                    width: { xs: '100%', md: '45%' },
                                    pl: { xs: '60px', md: index % 2 !== 0 ? '50px' : 0 },
                                    pr: { xs: 0, md: index % 2 === 0 ? '50px' : 0 }
                                }}>
                                    <Paper elevation={0} sx={{
                                        p: { xs: 3, md: 4 },
                                        background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                        borderRadius: '20px',
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-5px)',
                                            borderColor: 'rgba(14,165,233,0.3)',
                                            boxShadow: '0 10px 30px -10px rgba(14,165,233,0.2)'
                                        }
                                    }}>
                                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#F1F5F9', mb: 1 }}>
                                            {exp.role}
                                        </Typography>
                                        <Typography variant="subtitle1" sx={{ color: '#38BDF8', fontWeight: 600, mb: 1 }}>
                                            {exp.company} <span style={{ color: '#94A3B8', fontWeight: 400 }}>• {exp.location}</span>
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: '#94A3B8', mb: 3, fontStyle: 'italic' }}>
                                            {exp.period}
                                        </Typography>

                                        <Box component="ul" sx={{ m: 0, pl: 2, color: 'text.secondary' }}>
                                            {exp.description.map((item, i) => (
                                                <Typography component="li" variant="body2" key={i} sx={{ mb: 1.5, lineHeight: 1.6 }}>
                                                    {item}
                                                </Typography>
                                            ))}
                                        </Box>
                                    </Paper>
                                </Box>

                                {/* Center Timeline Dot */}
                                <Box sx={{
                                    display: { xs: 'none', md: 'flex' },
                                    width: '10%',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>
                                    <Box sx={{
                                        width: '48px', height: '48px', borderRadius: '50%',
                                        background: 'rgba(15, 23, 42, 1)', border: '2px solid #38BDF8',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center',
                                        boxShadow: '0 0 20px rgba(56,189,248,0.4)', zIndex: 2
                                    }}>
                                        <FolderIcon sx={{ color: '#38BDF8', fontSize: '1.4rem' }} />
                                    </Box>
                                </Box>

                                {/* Empty space for other side */}
                                <Box sx={{ width: { xs: '0%', md: '45%' } }} />

                            </Box>

                            {/* Mobile Timeline Dot */}
                            <Box sx={{
                                display: { xs: 'flex', md: 'none' },
                                position: 'absolute', top: '24px', left: '16px',
                                width: '24px', height: '24px', borderRadius: '50%',
                                background: 'rgba(15, 23, 42, 1)', border: '2px solid #38BDF8',
                                justifyContent: 'center', alignItems: 'center',
                                boxShadow: '0 0 10px rgba(56,189,248,0.4)', zIndex: 2
                            }}>
                                <Box sx={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38BDF8' }} />
                            </Box>
                        </motion.div>
                    ))}
                </motion.div>
            </Container>
        </Box>
    );
};

export default ExperiencePage;