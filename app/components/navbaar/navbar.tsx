"use client"
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import CodeIcon from '@mui/icons-material/Code';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from "next/link";

const pages = ['Home', 'About', 'Experience', 'Work', 'Contact'];

function ResponsiveAppBar() {
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
    const { scrollY } = useScroll();

    // Animate navbar background on scroll
    const backgroundColor = useTransform(
        scrollY,
        [0, 50],
        ['rgba(11, 17, 32, 0)', 'rgba(11, 17, 32, 0.85)']
    );
    const backdropFilter = useTransform(
        scrollY,
        [0, 50],
        ['blur(0px)', 'blur(12px)']
    );
    const boxShadow = useTransform(
        scrollY,
        [0, 50],
        ['none', '0 4px 30px rgba(0, 0, 0, 0.1)']
    );

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    return (
        <AppBar
            position="fixed"
            component={motion.div}
            style={{ backgroundColor, backdropFilter, boxShadow } as any}
            sx={{
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                transition: 'all 0.3s ease',
            }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: '80px' }}>

                    {/* Desktop Logo */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, border:'5px', borderColor: 'red' }}>
                        <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
                            <CodeIcon sx={{ color: 'primary.main', fontSize: 32 }} />
                        </motion.div>
                        <Typography
                            variant="h6"
                            noWrap
                            component="a"
                            href="/"
                            sx={{
                                fontFamily: 'monospace',
                                fontWeight: 800,
                                letterSpacing: '.1rem',
                                color: 'text.primary',
                                textDecoration: 'none',
                                '& span': {
                                    color: 'primary.main',
                                }
                            }}
                        >
                            Kevin<span>.DEV</span>
                        </Typography>
                    </Box>

                    {/* Mobile Menu Icon */}
                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            color="primary"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{
                                display: { xs: 'block', md: 'none' },
                                '& .MuiPaper-root': {
                                    backgroundColor: 'background.paper',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }
                            }}
                        >
                            {pages.map((page) => (
                                <MenuItem key={page}
                                    component={Link}
                                    href={page === 'Home' ? '/' : `/${page.toLowerCase()}`}
                                    onClick={handleCloseNavMenu}>
                                    <Typography sx={{ textAlign: 'center', color: 'text.primary', fontWeight: 500 }}>
                                        {page}
                                    </Typography>
                                </MenuItem>
                            ))}
                            <MenuItem onClick={handleCloseNavMenu}>
                                <Button variant="outlined" color="primary" fullWidth sx={{ mt: 1 }} component={Link} href="/CV.pdf" target="_blank" rel="noopener noreferrer">
                                    Resume
                                </Button>
                            </MenuItem>
                        </Menu>
                    </Box>

                    {/* Mobile Logo */}
                    <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', flexGrow: 1, gap: 1 }}>
                        <CodeIcon sx={{ color: 'primary.main' }} />
                        <Typography
                            variant="h6"
                            noWrap
                            component="a"
                            href="/"
                            sx={{
                                fontFamily: 'monospace',
                                fontWeight: 800,
                                letterSpacing: '.1rem',
                                color: 'text.primary',
                                textDecoration: 'none',
                                '& span': {
                                    color: 'primary.main',
                                }
                            }}
                        >
                            Kevin<span>.DEV</span>
                        </Typography>
                    </Box>

                    {/* Desktop Menu */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
                        {pages.map((page, index) => (
                            <motion.div
                                key={page}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                                <Button
                                    onClick={handleCloseNavMenu}
                                    href={page === 'Home' ? '/' : `/${page.toLowerCase()}`}
                                    sx={{
                                        my: 2,
                                        color: 'text.secondary',
                                        display: 'block',
                                        fontWeight: 500,
                                        fontSize: '0.9rem',
                                        '&:hover': {
                                            color: 'primary.main',
                                            backgroundColor: 'transparent',
                                        },
                                        textTransform: 'none',
                                    }}
                                >
                                    <span style={{ color: '#0EA5E9', marginRight: '4px', fontSize: '0.8rem' }}>
                                        0{index + 1}.
                                    </span>
                                    {page}
                                </Button>
                            </motion.div>
                        ))}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: pages.length * 0.1 }}
                        >
                            <Button
                                component="a"
                                href="/CV.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="outlined"
                                color="primary"
                                sx={{
                                    ml: 2,
                                    borderRadius: 1,
                                    borderWidth: '1px',
                                    '&:hover': {
                                        backgroundColor: 'rgba(14, 165, 233, 0.08)',
                                    }
                                }}
                            >
                                Resume
                            </Button>
                        </motion.div>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default ResponsiveAppBar;
