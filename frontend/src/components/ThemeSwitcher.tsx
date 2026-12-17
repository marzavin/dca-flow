import { Moon, Sun } from 'lucide-react';

import ApplicationTheme from '../enums/ApplicationTheme';
import { useTheme } from '../services/useTheme';

function ThemeSwitcher() {
  const themeProvider = useTheme();
  return (
    <button className="icon-btn theme" aria-label="Theme Switcher" onClick={themeProvider.toggleTheme}>
      {themeProvider.theme === ApplicationTheme.Light ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}

export default ThemeSwitcher;
