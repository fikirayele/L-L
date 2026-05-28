import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Facebook, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-accent rounded-lg">
              <Heart className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">
              Likro & Lihtov
            </span>
          </div>

          <p className="text-primary-foreground/80 leading-relaxed">
            Empowering individuals and communities through education, literacy, and sustainable development.
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/fikr.ayele.14"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* About */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-accent">
            {t('nav.about')}
          </h4>
          <ul className="space-y-4 text-primary-foreground/80">
            <li><Link to="/about/organisation" className="hover:text-white transition-colors">{t('nav.org')}</Link></li>
            <li><Link to="/about/goals" className="hover:text-white transition-colors">{t('nav.goals')}</Link></li>
            <li><Link to="/about/team" className="hover:text-white transition-colors">{t('nav.team')}</Link></li>
            <li><Link to="/about/sponsors" className="hover:text-white transition-colors">{t('nav.sponsors')}</Link></li>
          </ul>
        </div>

        {/* Program */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-accent">
            {t('nav.program')}
          </h4>
          <ul className="space-y-4 text-primary-foreground/80">
            <li><Link to="/program/school" className="hover:text-white transition-colors">{t('nav.school')}</Link></li>
            <li><Link to="/program/literacy" className="hover:text-white transition-colors">{t('nav.literacy')}</Link></li>
            <li><Link to="/program/job-training" className="hover:text-white transition-colors">{t('nav.job')}</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-accent">
            Contact
          </h4>
          <ul className="space-y-4 text-primary-foreground/80">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <span>Rue Edouard Dekoster 53, 1140 Evere, Brussels</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-accent shrink-0" />
              <span>+32 497 15 36 36</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-accent shrink-0" />
              <span>contact@likrolihtov.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-primary-foreground/60 text-sm">
        <p>© {new Date().getFullYear()} Likro & Lihtov ASBL. All rights reserved.</p>

        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;