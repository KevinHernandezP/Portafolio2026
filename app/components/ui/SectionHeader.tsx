import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { itemVariants } from '@/app/lib/animations';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
      <Box component={motion.div} variants={itemVariants}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            mb: 2,
            background: 'linear-gradient(to right, #60A5FA, #A78BFA)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: { xs: '3rem', md: '4.5rem' },
          }}
        >
          {title}
        </Typography>
      </Box>
      {subtitle && (
        <Box component={motion.div} variants={itemVariants}>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ fontWeight: 400, maxWidth: '650px', mx: 'auto', lineHeight: 1.8 }}
          >
            {subtitle}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
