import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Animation variants
export const slideInFromBottom = {
  initial: { y: 50, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -50, opacity: 0 },
  transition: { duration: 0.2, ease: 'easeOut' }
};

export const slideInFromTop = {
  initial: { y: -50, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -50, opacity: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

export const scaleIn = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.95, opacity: 0 },
  transition: { duration: 0.2, ease: 'easeOut' }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 }
};

// Animated Card Component
export const AnimatedCard = ({ 
  children, 
  className = '', 
  onClick,
  isNew = false,
  glowColor,
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  isNew?: boolean;
  glowColor?: string;
  [key: string]: any;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      variants={slideInFromBottom}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
      whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
      className={`${className} cursor-pointer relative overflow-hidden`}
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        boxShadow: glowColor && isHovered ? `0 0 20px ${glowColor}40` : undefined
      }}
      {...props}
    >
      {isNew && (
        <motion.div
          className="absolute inset-0 bg-green-500 opacity-10 pointer-events-none"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      )}
      {children}
    </motion.div>
  );
};

// Animated Badge Component
export const AnimatedBadge = ({ 
  children, 
  className = '', 
  colorFrom, 
  colorTo 
}: {
  children: React.ReactNode;
  className?: string;
  colorFrom?: string;
  colorTo?: string;
}) => {
  return (
    <motion.div
      layout
      className={className}
      animate={{
        backgroundColor: colorTo || undefined
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
};

// Animated Button with Ripple Effect
export const AnimatedButton = ({ 
  children, 
  className = '', 
  onClick,
  variant = 'default',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  variant?: string;
  [key: string]: any;
}) => {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newRipple = { id: Date.now(), x, y };
      setRipples(prev => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }
    
    onClick?.(e);
  };

  return (
    <motion.button
      ref={buttonRef}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${className} relative overflow-hidden`}
      onClick={handleClick}
      {...props}
    >
      {children}
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.span
            key={ripple.id}
            className="absolute bg-white opacity-30 rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ width: 0, height: 0 }}
            animate={{ width: 200, height: 200 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
    </motion.button>
  );
};

// Bell Shake Animation
export const ShakingBell = ({ 
  children, 
  className = '', 
  shouldShake = false 
}: {
  children: React.ReactNode;
  className?: string;
  shouldShake?: boolean;
}) => {
  return (
    <motion.div
      className={className}
      animate={shouldShake ? {
        x: [0, -2, 2, -2, 2, 0],
        rotate: [0, -5, 5, -5, 5, 0]
      } : {}}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
};

// Expandable Details Component
export const ExpandableDetails = ({ 
  children, 
  isExpanded = false 
}: {
  children: React.ReactNode;
  isExpanded?: boolean;
}) => {
  return (
    <AnimatePresence>
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="overflow-hidden"
        >
          <motion.div
            initial={{ y: -10 }}
            animate={{ y: 0 }}
            exit={{ y: -10 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Table Glow Component
export const GlowingTable = ({ 
  children, 
  className = '', 
  isAvailable = false,
  glowColor = '#10B981'
}: {
  children: React.ReactNode;
  className?: string;
  isAvailable?: boolean;
  glowColor?: string;
}) => {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={isAvailable ? {
        boxShadow: [
          `0 0 0px ${glowColor}40`,
          `0 0 20px ${glowColor}60`,
          `0 0 0px ${glowColor}40`
        ]
      } : {}}
      transition={{ 
        duration: 2, 
        repeat: isAvailable ? Infinity : 0,
        ease: 'easeInOut' 
      }}
    >
      {children}
    </motion.div>
  );
};

// Modal Slide Up Component
export const SlideUpModal = ({ 
  children, 
  isOpen = false, 
  onClose 
}: {
  children: React.ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-x-0 bottom-0 z-50"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Pull to Refresh Component
export const PullToRefresh = ({ 
  children, 
  onRefresh, 
  isRefreshing = false 
}: {
  children: React.ReactNode;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [startY, setStartY] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (containerRef.current?.scrollTop === 0) {
      setStartY(e.touches[0].clientY);
      setIsPulling(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPulling) return;
    
    const currentY = e.touches[0].clientY;
    const distance = Math.max(0, currentY - startY);
    const maxDistance = 100;
    
    setPullDistance(Math.min(distance, maxDistance));
  };

  const handleTouchEnd = () => {
    if (pullDistance > 60 && onRefresh) {
      onRefresh();
    }
    setIsPulling(false);
    setPullDistance(0);
  };

  return (
    <div 
      ref={containerRef}
      className="relative overflow-auto h-full"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <motion.div
        className="absolute top-0 left-0 right-0 flex items-center justify-center text-gray-500"
        style={{ height: pullDistance }}
        animate={{ opacity: pullDistance > 20 ? 1 : 0 }}
      >
        <motion.div
          animate={{ rotate: pullDistance > 60 ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          ↓ {pullDistance > 60 ? 'Release to refresh' : 'Pull to refresh'}
        </motion.div>
      </motion.div>
      
      <motion.div
        style={{ transform: `translateY(${pullDistance}px)` }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {children}
      </motion.div>
      
      {isRefreshing && (
        <motion.div
          className="absolute top-4 left-0 right-0 flex items-center justify-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full"
          />
        </motion.div>
      )}
    </div>
  );
};

// Swipeable Component
export const SwipeableCard = ({ 
  children, 
  onSwipeLeft, 
  onSwipeRight, 
  className = '' 
}: {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  className?: string;
}) => {
  return (
    <motion.div
      className={`${className} relative`}
      drag="x"
      dragConstraints={{ left: -100, right: 100 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => {
        if (info.offset.x > 50 && onSwipeRight) {
          onSwipeRight();
        } else if (info.offset.x < -50 && onSwipeLeft) {
          onSwipeLeft();
        }
      }}
      whileDrag={{ scale: 1.05, rotate: info => info.offset.x / 10 }}
    >
      {children}
    </motion.div>
  );
};