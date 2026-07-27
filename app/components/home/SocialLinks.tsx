'use client';
import { Box, IconButton, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const links = [
  { label: 'GitHub', icon: <GitHubIcon fontSize="small" />, href: 'https://github.com/KevinHernandezP' },
  { label: 'LinkedIn', icon: <LinkedInIcon fontSize="small" />, href: 'https://www.linkedin.com/in/kevinhernandezp/' },
];

export default function SocialLinks() {
  return (
    <>
      {/* Desktop: fixed left sidebar */}
      <Box
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1.5,
          position: 'fixed',
          bottom: 40,
          left: 28,
          zIndex: 100,
          '&::after': {
            content: '""',
            display: 'block',
            width: '1px',
            height: 80,
            background: 'linear-gradient(180deg, rgba(148,163,184,0.4) 0%, transparent 100%)',
            mt: 1,
          },
        }}
      >
        {links.map(({ label, icon, href }) => (
          <Tooltip key={label} title={label} placement="right">
            <IconButton
              component={motion.a}
              whileHover={{ y: -3 }}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              sx={{
                color: 'text.secondary',
                '&:hover': { color: 'primary.main', bgcolor: 'rgba(14,165,233,0.06)' },
              }}
            >
              {icon}
            </IconButton>
          </Tooltip>
        ))}
      </Box>

      {/* Mobile: inline centered row (rendered inside page flow) */}
      <Box
        sx={{
          display: { xs: 'flex', md: 'none' },
          justifyContent: 'center',
          gap: 1,
          pb: 6,
        }}
      >
        {links.map(({ label, icon, href }) => (
          <IconButton
            key={label}
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            {icon}
          </IconButton>
        ))}
      </Box>
    </>
  );
}
