'use client';
import { Box, Typography, Button, Container, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';

const TAGS = ['Full Stack Developer', 'React / Next.js', 'Video Editor'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function HeroSection() {
  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        px: { xs: 2, md: 0 },
      }}
    >
      {/* Glow blobs */}
      <Box sx={{
        position: 'absolute', top: '-10%', left: '-5%',
        width: '50vw', height: '50vw', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', bottom: '-15%', right: '-8%',
        width: '55vw', height: '55vw', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 6, md: 4 },
          }}
        >
          {/* Left: Text */}
          <Box
            sx={{
              flex: 1,
              textAlign: { xs: 'center', md: 'left' },
              maxWidth: { md: '60%' },
            }}
          >
            <Box component={motion.div} {...fadeUp(0)}>
              <Typography
                variant="overline"
                sx={{
                  color: 'primary.main',
                  letterSpacing: 4,
                  fontSize: '0.7rem',
                  fontFamily: 'var(--font-geist-mono)',
                  mb: 2,
                  display: 'block',
                }}
              >
                {'> HELLO WORLD'}
                <Box component="span" className="cursor" />
              </Typography>
            </Box>

            <Box component={motion.div} {...fadeUp(0.1)}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '3rem', sm: '4.5rem', md: '6rem' },
                  lineHeight: 1,
                  mb: 1,
                  fontFamily: 'var(--font-geist-mono)',
                  background: 'linear-gradient(135deg, #F8FAFC 30%, #94A3B8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Kevin
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '3rem', sm: '4.5rem', md: '6rem' },
                  lineHeight: 1.05,
                  mb: 4,
                  fontFamily: 'var(--font-geist-mono)',
                  color: 'primary.main',
                }}
              >
                Hernandez
              </Typography>
            </Box>

            <Box component={motion.div} {...fadeUp(0.2)}>
              <Typography
                variant="h4"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 400,
                  fontSize: { xs: '1rem', md: '1.3rem' },
                  mb: 3,
                  fontFamily: 'var(--font-geist-mono)',
                }}
              >
                {'// '}
                <Box component="span" sx={{ color: 'secondary.main' }}>
                  I build things for the web
                </Box>
              </Typography>
            </Box>

            <Box component={motion.div} {...fadeUp(0.3)}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  flexWrap: 'wrap',
                  mb: 4,
                  justifyContent: { xs: 'center', md: 'flex-start' },
                }}
              >
                {TAGS.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(14,165,233,0.08)',
                      color: 'primary.main',
                      border: '1px solid rgba(14,165,233,0.25)',
                      fontFamily: 'var(--font-geist-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: 0.5,
                      borderRadius: '4px',
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Box component={motion.div} {...fadeUp(0.4)}>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  maxWidth: 500,
                  mx: { xs: 'auto', md: 0 },
                  mb: 5,
                  lineHeight: 1.9,
                  fontFamily: 'var(--font-geist-mono)',
                }}
              >
                Full stack developer focused on building fast, accessible, and impactful digital experiences.
              </Typography>
            </Box>

            <Box component={motion.div} {...fadeUp(0.5)}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  flexWrap: 'wrap',
                  justifyContent: { xs: 'center', md: 'flex-start' },
                }}
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    component={Link}
                    href="/work"
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                  >
                    View My Work
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    component={Link}
                    href="/contact"
                    variant="outlined"
                    color="primary"
                    size="large"
                  >
                    Contact Me
                  </Button>
                </motion.div>
              </Box>
            </Box>
          </Box>

          {/* Right: Visual card — desktop only */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', alignItems: 'center' }}
          >
            <TerminalCard />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

function TerminalCard() {
  const lines = [
    { label: 'name', value: '"Kevin Hernandez"' },
    { label: 'role', value: '"Full Stack Dev"' },
    { label: 'stack', value: '["React", "Node", "Next"]' },
    { label: 'status', value: '"Open to work"' },
  ];

  return (
    <Box
      sx={{
        width: 340,
        backgroundColor: '#0d1424',
        border: '1px solid rgba(14,165,233,0.2)',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 0 40px rgba(14,165,233,0.07), 0 20px 60px rgba(0,0,0,0.4)',
      }}
    >
      {/* Terminal titlebar */}
      <Box
        sx={{
          px: 2, py: 1.2,
          backgroundColor: 'rgba(14,165,233,0.06)',
          borderBottom: '1px solid rgba(14,165,233,0.12)',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        {['#FF5F57', '#FFBD2E', '#28CA41'].map((c) => (
          <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c, opacity: 0.8 }} />
        ))}
        <Typography
          sx={{
            ml: 1.5,
            fontFamily: 'var(--font-geist-mono)',
            fontSize: '0.7rem',
            color: 'text.secondary',
          }}
        >
          kevin.config.ts
        </Typography>
      </Box>

      {/* Terminal body */}
      <Box sx={{ p: 2.5 }}>
        <Typography
          component="pre"
          sx={{
            fontFamily: 'var(--font-geist-mono)',
            fontSize: '0.78rem',
            lineHeight: 2,
            color: 'text.secondary',
            margin: 0,
          }}
        >
          <Box component="span" sx={{ color: 'secondary.main' }}>const </Box>
          <Box component="span" sx={{ color: 'text.primary' }}>dev </Box>
          <Box component="span" sx={{ color: 'text.secondary' }}>= {'{'}</Box>
          {'\n'}
          {lines.map(({ label, value }) => (
            <Box component="span" key={label} sx={{ display: 'block', pl: 2 }}>
              <Box component="span" sx={{ color: 'primary.main' }}>{label}</Box>
              <Box component="span" sx={{ color: 'text.secondary' }}>: </Box>
              <Box component="span" sx={{ color: '#A3E635' }}>{value}</Box>
              <Box component="span" sx={{ color: 'text.secondary' }}>,</Box>
            </Box>
          ))}
          <Box component="span" sx={{ color: 'text.secondary' }}>{'}'};</Box>
        </Typography>
      </Box>
    </Box>
  );
}
