'use client';

import { Box, Typography, Container, Chip, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '@/app/lib/animations';
import GlowBlob from '@/app/components/ui/GlowBlob';
import SectionHeader from '@/app/components/ui/SectionHeader';

const SKILLS = [
  'TypeScript', 'Next.js', 'Python', 'Node.js', 'MongoDB', 'PostgreSQL',
  'React', 'React Native', 'API Design', 'System Scalability', 'AI Integration',
];

export default function AboutPage() {
  return (
    <Box
      className="pixel-grid scanline"
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 8, md: 12 },
      }}
    >
      <GlowBlob color="primary" position="top-right" />
      <GlowBlob color="secondary" position="bottom-left" />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
        >
          <SectionHeader
            title="About Me."
            subtitle="Self-taught Full-Stack Developer with 6+ years of experience building scalable web and mobile applications. Focused on clean architectures, robust codebases, and intuitive user experiences."
          />

          <motion.div variants={itemVariants} style={{ width: '100%' }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, md: 6 },
                background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              }}
            >
              <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: '#F1F5F9' }}>
                Core Technologies
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
                {SKILLS.map((skill) => (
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
                        '&:hover': {
                          background: 'rgba(14, 165, 233, 0.2)',
                          borderColor: 'rgba(14, 165, 233, 0.4)',
                          boxShadow: '0 4px 12px rgba(14, 165, 233, 0.2)',
                        },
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
}
