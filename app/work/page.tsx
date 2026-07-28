'use client';

import { useState } from 'react';
import { Box, Container, Typography, Chip, Tab, Tabs } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import GlowBlob from '@/app/components/ui/GlowBlob';
import ProjectCard from './components/ProjectCard';
import projects from './data/projects';

const CATEGORIES = ['All', 'Web', 'Mobile', 'Full Stack'];

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = projects.filter((p) =>
    selectedCategory === 'All' ? true : p.category.includes(selectedCategory)
  );

  return (
    <Box
      className="pixel-grid scanline"
      sx={{ minHeight: 'calc(100vh - 64px)', position: 'relative', overflow: 'hidden', py: { xs: 8, md: 10 } }}
    >
      <GlowBlob color="primary" position="top-right" />
      <GlowBlob color="secondary" position="bottom-left" />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          sx={{ textAlign: 'center', mb: 6 }}
        >
          <Chip
            icon={<WorkOutlinedIcon sx={{ fontSize: '14px !important', color: '#0EA5E9 !important' }} />}
            label="PORTFOLIO & PROJECTS"
            sx={{
              mb: 2, px: 1.5, fontSize: '0.7rem', fontWeight: 700, letterSpacing: 1.5,
              backgroundColor: 'rgba(14,165,233,0.1)', color: '#38BDF8',
              border: '1px solid rgba(14,165,233,0.3)', borderRadius: '20px',
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800, mb: 1.5,
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              background: 'linear-gradient(135deg, #FFFFFF 30%, #94A3B8 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}
          >
            Featured Projects
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto', lineHeight: 1.7, mb: 4, fontSize: '0.875rem' }}
          >
            Web and mobile applications I've built. Hover a card to see highlights.
          </Typography>

          {/* Filter tabs */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Tabs
              value={selectedCategory}
              onChange={(_, v) => setSelectedCategory(v)}
              textColor="primary"
              indicatorColor="primary"
              sx={{
                backgroundColor: 'rgba(30,41,59,0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '12px',
                p: 0.5,
                border: '1px solid rgba(255,255,255,0.07)',
                '& .MuiTabs-indicator': {
                  height: '100%', borderRadius: '8px',
                  backgroundColor: 'rgba(14,165,233,0.18)',
                  border: '1px solid rgba(14,165,233,0.45)',
                  zIndex: 0,
                },
                '& .MuiTab-root': {
                  minHeight: 38, borderRadius: '8px',
                  textTransform: 'none', fontWeight: 600,
                  fontSize: '0.82rem', color: '#64748B',
                  px: { xs: 1.5, md: 2.5 }, zIndex: 1,
                  '&.Mui-selected': { color: '#F8FAFC' },
                },
              }}
            >
              {CATEGORIES.map((cat) => <Tab key={cat} label={cat} value={cat} />)}
            </Tabs>
          </Box>
        </Box>

        {/* Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 2.5,
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </Box>
      </Container>
    </Box>
  );
}
