import React from 'react';
import { motion } from 'framer-motion';

const SkeletonLoader = ({ count = 3, type = 'card', className = '' }) => {
  const shimmer = {
    initial: { backgroundPosition: '200% center' },
    animate: {
      backgroundPosition: '-200% center',
    },
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0.6 },
    animate: { opacity: 1 },
  };

  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {Array.from({ length: count }).map((_, i) => (
              <motion.div key={i} variants={itemVariants}>
                <motion.div
                  variants={shimmer}
                  animate="animate"
                  className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-lg overflow-hidden"
                  style={{
                    backgroundSize: '200% 100%',
                  }}
                >
                  {/* Image Skeleton */}
                  <div className="h-48 w-full bg-gray-800" />

                  {/* Content Skeleton */}
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-700 rounded w-3/4" />
                    <div className="h-3 bg-gray-700 rounded w-full" />
                    <div className="h-3 bg-gray-700 rounded w-5/6" />
                    <div className="h-8 bg-gray-700 rounded w-1/3 mt-4" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        );

      case 'text':
        return (
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="space-y-4"
          >
            {Array.from({ length: count }).map((_, i) => (
              <motion.div key={i} variants={itemVariants}>
                <motion.div
                  variants={shimmer}
                  animate="animate"
                  className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 h-4 rounded w-full"
                  style={{
                    backgroundSize: '200% 100%',
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        );

      case 'profile':
        return (
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="space-y-6"
          >
            {/* Avatar Skeleton */}
            <motion.div variants={itemVariants}>
              <motion.div
                variants={shimmer}
                animate="animate"
                className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 w-24 h-24 rounded-full mx-auto"
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
            </motion.div>

            {/* Text Skeleton */}
            <motion.div variants={itemVariants} className="space-y-3">
              <motion.div
                variants={shimmer}
                animate="animate"
                className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 h-6 rounded w-2/3 mx-auto"
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
              <motion.div
                variants={shimmer}
                animate="animate"
                className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 h-4 rounded w-1/2 mx-auto"
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
            </motion.div>

            {/* Content Lines */}
            <motion.div variants={itemVariants} className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={i}
                  variants={shimmer}
                  animate="animate"
                  className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 h-4 rounded"
                  style={{
                    backgroundSize: '200% 100%',
                    width: i === 3 ? '70%' : '100%',
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        );

      case 'gallery':
        return (
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {Array.from({ length: count }).map((_, i) => (
              <motion.div key={i} variants={itemVariants}>
                <motion.div
                  variants={shimmer}
                  animate="animate"
                  className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 aspect-square rounded-lg"
                  style={{
                    backgroundSize: '200% 100%',
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={className}>
      {renderSkeleton()}
    </div>
  );
};

export default SkeletonLoader;
