'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPalette } from 'react-icons/fa';

const themes = [
  {
    name: 'Cyan',
    primary: '#64ffda',
    secondary: '#4dd4ac',
    gradient: 'from-theme to-blue-500',
  },
  {
    name: 'Purple',
    primary: '#a78bfa',
    secondary: '#8b5cf6',
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    name: 'Green',
    primary: '#4ade80',
    secondary: '#22c55e',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    name: 'Orange',
    primary: '#fb923c',
    secondary: '#f97316',
    gradient: 'from-orange-400 to-red-500',
  },
  {
    name: 'Blue',
    primary: '#60a5fa',
    secondary: '#3b82f6',
    gradient: 'from-blue-400 to-indigo-500',
  },
  {
    name: 'Pink',
    primary: '#f472b6',
    secondary: '#ec4899',
    gradient: 'from-pink-400 to-rose-500',
  },
];

export default function ThemeChanger() {
  const [currentTheme, setCurrentTheme] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const theme = themes[currentTheme];

    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-secondary', theme.secondary);

    // Update all elements with theme colors
    document.body.setAttribute('data-theme', currentTheme.toString());
  }, [currentTheme]);

  const changeTheme = () => {
    setCurrentTheme((prev) => (prev + 1) % themes.length);
  };

  return (
    <motion.button
      onClick={changeTheme}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-lg backdrop-blur-sm border-2 transition-all duration-300"
      style={{
        background: `linear-gradient(135deg, ${themes[currentTheme].primary}20, ${themes[currentTheme].secondary}20)`,
        borderColor: themes[currentTheme].primary,
        color: themes[currentTheme].primary,
      }}
      aria-label="Change theme"
    >
      <FaPalette className="text-2xl" />
    </motion.button>
  );
}
