'use client';
import { Box, Typography, Button, Container, Grid, IconButton } from "@mui/material";
import { motion } from "framer-motion";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import CodeIcon from '@mui/icons-material/Code';
import Link from "next/link";
import { Stack } from "@mui/material";
import Chip from '@mui/material/Chip';

export default function Home() {
  return (
    <Box
      sx={{
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 'calc(100vh - 64px)',
      }}
    >
      {/* Background animated elements */}
      <Box
        component={motion.div}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        sx={{
          position: 'absolute',
          top: '-10%',
          left: '-5%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(11,17,32,0) 70%)',
          zIndex: 0,
        }}
      />
      <Box
        component={motion.div}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        sx={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(11,17,32,0) 70%)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: 4
          }}
        >
          <Box sx={{ width: { xs: '100%', md: '58%' } }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="h6" color="primary" sx={{ fontWeight: 600, mb: 2, letterSpacing: 2 }}>
                HELLO WORLD, MY NAME IS
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '3rem', md: '5rem' },
                  lineHeight: 1.1,
                  mb: 2,
                  background: 'linear-gradient(45deg, #F8FAFC 30%, #94A3B8 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Kevin Hernandez.
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2rem', md: '3.5rem' },
                  lineHeight: 1.1,
                  mb: 4,
                  color: 'text.secondary',
                }}
              >
                I build things for the web.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
                <Chip label="Full stack Developer" color="primary" />
                <Chip label="Video Editor" variant="outlined" color="secondary" />
              </Box>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  fontSize: '1.1rem',
                  maxWidth: '540px',
                  mb: 5,
                  lineHeight: 1.6,
                }}
              >
                I am a web developer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I am focused on building accessible, human-centered products.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    component={Link}
                    href="/work"
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                  >
                    Check out my work
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >

                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    href="/contact"
                    component={Link}
                    sx={{
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      '&:hover': {
                        backgroundColor: 'rgba(14, 165, 233, 0.08)',
                        borderColor: 'primary.light',
                      }
                    }}
                  >
                    Contact Me
                  </Button>
                </motion.div>
              </Box>
            </motion.div>
          </Box>

          <Box sx={{ width: { xs: '100%', md: '42%' }, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '300px',
                  height: '300px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    border: '2px dashed rgba(14, 165, 233, 0.4)',
                  }}
                />
                <Box
                  sx={{
                    width: '80%',
                    height: '80%',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, rgba(14,165,233,0.1) 0%, rgba(139,92,246,0.1) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <CodeIcon sx={{ fontSize: 100, color: 'primary.main', opacity: 0.8 }} />
                </Box>
              </Box>
            </motion.div>
          </Box>
        </Box>

        {/* Social Links */}
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          sx={{
            position: { xs: 'relative', md: 'fixed' },
            bottom: { xs: 0, md: '40px' },
            left: { xs: 0, md: '40px' },
            display: 'flex',
            flexDirection: { xs: 'row', md: 'column' },
            justifyContent: { xs: 'center', md: 'flex-start' },
            mt: { xs: 8, md: 0 },
            gap: 2,
            '&::after': {
              content: '""',
              display: { xs: 'none', md: 'block' },
              width: '1px',
              height: '90px',
              backgroundColor: 'text.secondary',
              margin: '0 auto',
            }
          }}
        >
          <IconButton color="primary" component={motion.a} whileHover={{ y: -5 }} href="https://github.com/KevinHernandezP" aria-label="GitHub" target="_blank">
            <GitHubIcon />
          </IconButton>
          <IconButton color="primary" component={motion.a} whileHover={{ y: -5 }} href="https://www.linkedin.com/in/kevinhernandezp/" aria-label="LinkedIn" target="_blank">
            <LinkedInIcon />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}
