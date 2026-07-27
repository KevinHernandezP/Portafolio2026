'use client';
import { Box, Typography } from '@mui/material';

const SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
  'Express.js', 'MongoDB', 'React Native', 'Git', 'REST APIs',
  'TailwindCSS', 'MUI', 'Framer Motion', 'Docker',
];

const TRACK = [...SKILLS, ...SKILLS];

export default function SkillsScroller() {
  return (
    <Box
      sx={{
        py: 3,
        overflow: 'hidden',
        position: 'relative',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Edge fades */}
      {(['left', 'right'] as const).map((side) => (
        <Box
          key={side}
          sx={{
            position: 'absolute',
            [side]: 0, top: 0, bottom: 0,
            width: 100, zIndex: 2,
            background: `linear-gradient(${side === 'left' ? '90deg' : '270deg'}, #0B1120 0%, transparent 100%)`,
            pointerEvents: 'none',
          }}
        />
      ))}

      <Box className="skills-track" sx={{ alignItems: 'center', gap: 0 }}>
        {TRACK.map((skill, i) => (
          <Box
            key={i}
            sx={{ display: 'flex', alignItems: 'center', gap: 0, flexShrink: 0, px: 2 }}
          >
            <Typography
              sx={{
                fontFamily: 'var(--font-geist-mono)',
                fontSize: '0.72rem',
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: 'text.secondary',
                whiteSpace: 'nowrap',
                userSelect: 'none',
                '&:hover': { color: 'primary.main' },
                transition: 'color 0.2s',
              }}
            >
              {skill}
            </Typography>
            <Box
              sx={{
                ml: 2,
                width: 4, height: 4,
                backgroundColor: 'primary.main',
                opacity: 0.3,
                flexShrink: 0,
                transform: 'rotate(45deg)',
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
