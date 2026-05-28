import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Home, ChevronDown, Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'fr' : 'en');
  };

  const isHome = location.pathname === '/';
  const isVisible = scrolled || !isHome;

  const navItems = [
    {
      label: t('nav.about'),
      items: [
        { label: t('nav.org'), href: '/about/organisation' },
        { label: t('nav.goals'), href: '/about/goals' },
        { label: t('nav.team'), href: '/about/team' },
        { label: t('nav.sponsors'), href: '/about/sponsors' },
      ],
    },
    {
      label: t('nav.literacy'),
      items: [
        { label: t('nav.definition'), href: '/literacy/definition' },
        { label: t('nav.causes'), href: '/literacy/causes' },
        { label: t('nav.consequences'), href: '/literacy/consequences' },
      ],
    },
    {
      label: t('nav.program'),
      items: [
        { label: t('nav.school'), href: '/program/school' },
        { label: t('nav.literacy'), href: '/program/literacy' },
        { label: t('nav.job'), href: '/program/job-training' },
      ],
    },
    {
      label: t('nav.projects'),
      items: [
        { label: t('nav.literacy'), href: '/projects/literacy' },
        { label: t('nav.other'), href: '/projects/other' },
      ],
    },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isVisible ? 'bg-white shadow-md border-b border-muted' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary rounded-lg group-hover:bg-accent transition-colors">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className={cn(
            "font-bold text-xl tracking-tight hidden md:block",
            isVisible ? "text-primary" : "text-white"
          )}>
            Likro & Lihtov
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <DropdownMenu key={item.label}>
              <DropdownMenuTrigger className={cn(
                "flex items-center gap-1 font-medium transition-colors hover:text-accent outline-none",
                isVisible ? "text-foreground" : "text-white drop-shadow-md"
              )}>
                {item.label} <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 p-2 bg-white border border-muted shadow-2xl rounded-xl z-[100]">
                {item.items.map((subItem) => (
                  <DropdownMenuItem key={subItem.href} asChild className="focus:bg-primary/5 cursor-pointer">
                    <Link to={subItem.href} className="w-full px-4 py-2.5 rounded-lg transition-colors flex items-center justify-between hover:text-primary">
                      <span className="font-medium">{subItem.label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Link
            to="/contact"
            className={cn(
              "font-medium transition-colors hover:text-accent",
              isVisible ? "text-foreground" : "text-white drop-shadow-md"
            )}
          >
            {t('nav.contact')}
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className={cn(
              "flex items-center gap-2 font-bold",
              isVisible ? "text-foreground" : "text-white hover:bg-white/10"
            )}
          >
            <Globe className="w-4 h-4" />
            <span>{i18n.language.toUpperCase()}</span>
          </Button>

          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 hidden sm:flex shadow-lg">
            <Link to="/donate">{t('nav.donate')}</Link>
          </Button>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className={isVisible ? "text-foreground" : "text-white"} />
            ) : (
              <Menu className={isVisible ? "text-foreground" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl lg:hidden border-t border-muted"
          >
            <div className="p-6 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.label} className="space-y-3">
                  <p className="font-bold text-primary border-b pb-1">{item.label}</p>
                  <div className="grid grid-cols-1 gap-2 pl-4">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.href}
                        to={subItem.href}
                        onClick={() => setIsOpen(false)}
                        className="text-muted-foreground hover:text-primary transition-colors py-1"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="font-bold text-primary"
              >
                {t('nav.contact')}
              </Link>
              <Button asChild className="bg-accent text-accent-foreground w-full py-6 text-lg">
                <Link to="/donate" onClick={() => setIsOpen(false)}>
                  {t('nav.donate')}
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;