'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Box, IconButton } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface ProjectImageSliderProps {
  images: string | string[];
  title: string;
  height?: number | string | object;
  sizes?: string;
  objectFit?: 'cover' | 'contain';
  autoPlayInterval?: number;
}

export default function ProjectImageSlider({
  images,
  title,
  height = '100%',
  sizes = '(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw',
  objectFit = 'cover',
  autoPlayInterval = 3500,
}: ProjectImageSliderProps) {
  const imageList = Array.isArray(images) ? images : [images];
  const total = imageList.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (total <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [total, isHovered, autoPlayInterval]);

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (total <= 1) return;
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    },
    [total]
  );

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (total <= 1) return;
      setDirection(-1);
      setCurrentIndex((prev) => (prev - 1 + total) % total);
    },
    [total]
  );

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diffX) > 40) {
      if (diffX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0.8,
    }),
  };

  if (total <= 1) {
    return (
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height,
          overflow: 'hidden',
          backgroundColor: '#0F172A',
        }}
      >
        <Image
          src={imageList[0]}
          alt={title}
          fill
          sizes={sizes}
          style={{ objectFit }}
        />
      </Box>
    );
  }

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      sx={{
        position: 'relative',
        width: '100%',
        height,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        userSelect: 'none',
      }}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
          }}
        >
          <Image
            src={imageList[currentIndex]}
            alt={`${title} - image ${currentIndex + 1}`}
            fill
            sizes={sizes}
            style={{ objectFit }}
            priority={currentIndex === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 0.75,
          pointerEvents: 'none',
          zIndex: 4,
          opacity: { xs: 1, md: isHovered ? 1 : 0 },
          transition: 'opacity 0.25s ease',
        }}
      >
        <IconButton
          onClick={handlePrev}
          size="small"
          aria-label="Previous image"
          sx={{
            pointerEvents: 'auto',
            color: '#FFFFFF',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            width: 28,
            height: 28,
            p: 0,
            '&:hover': {
              backgroundColor: 'rgba(14, 165, 233, 0.85)',
              borderColor: '#0EA5E9',
              transform: 'scale(1.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <ChevronLeftIcon sx={{ fontSize: 18 }} />
        </IconButton>

        <IconButton
          onClick={handleNext}
          size="small"
          aria-label="Next image"
          sx={{
            pointerEvents: 'auto',
            color: '#FFFFFF',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            width: 28,
            height: 28,
            p: 0,
            '&:hover': {
              backgroundColor: 'rgba(14, 165, 233, 0.85)',
              borderColor: '#0EA5E9',
              transform: 'scale(1.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <ChevronRightIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      {/* Dots Indicator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 8,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 0.6,
          zIndex: 4,
          pointerEvents: 'auto',
        }}
      >
        {imageList.map((_, idx) => (
          <Box
            key={idx}
            onClick={(e) => handleDotClick(idx, e)}
            sx={{
              width: idx === currentIndex ? 16 : 6,
              height: 6,
              borderRadius: '4px',
              backgroundColor:
                idx === currentIndex ? '#0EA5E9' : 'rgba(255, 255, 255, 0.4)',
              boxShadow:
                idx === currentIndex ? '0 0 8px rgba(14, 165, 233, 0.8)' : 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor:
                  idx === currentIndex ? '#38BDF8' : 'rgba(255, 255, 255, 0.7)',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
