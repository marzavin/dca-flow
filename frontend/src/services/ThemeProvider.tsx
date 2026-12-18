import React, { useEffect, useState } from 'react';

import { ThemeContext } from './ThemeContext';
import ApplicationTheme from '../enums/ApplicationTheme';

const STORAGE_KEY = 'app_theme';

const isApplicationTheme = (value: string | null): value is string => {
  return value === String(ApplicationTheme.Light) || value === String(ApplicationTheme.Dark);
};

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ApplicationTheme>(() => {
    const storedTheme = localStorage.getItem(STORAGE_KEY);

    if (isApplicationTheme(storedTheme)) {
      return Number(storedTheme) as ApplicationTheme;
    }

    return ApplicationTheme.Dark;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(theme));
    document.body.removeAttribute('data-theme');

    if (theme === ApplicationTheme.Light) {
      document.body.setAttribute('data-theme', 'light');
    } else {
      document.body.setAttribute('data-theme', 'dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === ApplicationTheme.Light ? ApplicationTheme.Dark : ApplicationTheme.Light
    );
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
