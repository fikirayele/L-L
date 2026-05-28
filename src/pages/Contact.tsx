import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

const Contact = () => {
  const { t } = useTranslation();
  const [message, setMessage] = useState('');
  const [isHuman, setIsHuman] = useState(false);
  const maxChars = 1200;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isHuman) {
      toast.error('Please verify that you are human.');
      return;
    }

    toast.success('Thank you for your message! We will get back to you soon.');
    setMessage('');
    setIsHuman(false);
    (e.target as HTMLFormElement).reset();
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.address'),
      value: `Rue Edouard Dekoster 53\n1140 Evere, Brussels, Belgium`,
    },
    {
      icon: Mail,
      title: t('contact.email'),
      value: 'contact@likrolihtov.com',
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      value: '+32 497 15 36 36',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-2xl">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-white p-12 lg:p-16 flex flex-col justify-center"
          >
            <div className="space-y-8">

              <div>
                <p className="text-accent font-bold text-sm tracking-widest uppercase mb-4">
                  GET IN TOUCH
                </p>
                <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                  We'd Love to Hear From You
                </h1>
              </div>

              <p className="text-slate-300 text-lg leading-relaxed">
                Have questions about our initiatives? Want to join our language instruction classes or propose a project? Reach out today.
              </p>

              <div className="space-y-6 pt-8">
                {contactInfo.map((info, i) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="p-3 bg-accent rounded-lg flex-shrink-0 mt-1">
                        <Icon className="w-6 h-6 text-slate-900" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1 uppercase text-sm">
                          {info.title}
                        </h3>
                        <p className="text-slate-300 whitespace-pre-line text-sm leading-relaxed">
                          {info.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-12 lg:p-16 flex flex-col justify-center"
          >
            <div className="space-y-8">

              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-slate-600">
                  Complete the form and our team will respond shortly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900">
                    Full Name
                  </label>
                  <Input
                    required
                    placeholder=" your full name "
                    className="h-12 px-4 text-base bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-lg"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900">
                    Email
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="email address "
                    className="h-12 px-4 text-base bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-lg"
                  />
                </div>

                {/* Subject - FIXED */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900">
                    Subject
                  </label>

                  <Select>
                    <SelectTrigger className="h-12 px-4 text-base bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-lg flex items-center w-full">
                      <SelectValue placeholder="Select subject..." />
                    </SelectTrigger>

                    <SelectContent className="z-[9999] bg-white">
                      <SelectItem value="inquiry">General Inquiry</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                      <SelectItem value="donation">Donation Query</SelectItem>
                      <SelectItem value="volunteer">Volunteer Interest</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold text-slate-900">
                      Message
                    </label>

                    <span className={`text-xs font-medium ${
                      message.length > maxChars * 0.9 ? 'text-red-600' : 'text-slate-500'
                    }`}>
                      {message.length} / {maxChars}
                    </span>
                  </div>

                  <Textarea
                    required
                    placeholder="How can we collaborate?"
                    className="min-h-[150px] bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-lg resize-none p-4 text-base"
                    maxLength={maxChars}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {/* Checkbox */}
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <Checkbox
                    id="human"
                    checked={isHuman}
                    onCheckedChange={(checked) => setIsHuman(checked as boolean)}
                  />
                  <label
                    htmlFor="human"
                    className="text-sm font-medium text-slate-700 cursor-pointer"
                  >
                    I am human
                  </label>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 bg-slate-900 text-white hover:bg-slate-800 text-base rounded-lg font-semibold flex gap-2 justify-center"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </Button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;