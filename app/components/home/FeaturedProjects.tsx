'use client';
import { Box, Typography, Container, Button, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import projects from '@/app/work/data/projects';
import ProjectImageSlider from '@/app/components/ui/ProjectImageSlider';

const featured = projects.filter((p) => p.featured).slice(0, 2);

export default function FeaturedProjects() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Section header */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          sx={{ mb: 8 }}
        >
          <Typography
            sx={{
              fontFamily: 'var(--font-geist-mono)',
              color: 'primary.main',
              fontSize: '0.7rem',
              letterSpacing: 4,
              textTransform: 'uppercase',
              mb: 1,
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            {'// Featured_Projects'}
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              justifyContent: { xs: 'center', md: 'flex-start' },
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontFamily: 'var(--font-geist-mono)',
                fontWeight: 800,
                color: 'text.primary',
                fontSize: { xs: '1.6rem', md: '2rem' },
              }}
            >
              Selected Work
            </Typography>
            <Box
              sx={{
                display: { xs: 'none', md: 'block' },
                flex: 1,
                height: '1px',
                background: 'linear-gradient(90deg, rgba(14,165,233,0.35) 0%, transparent 100%)',
              }}
            />
          </Box>
        </Box>

        {/* Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 6 } }}>
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: {
                    xs: 'column',
                    md: i % 2 === 0 ? 'row' : 'row-reverse',
                  },
                  gap: { xs: 3, md: 5 },
                  p: { xs: 3, md: 5 },
                  backgroundColor: '#111827',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    borderColor: 'rgba(14,165,233,0.3)',
                    boxShadow: '0 0 40px rgba(14,165,233,0.05)',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%', height: '3px',
                    background: 'linear-gradient(90deg, #0EA5E9, #8B5CF6)',
                  },
                }}
              >
                {/* Image */}
                <Box
                  sx={{
                    width: { xs: '100%', md: '44%' },
                    flexShrink: 0,
                    position: 'relative',
                    height: { xs: 200, md: 260 },
                    borderRadius: '4px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <ProjectImageSlider
                    images={project.image}
                    title={project.title}
                    height={{ xs: 200, md: 260 }}
                    sizes="(max-width: 900px) 100vw, 44vw"
                  />
                </Box>

                {/* Content */}
                <Box
                  sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    textAlign: { xs: 'center', md: 'left' },
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: 'var(--font-geist-mono)',
                        color: 'secondary.main',
                        fontSize: '0.65rem',
                        letterSpacing: 3,
                        textTransform: 'uppercase',
                        mb: 1,
                      }}
                    >
                      {project.role}
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontFamily: 'var(--font-geist-mono)',
                        fontWeight: 800,
                        mb: 2,
                        color: 'text.primary',
                        fontSize: { xs: '1.2rem', md: '1.5rem' },
                      }}
                    >
                      {project.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.9,
                        mb: 3,
                        fontFamily: 'var(--font-geist-mono)',
                        fontSize: '0.82rem',
                      }}
                    >
                      {project.description}
                    </Typography>
                  </Box>

                  <Box>
                    <Box
                      sx={{
                        display: 'flex',
                        gap: 1,
                        flexWrap: 'wrap',
                        mb: 3,
                        justifyContent: { xs: 'center', md: 'flex-start' },
                      }}
                    >
                      {project.tags.slice(0, 5).map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(14,165,233,0.06)',
                            color: 'text.secondary',
                            border: '1px solid rgba(14,165,233,0.15)',
                            fontFamily: 'var(--font-geist-mono)',
                            fontSize: '0.65rem',
                            borderRadius: '4px',
                          }}
                        />
                      ))}
                    </Box>
                    {project.liveUrl && (
                      <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                        <Button
                          component="a"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="outlined"
                          color="primary"
                          size="small"
                          endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
                          sx={{ fontFamily: 'var(--font-geist-mono)', fontSize: '0.72rem' }}
                        >
                          Live Site
                        </Button>
                      </Box>
                    )}
                  </Box>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* All projects CTA */}
        <Box sx={{ mt: 6, textAlign: { xs: 'center', md: 'right' } }}>
          <motion.div whileHover={{ x: 4 }} style={{ display: 'inline-block' }}>
            <Button
              component={Link}
              href="/work"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              sx={{ fontFamily: 'var(--font-geist-mono)', fontSize: '0.8rem', letterSpacing: 1 }}
            >
              All Projects
            </Button>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
