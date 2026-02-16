import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, ExternalLink, Copy, Check, X } from 'lucide-react';
import resumeData from '../../data/resume.json';

const ContactModal = ({ isOpen, onClose }) => {
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const [copiedPhone, setCopiedPhone] = React.useState(false);

  const { email, phone } = resumeData.profile.contact;
  const name = resumeData.profile.name;

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleGmailClick = () => {
    const subject = encodeURIComponent("Contact from Portfolio");
    const body = encodeURIComponent(`Hi ${name},\n\n`);
    const to = encodeURIComponent(`${name} <${email}>`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Minimalist Backdrop */}
          <div 
            className="fixed inset-0 z-[100] bg-white/10 backdrop-blur-[2px]" 
            onClick={onClose} 
          />

          {/* Minimalist "Relatable" Card - Positioned Above the Button */}
          <motion.div
            initial={{ 
              opacity: 0, 
              scale: 0.95,
              y: 10,
              filter: 'blur(4px)'
            }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              filter: 'blur(0px)'
            }}
            exit={{ 
              opacity: 0, 
              scale: 0.95,
              y: 10,
              filter: 'blur(4px)'
            }}
            transition={{ 
              type: "spring", 
              damping: 30, 
              stiffness: 500,
              mass: 0.8
            }}
            className="fixed z-[101] 
                       top-16 md:top-20 
                       right-4 md:right-12
                       w-[calc(100%-2rem)] md:w-80
                       bg-white/95 backdrop-blur-3xl
                       rounded-[2.5rem] border border-gray-200/60
                       shadow-[0_25px_60px_rgba(0,0,0,0.1)]
                       p-7 text-gray-900"
          >
            {/* Design Element: Top Accent Bar */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gray-100 rounded-full mt-3" />

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#a3e635] rounded-full" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Get in touch</span>
                </div>
                <button 
                    onClick={onClose}
                    className="p-1 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
                >
                    <X size={16} />
                </button>
            </div>

            <div className="space-y-4">
              {/* Email Row - Light Theme */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-gray-400 ml-4 uppercase">Email</span>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-[#a3e635]/30 transition-all">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail size={16} className="text-black" />
                    <span className="text-sm font-semibold text-gray-700 truncate">{email}</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(email, 'email')}
                    className="shrink-0 p-2 hover:bg-white rounded-xl shadow-sm transition-all"
                  >
                    {copiedEmail ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-gray-400" />}
                  </button>
                </div>
              </div>

              {/* Phone Row - Light Theme */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-gray-400 ml-4 uppercase">Phone</span>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-[#a3e635]/30 transition-all">
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="text-black" />
                    <span className="text-sm font-semibold text-gray-700">{phone}</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(phone, 'phone')}
                    className="shrink-0 p-2 hover:bg-white rounded-xl shadow-sm transition-all"
                  >
                    {copiedPhone ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Primary Action - Lime Green Matched to Website */}
            <div className="mt-8">
              <button 
                onClick={handleGmailClick}
                className="w-full bg-[#a3e635] text-black py-4.5 p-4 rounded-2xl font-black text-sm
                           flex items-center justify-center gap-2.5 hover:bg-black hover:text-white transition-all duration-300
                           active:scale-95 shadow-[0_12px_24px_rgba(163,230,53,0.2)]"
              >
                <ExternalLink size={18} strokeWidth={2.5} />
                START GMAIL
              </button>
            </div>

            <p className="text-[10px] text-center text-gray-300 font-medium mt-6 uppercase tracking-widest">
                Always responding
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
