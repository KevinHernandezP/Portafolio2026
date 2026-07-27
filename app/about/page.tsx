'use client';

import { Box, Typography, Container, Chip, Paper } from "@mui/material";
import { motion, Variants } from "framer-motion";

const skills = [
  "TypeScript", "Next.js", "Python", "Node.js", "MongoDB", "PostgreSQL", 
  "React", "React Native", "API Design", "System Scalability", "AI Integration"
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const AboutPage = () => {
    return (
        <Box className="pixel-grid scanline" sx={{ 
            minHeight: 'calc(100vh - 64px)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            position: 'relative', 
            overflow: 'hidden', 
            py: { xs: 8, md: 12 }
        }}>
            {/* Ambient Backgrounds */}
            <Box
                component={motion.div}
                animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                sx={{
                    position: 'absolute', top: '0%', right: '10%', width: '40vw', height: '40vw',
                    background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 60%)',
                    zIndex: 0, borderRadius: '50%', filter: 'blur(40px)'
                }}
            />
            <Box
                component={motion.div}
                animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 2 }}
                sx={{
                    position: 'absolute', bottom: '-10%', left: '0%', width: '50vw', height: '50vw',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 60%)',
                    zIndex: 0, borderRadius: '50%', filter: 'blur(60px)'
                }}
            />
            
            <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
                <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    
                    <motion.div variants={itemVariants}>
                        <Typography variant="h2" sx={{ 
                            fontWeight: 800, mb: 3, 
                            background: 'linear-gradient(to right, #60A5FA, #A78BFA)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontSize: { xs: '3rem', md: '4.5rem' }
                        }}>
                            About Me.
                        </Typography>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 6, maxWidth: '800px', lineHeight: 1.8, fontSize: '1.2rem' }}>
                            I am a Self-taught Full-Stack Developer with over 6 years of experience in designing and developing scalable web and mobile applications. My core focus lies in crafting clean architectures, maintaining robust codebases, and delivering intuitive user experiences.
                        </Typography>
                    </motion.div>

                    <motion.div variants={itemVariants} style={{ width: '100%' }}>
                        <Paper elevation={0} sx={{ 
                            p: { xs: 4, md: 6 }, 
                            background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)', 
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                        }}>
                            <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: '#F1F5F9' }}>
                                Core Technologies
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
                                {skills.map((skill) => (
                                    <motion.div key={skill} whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                                        <Chip 
                                            label={skill} 
                                            sx={{ 
                                                background: 'rgba(14, 165, 233, 0.08)',
                                                color: '#E0F2FE',
                                                border: '1px solid rgba(14, 165, 233, 0.2)',
                                                fontSize: '1rem',
                                                padding: '20px 10px',
                                                borderRadius: '12px',
                                                backdropFilter: 'blur(5px)',
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    background: 'rgba(14, 165, 233, 0.2)',
                                                    borderColor: 'rgba(14, 165, 233, 0.4)',
                                                    boxShadow: '0 4px 12px rgba(14, 165, 233, 0.2)'
                                                }
                                            }} 
                                        />
                                    </motion.div>
                                ))}
                            </Box>
                        </Paper>
                    </motion.div>

                </motion.div>
            </Container>
        </Box>
    );
};

export default AboutPage;