import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { BookOpen, Users, Globe, ArrowRight, CheckCircle, Quote } from 'lucide-react';

const Home = () => {
  const { t } = useTranslation();

  const stats = [
    { label: t('home.stats.members'), value: '50+' },
    { label: t('home.stats.students'), value: '2500+' },
    { label: t('home.stats.programs'), value: '12' },
    { label: t('home.stats.countries'), value: '5+' },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/daf76aaa-a5fa-477d-966c-f3475236ea05/1779952351762_image.png"
            alt="African Humanitarian Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-lg"
          >
            {t('home.heroTitle')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/95 mb-10 max-w-3xl mx-auto drop-shadow-md"
          >
            {t('home.heroSubtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 py-7 text-xl rounded-full shadow-xl transition-all hover:scale-105 active:scale-95">
              <Link to="/donate">{t('nav.donate')}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white/20 px-10 py-7 text-xl rounded-full backdrop-blur-sm shadow-xl transition-all hover:scale-105 active:scale-95">
              <Link to="/about/organisation">{t('home.learnMore')}</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full font-bold text-sm">
                <BookOpen className="w-4 h-4" />
                <span>Likro & Lihtov Mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                {t('home.missionTitle')}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('home.missionDesc')}
              </p>
              <ul className="space-y-4">
                {[
                  'Promote literacy across all age groups',
                  'Support vocational training for youth empowerment',
                  'Foster inclusive communities and diversity',
                  'Provide resources for sustainable local development'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=800&fit=crop"
                alt="Impact Illustration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Featured Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We offer diverse programs tailored to meet the needs of our community, focusing on education and practical skills.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t('nav.school'),
                desc: 'Providing essential educational support to children from underprivileged backgrounds.',
                icon: BookOpen,
                image: 'https://images.unsplash.com/photo-1427504494785-405a60a7ee64?w=600&h=400&fit=crop'
              },
              {
                title: t('nav.literacy'),
                desc: 'Adult literacy programs designed to improve reading, writing, and digital skills.',
                icon: Globe,
                image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop'
              },
              {
                title: t('nav.job'),
                desc: 'Practical vocational training to help young adults enter the workforce with confidence.',
                icon: Users,
                image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop'
              }
            ].map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors" />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <program.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{program.title}</h3>
                  <p className="text-muted-foreground mb-6">{program.desc}</p>
                  <Link to={`/program/${program.title.toLowerCase().replace(' ', '-')}`} className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Latest Projects</h2>
              <p className="text-muted-foreground">Discover how we are making a difference on the ground with our recent initiatives and community projects.</p>
            </div>
            <Button variant="outline" asChild className="rounded-full">
              <Link to="/projects/literacy">View All Projects</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group rounded-3xl overflow-hidden aspect-video shadow-xl"
            >
              <img src="https://images.unsplash.com/photo-1577993886730-cac3f26a0e2d?w=1200&h=600&fit=crop" alt="Project 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">Literacy</span>
                <h3 className="text-2xl font-bold mb-2">Brussels Literacy Drive 2024</h3>
                <p className="text-white/80 max-w-md">Expanding our reach in Evere with new community reading rooms and digital workshops.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group rounded-3xl overflow-hidden aspect-video shadow-xl"
            >
              <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=600&fit=crop" alt="Project 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">Support</span>
                <h3 className="text-2xl font-bold mb-2">Vocational Excellence Center</h3>
                <p className="text-white/80 max-w-md">Launching our new training hub for technical skills and entrepreneurship mentorship.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Voices of Change</h2>
            <p className="text-muted-foreground">Hear from the people whose lives have been transformed through our programs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                text: "The literacy program gave me the confidence to apply for jobs I never thought I could do. It changed my life.",
                author: "Marie Dubois",
                role: "Program Participant"
              },
              {
                text: "Supporting Likro & Lihtov has been one of the most rewarding experiences. Their transparency and impact are unmatched.",
                author: "Jean-Pierre L.",
                role: "Donor & Supporter"
              },
              {
                text: "As a volunteer, I've seen firsthand the dedication this team has for every single person who walks through the door.",
                author: "Sarah Ahmed",
                role: "Volunteer Teacher"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg relative"
              >
                <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/5" />
                <p className="text-lg italic text-foreground/80 mb-8 relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center font-bold text-accent">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to Make a Difference?</h2>
              <p className="text-xl text-white/80 mb-10">Join our community of supporters and help us reach even more people in need of education and literacy support.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-lg rounded-full">
                  <Link to="/donate">{t('nav.donate')}</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full">
                  <Link to="/contact">Volunteer With Us</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;