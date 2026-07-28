'use client';

import { Box, Typography, Container, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import FolderIcon from '@mui/icons-material/Folder';
import { containerVariants, itemVariants } from '@/app/lib/animations';
import GlowBlob from '@/app/components/ui/GlowBlob';
import SectionHeader from '@/app/components/ui/SectionHeader';

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: 'Full-Stack Developer',
    company: 'Idukay',
    location: 'Ecuador',
    period: 'May 2022 – January 2025',
    description: [
      'Identified, analyzed, and resolved complex errors across the stack, improving performance and user satisfaction.',
      'Developed and integrated new features, collaborating with product managers and designers.',
      'Worked with QA engineers to maintain high quality standards during release cycles.',
      'Contributed to continuous improvement by writing clean, efficient, maintainable code.',
      'Added end-to-end testing using Cypress E2E.',
    ],
  },
  {
    id: 2,
    role: 'Front-End & Mobile Developer',
    company: 'Dr. Envíos',
    location: 'Monterrey, México',
    period: 'August 2020 – April 2022',
    description: [
      'Led design and implementation of mobile and front-end features using React and React Native.',
      'Developed reusable components and dynamic forms to improve UX consistency.',
      'Created secure REST APIs with JWT and OAuth2, integrated with MySQL databases.',
      'Improved website performance and implemented responsive design for mobile.',
      'Implemented an email notification system.',
    ],
  },
];

export default function ExperiencePage() {
  return (
    <Box
      className="pixel-grid scanline"
      sx={{
        minHeight: 'calc(100vh - 64px)',
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <GlowBlob color="secondary" position="center" />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <SectionHeader
            title="Experience."
            subtitle="My professional journey and career milestones."
          />
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ position: 'relative' }}>
          {/* Timeline line */}
          <Box sx={{
            position: 'absolute',
            left: { xs: '28px', md: '50%' },
            top: 0, bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, rgba(14,165,233,0), rgba(14,165,233,0.3) 10%, rgba(14,165,233,0.3) 90%, rgba(14,165,233,0))',
            transform: { xs: 'none', md: 'translateX(-50%)' },
          }} />

          {EXPERIENCES.map((exp, index) => (
            <motion.div key={exp.id} variants={itemVariants} style={{ position: 'relative', zIndex: 1, marginBottom: '4rem' }}>
              <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' },
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {/* Card */}
                <Box sx={{
                  width: { xs: '100%', md: '45%' },
                  pl: { xs: '60px', md: index % 2 !== 0 ? '50px' : 0 },
                  pr: { xs: 0, md: index % 2 === 0 ? '50px' : 0 },
                }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: { xs: 3, md: 4 },
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '20px',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        borderColor: 'rgba(14,165,233,0.3)',
                        boxShadow: '0 10px 30px -10px rgba(14,165,233,0.2)',
                      },
                    }}
                  >
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#F1F5F9', mb: 1 }}>
                      {exp.role}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ color: '#38BDF8', fontWeight: 600, mb: 1 }}>
                      {exp.company}{' '}
                      <Box component="span" sx={{ color: '#94A3B8', fontWeight: 400 }}>
                        • {exp.location}
                      </Box>
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94A3B8', mb: 3, fontStyle: 'italic' }}>
                      {exp.period}
                    </Typography>
                    <Box component="ul" sx={{ m: 0, pl: 2 }}>
                      {exp.description.map((item, i) => (
                        <Typography component="li" variant="body2" key={i} sx={{ mb: 1.5, lineHeight: 1.6, color: 'text.secondary' }}>
                          {item}
                        </Typography>
                      ))}
                    </Box>
                  </Paper>
                </Box>

                {/* Desktop dot */}
                <Box sx={{ display: { xs: 'none', md: 'flex' }, width: '10%', justifyContent: 'center', alignItems: 'center' }}>
                  <Box sx={{
                    width: '48px', height: '48px', borderRadius: '50%',
                    background: 'rgba(15,23,42,1)', border: '2px solid #38BDF8',
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    boxShadow: '0 0 20px rgba(56,189,248,0.4)', zIndex: 2,
                  }}>
                    <FolderIcon sx={{ color: '#38BDF8', fontSize: '1.4rem' }} />
                  </Box>
                </Box>

                <Box sx={{ width: { xs: '0%', md: '45%' } }} />
              </Box>

              {/* Mobile dot */}
              <Box sx={{
                display: { xs: 'flex', md: 'none' },
                position: 'absolute', top: '24px', left: '16px',
                width: '24px', height: '24px', borderRadius: '50%',
                background: 'rgba(15,23,42,1)', border: '2px solid #38BDF8',
                justifyContent: 'center', alignItems: 'center',
                boxShadow: '0 0 10px rgba(56,189,248,0.4)', zIndex: 2,
              }}>
                <Box sx={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38BDF8' }} />
              </Box>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Box>
  );
}
