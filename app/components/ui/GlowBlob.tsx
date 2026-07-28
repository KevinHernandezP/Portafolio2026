import { Box } from '@mui/material';
import { motion } from 'framer-motion';

interface GlowBlobProps {
  color: 'primary' | 'secondary';
  position: 'top-right' | 'bottom-left' | 'top-left' | 'bottom-right' | 'center';
}

const POSITIONS: Record<GlowBlobProps['position'], object> = {
  'top-right':    { top: '0%',   right: '10%' },
  'bottom-left':  { bottom: '-10%', left: '0%' },
  'top-left':     { top: '0%',   left: '10%' },
  'bottom-right': { bottom: '-10%', right: '0%' },
  'center':       { top: '20%',  left: '20%' },
};

const COLORS: Record<GlowBlobProps['color'], string> = {
  primary:   'rgba(14,165,233,0.15)',
  secondary: 'rgba(139,92,246,0.15)',
};

export default function GlowBlob({ color, position }: GlowBlobProps) {
  return (
    <Box
      component={motion.div}
      animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      sx={{
        position: 'absolute',
        width: '45vw',
        height: '45vw',
        background: `radial-gradient(circle, ${COLORS[color]} 0%, transparent 65%)`,
        borderRadius: '50%',
        filter: 'blur(50px)',
        zIndex: 0,
        pointerEvents: 'none',
        ...POSITIONS[position],
      }}
    />
  );
}
