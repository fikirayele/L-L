import React from 'react';
import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Target,
  Users,
  Award,
  HelpCircle,
  AlertCircle,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Globe,
  Lightbulb,
  AlertTriangle,
  Star,
} from 'lucide-react';

const ContentPage = () => {
  const { category, subpage } = useParams();
  const { t } = useTranslation();

  const getIcon = () => {
    if (category === 'about') {
      if (subpage === 'organisation') return Globe;
      if (subpage === 'goals') return Target;
      if (subpage === 'team') return Users;
      if (subpage === 'sponsors') return Star;
      return Award;
    }

    if (category === 'literacy') {
      if (subpage === 'definition') return BookOpen;
      if (subpage === 'causes') return HelpCircle;
      if (subpage === 'consequences') return AlertTriangle;
      return AlertCircle;
    }

    if (category === 'program') {
      if (subpage === 'school') return GraduationCap;
      if (subpage === 'literacy') return BookOpen;
      if (subpage === 'job') return Briefcase;
      return TrendingUp;
    }

    return TrendingUp;
  };

  const Icon = getIcon();
  const title = t(`nav.${subpage?.replace('-', '') || category}`);

  const isLiteracy = category === 'literacy';
  const isAbout = category === 'about';
  const isProgram = category === 'program';
  const isProject = category === 'projects';

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-10"
        >

          {/* HEADER */}
          <div className="flex items-center gap-5 text-primary">
            <div className="p-4 bg-primary/10 rounded-2xl">
              <Icon className="w-10 h-10" />
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-accent">
                {category}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold">
                {title}
              </h1>
            </div>
          </div>

          {/* INTRO */}
          <div className="bg-white p-8 rounded-3xl shadow border">
            <p className="text-lg text-slate-700 leading-relaxed">
              Likro & Lihtov ASBL works to empower African women through literacy,
              education, and job training programs that transform lives and communities.
            </p>
          </div>

          {/* ===================== ABOUT ===================== */}

          {isAbout && subpage === 'organisation' && (
            <div className="bg-white p-8 rounded-3xl shadow space-y-4">
              <h2 className="text-2xl font-bold text-primary">Organisation</h2>
              <p>
                Likro & Lihtov is a literacy school for women in the Democratic Republic of Congo,
                with centers in Barumbu and Matete. We provide free education to help women read,
                write, and build independence.
              </p>

              <img
                src="/img1.jpg"
                className="rounded-2xl mt-6 w-full h-80 object-cover"
              />
            </div>
          )}

          {isAbout && subpage === 'goals' && (
            <div className="grid md:grid-cols-2 gap-6">

              {[
                "Reduce illiteracy among African women",
                "Empower women through education",
                "Support economic independence",
                "Strengthen community development",
              ].map((g, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow border">
                  <Target className="text-primary mb-3" />
                  <p className="font-medium">{g}</p>
                </div>
              ))}
            </div>
          )}

          {isAbout && subpage === 'team' && (
            <div className="grid md:grid-cols-3 gap-6">

              {[
                {
                  name: "Program Director",
                  role: "Leadership & Strategy",
                  img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
                },
                {
                  name: "Literacy Teacher",
                  role: "Education Trainer",
                  img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600",
                },
                {
                  name: "Field Coordinator",
                  role: "Community Outreach",
                  img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
                },
              ].map((t, i) => (
                <div key={i} className="bg-white rounded-2xl shadow overflow-hidden">
                  <img src={t.img} className="h-56 w-full object-cover" />
                  <div className="p-4 text-center">
                    <h3 className="font-bold">{t.name}</h3>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              ))}

            </div>
          )}

          {isAbout && subpage === 'sponsors' && (
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Sponsors</h2>
              <p>
                Our sponsors support African women education programs through donations,
                training support, and infrastructure development.
              </p>
            </div>
          )}

          {/* ===================== LITERACY ===================== */}

          {isLiteracy && subpage === 'definition' && (
            <div className="grid md:grid-cols-2 gap-6">

              {[
                {
                  title: "Illiterate",
                  desc: "A person who cannot read or write.",
                },
                {
                  title: "Illiteracy",
                  desc: "The state of being unable to read and write.",
                },
                {
                  title: "Unlettered",
                  desc: "Has basic knowledge but lacks independence.",
                },
                {
                  title: "Literacy",
                  desc: "Learning to read, write and understand daily life.",
                },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow border">
                  <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}

            </div>
          )}

          {isLiteracy && subpage === 'causes' && (
            <div className="bg-white p-8 rounded-2xl shadow space-y-4">
              <h2 className="text-xl font-bold">Causes of Illiteracy</h2>

              <ul className="list-disc pl-6 space-y-2">
                <li>Low income and poverty</li>
                <li>Lack of access to schools</li>
                <li>School dropout</li>
                <li>Limited reading practice</li>
              </ul>
            </div>
          )}

          {isLiteracy && subpage === 'consequences' && (
            <div className="bg-red-50 p-8 rounded-2xl border">
              <h2 className="text-xl font-bold text-red-700 mb-4">
                Consequences of Illiteracy
              </h2>

              <ul className="list-disc pl-6 space-y-2">
                <li>Unemployment</li>
                <li>Financial instability</li>
                <li>Social isolation</li>
                <li>Low economic participation</li>
              </ul>
            </div>
          )}

          {/* ===================== PROGRAM ===================== */}

          {isProgram && subpage === 'school' && (
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-xl font-bold mb-4">School Program</h2>
              <img src="/img1.jpg" className="rounded-2xl mb-4" />
              <p>Basic education for children and women focusing on literacy and numeracy.</p>
            </div>
          )}

          {isProgram && subpage === 'literacy' && (
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-xl font-bold mb-4">Literacy Program</h2>
              <p>Adult literacy training designed for African women empowerment.</p>
            </div>
          )}

          {isProgram && subpage === 'job' && (
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-xl font-bold mb-4">Job Training</h2>
              <p>
                Vocational training, entrepreneurship skills, and job readiness programs
                for women.
              </p>
            </div>
          )}

          {/* ===================== FALLBACK ===================== */}

          {!(
            isAbout ||
            isLiteracy ||
            isProgram ||
            isProject
          ) && (
            <div className="bg-white p-10 rounded-2xl shadow text-center">
              <h2 className="text-xl font-bold mb-2">Content Coming Soon</h2>
              <p className="text-slate-500">
                We are currently preparing this section. Please check back later.
              </p>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};

export default ContentPage;