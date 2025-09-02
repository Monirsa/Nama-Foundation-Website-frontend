// components/js/SwiperManager.js
'use client';

import { useEffect } from 'react';

export default function SwiperManager({ configs }) {
  useEffect(() => {
    const initializeSwipers = async () => {
      // Wait a bit for the DOM to be fully ready
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Check if Swiper is available globally
      if (typeof window !== 'undefined' && window.Swiper) {
        console.log('Swiper is available globally');
        configs.forEach(config => {
          const element = document.querySelector(config.selector);
          if (element && !element.swiper) {
            try {
              new window.Swiper(element, config.options);
              console.log('Swiper initialized successfully');
            } catch (error) {
              console.error('Error initializing Swiper:', error);
            }
          }
        });
        return;
      }

      // Try to load Swiper dynamically
      try {
        console.log('Attempting to load Swiper dynamically...');
        
        // Try different import paths
        let Swiper;
        try {
          const module = await import('swiper');
          Swiper = module.default;
          console.log('Loaded Swiper from main package');
        } catch (e) {
          try {
            const module = await import('swiper/bundle');
            Swiper = module.default;
            console.log('Loaded Swiper from bundle');
          } catch (e2) {
            // If all else fails, try the full path
            const module = await import('swiper/swiper-bundle.min.js');
            Swiper = module.default;
            console.log('Loaded Swiper from full path');
          }
        }

        // Initialize swipers
        configs.forEach(config => {
          const element = document.querySelector(config.selector);
          if (element && !element.swiper) {
            try {
              new Swiper(element, config.options);
              console.log('Swiper initialized successfully');
            } catch (error) {
              console.error('Error initializing Swiper:', error);
            }
          }
        });
      } catch (error) {
        console.error('Failed to load Swiper:', error);
      }
    };

    initializeSwipers();
  }, [configs]);

  return null;
}