'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
    Box,
    Container,
    Typography,
    Card,
    Chip,
    Button,
    Stack,
    Tab,
    Tabs,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import LaunchIcon from '@mui/icons-material/Launch';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import projects from './data/projects';

const categories = ['All', 'Web', 'Mobile', 'Full Stack'];

export default function WorkPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProjects = projects.filter((project) =>
        selectedCategory === 'All' ? true : project.category.includes(selectedCategory)
    );

    return (
        <Box
            className="pixel-grid scanline"
            sx={{
                minHeight: 'calc(100vh - 64px)',
                position: 'relative',
                overflow: 'hidden',
                py: { xs: 8, md: 12 },
                px: { xs: 2, sm: 4 },
            }}
        >
            {/* Background Radial Glowing Elements */}
            <Box
                component={motion.div}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.25, 0.45, 0.25],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                sx={{
                    position: 'absolute',
                    top: '-15%',
                    right: '-5%',
                    width: '55vw',
                    height: '55vw',
                    background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, rgba(11,17,32,0) 70%)',
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            />
            <Box
                component={motion.div}
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2,
                }}
                sx={{
                    position: 'absolute',
                    bottom: '-15%',
                    left: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(11,17,32,0) 70%)',
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                {/* Header Section */}
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Chip
                            icon={<WorkOutlinedIcon sx={{ fontSize: '16px !important', color: '#0EA5E9 !important' }} />}
                            label="PORTFOLIO & PROJECTS"
                            sx={{
                                mb: 2,
                                px: 1.5,
                                py: 0.5,
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                letterSpacing: 1.5,
                                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                                color: '#38BDF8',
                                border: '1px solid rgba(14, 165, 233, 0.3)',
                                borderRadius: '20px',
                            }}
                        />
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '2.25rem', sm: '3.25rem', md: '4rem' },
                                lineHeight: 1.15,
                                mb: 2,
                                background: 'linear-gradient(135deg, #FFFFFF 30%, #94A3B8 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Featured Projects
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                color: 'text.secondary',
                                fontSize: { xs: '1rem', md: '1.15rem' },
                                maxWidth: '650px',
                                mx: 'auto',
                                lineHeight: 1.6,
                            }}
                        >
                            A showcase of web and mobile applications I have built and collaborated on, delivering robust software solutions and high-performance digital experiences.
                        </Typography>
                    </motion.div>

                    {/* Category Filter Tabs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                            <Tabs
                                value={selectedCategory}
                                onChange={(_, newValue) => setSelectedCategory(newValue)}
                                textColor="primary"
                                indicatorColor="primary"
                                sx={{
                                    backgroundColor: 'rgba(30, 41, 59, 0.6)',
                                    backdropFilter: 'blur(12px)',
                                    borderRadius: '16px',
                                    p: 0.75,
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    '& .MuiTabs-indicator': {
                                        height: '100%',
                                        borderRadius: '12px',
                                        backgroundColor: 'rgba(14, 165, 233, 0.2)',
                                        border: '1px solid rgba(14, 165, 233, 0.5)',
                                        zIndex: 0,
                                    },
                                    '& .MuiTab-root': {
                                        minHeight: '44px',
                                        borderRadius: '12px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        fontSize: '0.95rem',
                                        color: '#94A3B8',
                                        px: 3,
                                        zIndex: 1,
                                        transition: 'all 0.2s ease',
                                        '&.Mui-selected': {
                                            color: '#F8FAFC',
                                        },
                                    },
                                }}
                            >
                                {categories.map((cat) => (
                                    <Tab key={cat} label={cat} value={cat} />
                                ))}
                            </Tabs>
                        </Box>
                    </motion.div>
                </Box>

                {/* Projects Grid */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' },
                        gap: 4,
                    }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <Box
                                key={project.id}
                                component={motion.div}
                                layout
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                            >
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        backgroundColor: '#1E293B',
                                        borderRadius: '20px',
                                        border: '1px solid rgba(255, 255, 255, 0.08)',
                                        overflow: 'hidden',
                                        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                                        boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
                                        '&:hover': {
                                            borderColor: 'rgba(14, 165, 233, 0.4)',
                                            transform: 'translateY(-6px)',
                                            boxShadow: '0 20px 40px -15px rgba(14, 165, 233, 0.25)',
                                            '& .project-image': {
                                                transform: 'scale(1.05)',
                                            },
                                        },
                                    }}
                                >
                                    {/* Image Container with Zoom & Badge */}
                                    <Box
                                        sx={{
                                            position: 'relative',
                                            width: '100%',
                                            height: '260px',
                                            overflow: 'hidden',
                                            backgroundColor: '#0F172A',
                                            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                                        }}
                                    >
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 1200px) 100vw, 50vw"
                                            className="project-image"
                                            style={{
                                                objectFit: 'cover',
                                                objectPosition: 'top center',
                                                transition: 'transform 0.5s ease',
                                            }}
                                        />

                                        {/* Gradient Overlay */}
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                inset: 0,
                                                background:
                                                    'linear-gradient(to top, rgba(30, 41, 59, 0.9) 0%, rgba(30, 41, 59, 0.1) 60%, transparent 100%)',
                                            }}
                                        />

                                        {/* Role Chip Overlay */}
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: 16,
                                                right: 16,
                                                zIndex: 2,
                                            }}
                                        >
                                            <Chip
                                                label={project.role}
                                                size="small"
                                                sx={{
                                                    backgroundColor: 'rgba(15, 23, 42, 0.85)',
                                                    backdropFilter: 'blur(8px)',
                                                    color: '#38BDF8',
                                                    fontWeight: 600,
                                                    fontSize: '0.75rem',
                                                    border: '1px solid rgba(14, 165, 233, 0.3)',
                                                }}
                                            />
                                        </Box>
                                    </Box>

                                    {/* Card Details */}
                                    <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                            <Typography
                                                variant="h4"
                                                sx={{
                                                    fontWeight: 700,
                                                    fontSize: '1.75rem',
                                                    color: '#F8FAFC',
                                                    letterSpacing: '-0.02em',
                                                }}
                                            >
                                                {project.title}
                                            </Typography>
                                            {project.liveUrl && (
                                                <Button
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    size="small"
                                                    endIcon={<LaunchIcon sx={{ fontSize: 16 }} />}
                                                    sx={{
                                                        color: '#38BDF8',
                                                        fontSize: '0.85rem',
                                                        fontWeight: 600,
                                                        textTransform: 'none',
                                                        px: 1.5,
                                                        py: 0.5,
                                                        borderRadius: '8px',
                                                        backgroundColor: 'rgba(14, 165, 233, 0.1)',
                                                        border: '1px solid rgba(14, 165, 233, 0.2)',
                                                        '&:hover': {
                                                            backgroundColor: 'rgba(14, 165, 233, 0.2)',
                                                            borderColor: '#38BDF8',
                                                        },
                                                    }}
                                                >
                                                    Visit
                                                </Button>
                                            )}
                                        </Box>

                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: '#94A3B8',
                                                fontSize: '0.975rem',
                                                lineHeight: 1.6,
                                                mb: 3,
                                            }}
                                        >
                                            {project.description}
                                        </Typography>

                                        {/* Key Highlights */}
                                        <Box sx={{ mb: 3 }}>
                                            <Typography
                                                variant="subtitle2"
                                                sx={{
                                                    color: '#CBD5E1',
                                                    fontWeight: 700,
                                                    fontSize: '0.85rem',
                                                    letterSpacing: 0.5,
                                                    textTransform: 'uppercase',
                                                    mb: 1.5,
                                                }}
                                            >
                                                Key Highlights
                                            </Typography>
                                            <Stack spacing={1}>
                                                {project.highlights.map((item, idx) => (
                                                    <Box
                                                        key={idx}
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'flex-start',
                                                            gap: 1.5,
                                                        }}
                                                    >
                                                        <CheckCircleOutlinedIcon
                                                            sx={{
                                                                color: '#0EA5E9',
                                                                fontSize: '18px',
                                                                mt: '2px',
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                color: '#CBD5E1',
                                                                fontSize: '0.875rem',
                                                                lineHeight: 1.5,
                                                            }}
                                                        >
                                                            {item}
                                                        </Typography>
                                                    </Box>
                                                ))}
                                            </Stack>
                                        </Box>

                                        {/* Tech Stack Chips */}
                                        <Box sx={{ mt: 'auto', pt: 2, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                                            <Typography
                                                variant="caption"
                                                sx={{
                                                    color: '#64748B',
                                                    fontWeight: 600,
                                                    display: 'block',
                                                    mb: 1.5,
                                                    letterSpacing: 0.5,
                                                    textTransform: 'uppercase',
                                                }}
                                            >
                                                Technologies Used
                                            </Typography>
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                {project.tags.map((tag) => (
                                                    <Chip
                                                        key={tag}
                                                        label={tag}
                                                        size="small"
                                                        sx={{
                                                            backgroundColor: 'rgba(51, 65, 85, 0.5)',
                                                            color: '#E2E8F0',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 500,
                                                            borderRadius: '6px',
                                                            border: '1px solid rgba(255, 255, 255, 0.06)',
                                                            transition: 'all 0.2s ease',
                                                            '&:hover': {
                                                                backgroundColor: 'rgba(14, 165, 233, 0.15)',
                                                                color: '#38BDF8',
                                                                borderColor: 'rgba(14, 165, 233, 0.3)',
                                                            },
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        </Box>
                                    </Box>
                                </Card>
                            </Box>
                        ))}
                    </AnimatePresence>
                </Box>
            </Container>
        </Box>
    );
}