'use client';

import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { YOUTUBE_SHORTS } from '@/constants/youtube-shorts';

export function YoutubeShortsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      if (direction === 'left') {
        scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-5xl sm:text-6xl font-bold mb-4 text-neutral-900 dark:text-white">
            Watch Our Shorts
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
            Quick tips, tutorials, and success stories from our students and instructors.
          </p>
        </div>

        {/* Scrollable Container */}
        <div className="relative">
          {/* Left Arrow Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-6 z-10 bg-white dark:bg-neutral-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Scroll left"
          >
            <IconChevronLeft className="w-6 h-6 text-neutral-900 dark:text-white" />
          </motion.button>

          {/* Right Arrow Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-6 z-10 bg-white dark:bg-neutral-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Scroll right"
          >
            <IconChevronRight className="w-6 h-6 text-neutral-900 dark:text-white" />
          </motion.button>

          {/* Videos Grid */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-neutral-200 [&::-webkit-scrollbar-track]:dark:bg-neutral-800 [&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-thumb]:dark:bg-neutral-600 [&::-webkit-scrollbar-thumb]:rounded-full"
          >
            {YOUTUBE_SHORTS.map((short) => (
              <motion.div
                key={short.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0"
              >
                <a
                  href={short.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-neutral-800 hover:-translate-y-1 transition-transform"
                >
                  {/* Thumbnail preview. The card opens the Short on YouTube, so loading
                      5 full YouTube players here only cost ~1 MB of JS and slowed the page. */}
                  <div className="relative w-80 aspect-[9/16] bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${short.id}/oar2.jpg`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`;
                      }}
                      alt={short.title}
                      width={320}
                      height={569}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600/90 shadow-lg">
                        <svg className="ml-1 h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                  </div>

                  {/* Title */}
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400">
                      {short.title}
                    </h3>
                    {short.description && (
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 truncate">
                        {short.description}
                      </p>
                    )}
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Text */}
        <div className="mt-12 text-center">
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Subscribe to our YouTube channel for more educational content, tips, and updates on our courses and placements.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.youtube.com/@worldblazing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-3 rounded-full transition-colors"
          >
            Subscribe on YouTube
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
