import { Menu, Moon, Sun, Search } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export function Header({ isDark, toggleTheme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isDark ? 'bg-slate-900/80 backdrop-blur-xl border-b border-slate-800' : 'bg-white/80 backdrop-blur-xl border-b border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20" dir="rtl">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              isDark ? 'bg-gradient-to-br from-blue-600 to-cyan-500' : 'bg-gradient-to-br from-blue-600 to-blue-500'
            }`}>
              <span className="text-white text-xl">🏛️</span>
            </div>
            <div>
              <h1 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>شهرداری مراغه</h1>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>پورتال شهروندی</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>خانه</a>
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>خدمات</a>
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>اخبار</a>
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>تماس با ما</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className={`p-2.5 rounded-xl transition-all ${
              isDark ? 'hover:bg-slate-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
            }`}>
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all ${
                isDark ? 'hover:bg-slate-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2.5 rounded-xl transition-all ${
                isDark ? 'hover:bg-slate-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className={`lg:hidden py-4 border-t ${isDark ? 'border-slate-800' : 'border-gray-200'}`} dir="rtl">
            <a href="#" className={`block py-3 text-sm ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>خانه</a>
            <a href="#" className={`block py-3 text-sm ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>خدمات</a>
            <a href="#" className={`block py-3 text-sm ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>اخبار</a>
            <a href="#" className={`block py-3 text-sm ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-blue-600'}`}>تماس با ما</a>
          </nav>
        )}
      </div>
    </header>
  );
}
