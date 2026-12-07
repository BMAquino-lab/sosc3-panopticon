import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface VnStageProps {
  sceneKey: string;
  imageSrc: string;
  alt: string;
}

export const VnStage: React.FC<VnStageProps> = ({ sceneKey, imageSrc, alt }) => {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-walnut select-none pointer-events-none"
      data-testid="vn-stage"
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={sceneKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={imageSrc}
            alt={alt}
            className="w-full h-full object-cover object-center animate-vn-breath"
            data-testid="stage-image"
          />
        </motion.div>
      </AnimatePresence>

      {/* Top subtle corner feather ONLY for floating HUD legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-walnut/55 via-walnut/20 to-transparent" />

      {/* Bottom slim scrim ONLY covering the bottom quarter so 75%+ of the gouache illustration stays clear */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-walnut/95 via-walnut/70 to-transparent" />
    </div>
  );
};
