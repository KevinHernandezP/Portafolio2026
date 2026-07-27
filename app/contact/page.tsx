'use client';

import { Box, Typography, Container, Paper, TextField, Button, IconButton } from "@mui/material";
import { motion } from "framer-motion";
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import SendIcon from '@mui/icons-material/Send';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const textFieldSx = {
    '& .MuiOutlinedInput-root': {
        color: '#E0F2FE',
        '& fieldset': {
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            transition: 'all 0.3s ease',
        },
        '&:hover fieldset': { borderColor: 'rgba(14, 165, 233, 0.4)' },
        '&.Mui-focused fieldset': { borderColor: '#38BDF8' },
        background: 'rgba(255, 255, 255, 0.02)',
    },
    '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.5)' },
    '& .MuiInputLabel-root.Mui-focused': { color: '#38BDF8' },
};

const ContactPage = () => {
    return (
        <Box className="pixel-grid scanline" sx={{
            minHeight: 'calc(100vh - 64px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            py: { xs: 8, md: 12 }
        }}>
            {/* Ambient Backgrounds */}
            <Box
                component={motion.div}
                animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                sx={{
                    position: 'absolute', top: '0%', left: '10%', width: '40vw', height: '40vw',
                    background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 60%)',
                    zIndex: 0, borderRadius: '50%', filter: 'blur(40px)'
                }}
            />
            <Box
                component={motion.div}
                animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 2 }}
                sx={{
                    position: 'absolute', bottom: '-10%', right: '0%', width: '50vw', height: '50vw',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 60%)',
                    zIndex: 0, borderRadius: '50%', filter: 'blur(60px)'
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Header */}
                    <Box sx={{ textAlign: 'center', mb: 8 }}>
                        <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
                            <Typography variant="h2" sx={{
                                fontWeight: 800, mb: 2,
                                background: 'linear-gradient(to right, #60A5FA, #A78BFA)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontSize: { xs: '3rem', md: '4.5rem' }
                            }}>
                                Get In Touch.
                            </Typography>
                        </motion.div>
                        <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
                            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, maxWidth: '600px', mx: 'auto', lineHeight: 1.8, fontSize: '1.2rem' }}>
                                Have a project in mind, or just want to say hi? Feel free to send me a message and I&apos;ll get back to you as soon as possible.
                            </Typography>
                        </motion.div>
                    </Box>

                    {/* Two-column layout */}
                    <Box sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: 6,
                        alignItems: 'flex-start',
                    }}>
                        {/* Contact Information — left */}
                        <Box sx={{ flex: '0 0 auto', width: { xs: '100%', md: '38%' } }}>
                            <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
                                <Paper elevation={0} sx={{
                                    p: { xs: 4, md: 5 },
                                    background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '24px',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                                }}>
                                    <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: '#F1F5F9' }}>
                                        Contact Information
                                    </Typography>

                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Box sx={{ p: 1.5, borderRadius: '12px', background: 'rgba(14, 165, 233, 0.1)', color: '#38BDF8' }}>
                                                <EmailIcon />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" color="text.secondary">Email</Typography>
                                                <Typography variant="body1" sx={{ color: '#E0F2FE', fontWeight: 500 }}>kevinmusicmc@gmail.com</Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Box sx={{ p: 1.5, borderRadius: '12px', background: 'rgba(139, 92, 246, 0.1)', color: '#A78BFA' }}>
                                                <PhoneIcon />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" color="text.secondary">Phone</Typography>
                                                <Typography variant="body1" sx={{ color: '#E0F2FE', fontWeight: 500 }}>5619566060</Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Box sx={{ p: 1.5, borderRadius: '12px', background: 'rgba(14, 165, 233, 0.1)', color: '#38BDF8' }}>
                                                <LocationOnIcon />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" color="text.secondary">Location</Typography>
                                                <Typography variant="body1" sx={{ color: '#E0F2FE', fontWeight: 500 }}>Mexico city, Mx</Typography>
                                            </Box>
                                        </Box>
                                    </Box>

                                    <Box sx={{ mt: 6 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Follow Me</Typography>
                                        <Box sx={{ display: 'flex', gap: 2 }}>
                                            <IconButton
                                                component={motion.a}
                                                whileHover={{ y: -4, scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                target="_blank"
                                                href="https://github.com/KevinHernandezP"
                                                sx={{ background: 'rgba(255,255,255,0.05)', color: '#E0F2FE', '&:hover': { background: 'rgba(14, 165, 233, 0.2)' } }}
                                            >
                                                <GitHubIcon />
                                            </IconButton>
                                            <IconButton
                                                component={motion.a}
                                                whileHover={{ y: -4, scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                target="_blank"
                                                href="https://www.linkedin.com/in/kevinhernandezp/"
                                                sx={{ background: 'rgba(255,255,255,0.05)', color: '#E0F2FE', '&:hover': { background: 'rgba(14, 165, 233, 0.2)' } }}
                                            >
                                                <LinkedInIcon />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                </Paper>
                            </motion.div>
                        </Box>

                        {/* Contact Form — right */}
                        <Box sx={{ flex: 1 }}>
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8 },
                                    },
                                }}
                            >
                                <Box sx={{ position: "relative" }}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: { xs: 4, md: 5 },
                                            background:
                                                "linear-gradient(145deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                                            backdropFilter: "blur(10px)",
                                            border: "1px solid rgba(255,255,255,0.05)",
                                            borderRadius: "24px",
                                        }}
                                    >
                                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                                            {/* Todo tu formulario aquí */}

                                            <TextField
                                                label="Your Name"
                                                variant="outlined"
                                                sx={{ ...textFieldSx, flex: "1 1 200px" }}
                                            />

                                            <TextField
                                                label="Your Email"
                                                variant="outlined"
                                                sx={{ ...textFieldSx, flex: "1 1 200px" }}
                                            />

                                            <TextField
                                                fullWidth
                                                label="Subject"
                                                variant="outlined"
                                                sx={textFieldSx}
                                            />

                                            <TextField
                                                fullWidth
                                                label="Message"
                                                multiline
                                                rows={5}
                                                sx={textFieldSx}
                                            />

                                            <Button
                                                fullWidth
                                                variant="contained"
                                                size="large"
                                                endIcon={<SendIcon />}
                                                component={motion.button}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                Send Message
                                            </Button>
                                        </Box>
                                    </Paper>

                                    {/* Overlay */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            borderRadius: "24px",
                                            backdropFilter: "blur(8px)",
                                            background: "rgba(11, 17, 32, 0.45)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            zIndex: 10,
                                            textAlign: "center",
                                            p: 4,
                                        }}
                                    >
                                        <Box>
                                            <Typography
                                                variant="h4"
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "white",
                                                    mb: 2,
                                                }}
                                            >
                                                🚧 Coming Soon
                                            </Typography>

                                            <Typography
                                                variant="body1"
                                                sx={{
                                                    color: "text.secondary",
                                                    maxWidth: 380,
                                                    mb: 3,
                                                }}
                                            >
                                                The contact form is currently under development.
                                                <br />
                                                In the meantime, feel free to reach me directly via email.
                                            </Typography>

                                            <Button
                                                component="a"
                                                target="_blank"
                                                href="kevinmusicmc@gmail.com"
                                                variant="contained"
                                                color="primary"
                                            >
                                                Email Me
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>
                            </motion.div>
                        </Box>

                    </Box>
                </motion.div>
            </Container>
        </Box>
    );
};

export default ContactPage;
