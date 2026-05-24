
import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeColor = 'indigo' | 'blue' | 'emerald' | 'violet';
export type ThemeName = 'Purple' | 'Blue' | 'Green' | 'Dark';

interface ThemeContextType {
  themeColor: ThemeColor;
  isDarkMode: boolean;
  currentThemeName: ThemeName;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to Purple
  const [themeColor, setThemeColor] = useState<ThemeColor>('indigo');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentThemeName, setCurrentThemeName] = useState<ThemeName>('Purple');

  useEffect(() => {
    const savedTheme = localStorage.getItem('genlearn-theme');
    if (savedTheme) {
        setTheme(savedTheme as ThemeName);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const setTheme = (name: ThemeName) => {
    setCurrentThemeName(name);
    localStorage.setItem('genlearn-theme', name);
    
    switch (name) {
        case 'Purple':
            setThemeColor('indigo');
            setIsDarkMode(false);
            break;
        case 'Blue':
            setThemeColor('blue');
            setIsDarkMode(false);
            break;
        case 'Green':
            setThemeColor('emerald');
            setIsDarkMode(false);
            break;
        case 'Dark':
            setThemeColor('violet'); // Violet looks great in dark mode
            setIsDarkMode(true);
            break;
    }
  };

  return (
    <ThemeContext.Provider value={{ themeColor, isDarkMode, setTheme, currentThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
