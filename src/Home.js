import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './App.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      {/* Animated background elements */}
      <div className="animated-background">
        <div className="circle-accent-1"></div>
        <div className="circle-accent-2"></div>
        <div className="circle-accent-3"></div>
      </div>

      {/* Content container */}
      <div className="content-wrapper">
        {/* Title with animated underline */}
        <motion.div 
          className="title-container"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="main-title">
            Effort Estimation
            <motion.span 
              className="title-highlight"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >Assistant</motion.span>
          </h1>
          <motion.div 
            className="title-underline"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        {/* Full-width feature card */}
        <motion.div
          className="feature-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="card-content">
            <p className="feature-text">
              Transform your requirements into accurate development estimates with our AI-powered assistant. 
              Get instant, data-driven projections for your software projects with just a few clicks.
            </p>
            <div className="card-decoration">
              <div className="decoration-line"></div>
              <div className="decoration-dots">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="dot" style={{ animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated CTA button */}
        <motion.div
          className="cta-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.button
            className="cta-button"
            onClick={() => navigate('/estimate')}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 8px 25px rgba(72, 149, 239, 0.4)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started
            <motion.div
              className="arrow-icon"
              animate={{
                x: [0, 5, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut"
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;