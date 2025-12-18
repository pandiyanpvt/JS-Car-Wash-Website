"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import './VideoPopup.css';

interface VideoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  videoTitle?: string;
}

export default function VideoPopup({ isOpen, onClose, videoUrl, videoTitle = 'Video' }: VideoPopupProps) {
  // Check if videoUrl is an MP4 file or YouTube embed
  const isMP4 = videoUrl.endsWith('.mp4');
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="video-popup-backdrop"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.3
            }}
            className="video-popup-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-popup-content">
              {/* Close Button */}
              <button
                className="video-popup-close"
                onClick={onClose}
                aria-label="Close video popup"
              >
                <FaTimes />
              </button>

              {/* Header */}
              {videoTitle && (
                <div className="video-popup-header">
                  <h2 className="video-popup-title">{videoTitle}</h2>
                </div>
              )}

              {/* Video Player */}
              <div className="video-popup-player">
                {isMP4 ? (
                  <video
                    src={videoUrl}
                    controls
                    autoPlay
                    className="video-popup-video"
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe
                    src={videoUrl}
                    title={videoTitle}
                    className="video-popup-iframe"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
