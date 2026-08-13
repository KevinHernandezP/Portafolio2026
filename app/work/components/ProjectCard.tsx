'use client';

import { Box, Typography, Chip } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import LaunchIcon from '@mui/icons-material/Launch';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import { useState } from 'react';
import type { Project } from '../data/projects';
import ProjectImageSlider from '@/app/components/ui/ProjectImageSlider';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      component={motion.div}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      sx={{
        position: 'relative',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.07)',
        backgroundColor: '#111827',
        cursor: 'pointer',
        transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
        '&:hover': {
          borderColor: 'rgba(14,165,233,0.4)',
          boxShadow: '0 8px 32px -8px rgba(14,165,233,0.2)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      {/* Image Container with Slider */}
      <Box sx={{ position: 'relative', width: '100%', height: 160, overflow: 'hidden', backgroundColor: '#0F172A' }}>
        <ProjectImageSlider
          images={project.image}
          title={project.title}
          height={160}
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Bottom fade */}
        <Box sx={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(17,24,39,0.95) 0%, transparent 60%)',
          pointerEvents: 'none',
          zIndex: 2,
        }} />
        {/* Role badge */}
        <Box sx={{ position: 'absolute', top: 10, right: 10, zIndex: 3 }}>
          <Chip
            label={project.role}
            size="small"
            sx={{
              backgroundColor: 'rgba(15,23,42,0.85)',
              backdropFilter: 'blur(8px)',
              color: '#38BDF8',
              fontWeight: 600,
              fontSize: '0.65rem',
              border: '1px solid rgba(14,165,233,0.3)',
              height: 22,
            }}
          />
        </Box>
        {/* Live link */}
        {project.liveUrl && (
          <Box
            component="a"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            sx={{
              position: 'absolute', top: 10, left: 10, zIndex: 3,
              display: 'flex', alignItems: 'center', gap: 0.5,
              color: '#F8FAFC', opacity: 0.7,
              transition: 'opacity 0.2s',
              '&:hover': { opacity: 1 },
            }}
          >
            <LaunchIcon sx={{ fontSize: 14 }} />
          </Box>
        )}
      </Box>

      {/* Base content */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#F8FAFC', mb: 0.75, lineHeight: 1.3 }}
        >
          {project.title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: '#64748B',
            fontSize: '0.75rem',
            lineHeight: 1.6,
            mb: 1.5,
          }}
        >
          {project.description}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {project.tags.slice(0, 4).map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                backgroundColor: 'rgba(51,65,85,0.5)',
                color: '#94A3B8',
                fontSize: '0.6rem',
                height: 18,
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            />
          ))}
          {project.tags.length > 4 && (
            <Chip
              label={`+${project.tags.length - 4}`}
              size="small"
              sx={{ backgroundColor: 'transparent', color: '#475569', fontSize: '0.6rem', height: 18, borderRadius: '4px' }}
            />
          )}
        </Box>
      </Box>

      {/* Hover overlay — highlights (scoped to content section so top image stays visible) */}
      <AnimatePresence>
        {hovered && (
          <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            sx={{
              position: 'absolute',
              top: 160,
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: 'rgba(8,12,20,0.96)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              p: 2,
              zIndex: 10,
            }}
          >
            <Typography
              sx={{
                fontFamily: 'var(--font-geist-mono)',
                color: 'primary.main',
                fontSize: '0.65rem',
                letterSpacing: 2,
                textTransform: 'uppercase',
                mb: 1,
              }}
            >
              // Key Highlights
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
              {project.highlights.map((item, i) => (
                <Box
                  key={i}
                  component={motion.div}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}
                >
                  <CheckCircleOutlinedIcon sx={{ color: '#0EA5E9', fontSize: 13, mt: '3px', flexShrink: 0 }} />
                  <Typography
                    variant="body2"
                    sx={{ color: '#CBD5E1', fontSize: '0.7rem', lineHeight: 1.4 }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
            {project.liveUrl && (
              <Box
                component="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                sx={{
                  mt: 1.5,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  color: '#38BDF8',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-geist-mono)',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                <LaunchIcon sx={{ fontSize: 12 }} />
                Visit live site
              </Box>
            )}
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}
