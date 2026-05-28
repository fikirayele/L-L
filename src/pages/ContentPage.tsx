import React from 'react';
import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Target, Users, Award, HelpCircle, AlertCircle, TrendingUp, Briefcase, GraduationCap, Globe } from 'lucide-react';

const ContentPage = () => {
  const { category, subpage } = useParams();
  const { t } = useTranslation();

  // Map icons based on category/subpage
  const getIcon = () => {
    if (category === 'about') {
      if (subpage === 'organisation') return Globe;
      if (subpage === 'goals') return Target;
      if (subpage === 'team') return Users;
      return Award;
    }
    if (category === 'literacy') {
      if (subpage === 'definition') return BookOpen;
      if (subpage === 'causes') return HelpCircle;
      return AlertCircle;
    }
    if (category === 'program') {
      if (subpage === 'school') return GraduationCap;
      if (subpage === 'literacy') return BookOpen;
      return Briefcase;
    }
    return TrendingUp;
  };

  const Icon = getIcon();

  const title = t(`nav.${subpage?.replace('-', '') || category}`);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4 text-primary">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-accent">{category}</p>
              <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="text-xl text-foreground font-medium italic border-l-4 border-accent pl-6 py-2 bg-muted/20 rounded-r-lg">
              Likro & Lihtov ASBL is committed to excellence and transparency in all our initiatives related to {title}.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-muted">
                <h3 className="text-2xl font-bold text-primary mb-4">Core Principles</h3>
                <p>We believe that access to quality information and support is a fundamental right. Our approach is community-driven and results-oriented.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-muted">
                <h3 className="text-2xl font-bold text-primary mb-4">Key Objectives</h3>
                <p>Our work in {title} aims to create sustainable impact through education, empowerment, and strategic partnerships.</p>
              </div>
            </div>

            <div className="mt-12 space-y-6">
              <h2 className="text-3xl font-bold text-primary">Understanding {title}</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl my-12 relative group">
                <img 
                  src={category === 'literacy' ? 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/d97d9585-5703-4fcc-9512-c5c8b465a716/hero-image-40cb6753-1779951925867.webp' : 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/d97d9585-5703-4fcc-9512-c5c8b465a716/impact-image-8c83063a-1779951925813.webp'} 
                  alt={title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
              </div>

              <h2 className="text-3xl font-bold text-primary">Our Strategy</h2>
              <p>
                To achieve our goals, we implement a multi-faceted strategy that involves local stakeholders, international expertise, and a deep understanding of the challenges at hand.
              </p>
              <ul className="list-disc pl-6 space-y-4 marker:text-accent">
                <li>Collaborative research and data-driven planning</li>
                <li>Strategic resource allocation and monitoring</li>
                <li>Community engagement and advocacy</li>
                <li>Continuous evaluation and adaptation of programs</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContentPage;