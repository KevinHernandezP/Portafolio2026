'use client';

import { Box, Typography, Container, Paper, TextField, Button, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import SendIcon from '@mui/icons-material/Send';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { containerVariants, itemVariants } from '@/app/lib/animations';
import GlowBlob from '@/app/components/ui/GlowBlob';
import SectionHeader from '@/app/components/ui/SectionHeader';

const INPUT_SX = {
  '& .MuiOutlinedInput-root': {
    color: '#E0F2FE',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', transition: 'all 0.3s ease' },
    '&:hover fieldset': { borderColor: 'rgba(14,165,233,0.4)' },
    '&.Mui-focused fieldset': { borderColor: '#38BDF8' },
    background: 'rgba(255,255,255,0.02)',
  },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#38BDF8' },
};

const CONTACT_ITEMS = [
  { icon: <EmailIcon />, label: 'Email', value: 'kevinmusicmc@gmail.com', color: 'rgba(14,165,233,0.1)', iconColor: '#38BDF8' },
  { icon: <PhoneIcon />, label: 'Phone', value: '5619566060', color: 'rgba(139,92,246,0.1)', iconColor: '#A78BFA' },
  { icon: <LocationOnIcon />, label: 'Location', value: 'Mexico City, MX', color: 'rgba(14,165,233,0.1)', iconColor: '#38BDF8' },
];

const SOCIAL_LINKS = [
  { icon: <GitHubIcon />, href: 'https://github.com/KevinHernandezP', label: 'GitHub' },
  { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/in/kevinhernandezp/', label: 'LinkedIn' },
];

const CARD_SX = {
  p: { xs: 4, md: 5 },
  background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '24px',
  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
};

export default function ContactPage() {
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
      <GlowBlob color="primary" position="top-left" />
      <GlowBlob color="secondary" position="bottom-right" />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <SectionHeader
            title="Get In Touch."
            subtitle="Have a project in mind, or just want to say hi? Feel free to reach out and I'll get back to you as soon as possible."
          />

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6, alignItems: 'flex-start' }}>
            {/* Contact info */}
            <Box component={motion.div} variants={itemVariants} sx={{ flex: '0 0 auto', width: { xs: '100%', md: '38%' } }}>
              <Paper elevation={0} sx={CARD_SX}>
                <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: '#F1F5F9' }}>
                  Contact Information
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {CONTACT_ITEMS.map(({ icon, label, value, color, iconColor }) => (
                    <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ p: 1.5, borderRadius: '12px', background: color, color: iconColor }}>
                        {icon}
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">{label}</Typography>
                        <Typography variant="body1" sx={{ color: '#E0F2FE', fontWeight: 500 }}>{value}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ mt: 6 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Follow Me</Typography>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    {SOCIAL_LINKS.map(({ icon, href, label }) => (
                      <IconButton
                        key={label}
                        component={motion.a}
                        whileHover={{ y: -4, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        sx={{ background: 'rgba(255,255,255,0.05)', color: '#E0F2FE', '&:hover': { background: 'rgba(14,165,233,0.2)' } }}
                      >
                        {icon}
                      </IconButton>
                    ))}
                  </Box>
                </Box>
              </Paper>
            </Box>

            {/* Form (Coming Soon) */}
            <Box component={motion.div} variants={itemVariants} sx={{ flex: 1 }}>
              <Box sx={{ position: 'relative' }}>
                <Paper elevation={0} sx={{ ...CARD_SX, boxShadow: 'none' }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                    <TextField label="Your Name" variant="outlined" sx={{ ...INPUT_SX, flex: '1 1 200px' }} />
                    <TextField label="Your Email" variant="outlined" sx={{ ...INPUT_SX, flex: '1 1 200px' }} />
                    <TextField fullWidth label="Subject" variant="outlined" sx={INPUT_SX} />
                    <TextField fullWidth label="Message" multiline rows={5} sx={INPUT_SX} />
                    <Button fullWidth variant="contained" size="large" endIcon={<SendIcon />}>
                      Send Message
                    </Button>
                  </Box>
                </Paper>

                {/* Coming soon overlay */}
                <Box sx={{
                  position: 'absolute', inset: 0, borderRadius: '24px',
                  backdropFilter: 'blur(8px)', background: 'rgba(11,17,32,0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 10, textAlign: 'center', p: 4,
                }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', mb: 2 }}>
                      🚧 Coming Soon
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 380, mb: 3 }}>
                      The contact form is under development. Reach me directly via email in the meantime.
                    </Typography>
                    <Button
                      component="a"
                      href="mailto:kevinmusicmc@gmail.com"
                      variant="contained"
                      color="primary"
                    >
                      Email Me
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
