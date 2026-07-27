import { Box } from '@mui/material';
import HeroSection from './components/home/HeroSection';
import SkillsScroller from './components/home/SkillsScroller';
import FeaturedProjects from './components/home/FeaturedProjects';
import SocialLinks from './components/home/SocialLinks';

export default function Home() {
  return (
    <Box className="pixel-grid scanline" sx={{ position: 'relative' }}>
      <HeroSection />
      <SkillsScroller />
      <FeaturedProjects />
      <SocialLinks />
    </Box>
  );
}
