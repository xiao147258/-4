import React, { useState } from 'react';
import { Mail, ShieldAlert, Check, Copy } from 'lucide-react';
import { Language } from '../types';
import { TEXT_CONTENT, EMAIL } from '../constants';

interface MaintenanceCardProps {
  lang: Language;
}

const MaintenanceCard: React.FC<MaintenanceCardProps> = ({ lang }) => {
  const content = TEXT_CONTENT[lang];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative z-10 max-w-lg w-full mx-4 animate-fade-in">
      {/* Glassmorphism Card */}
      <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Top Decorative Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>

        <div className="p-8 md:p-10 flex flex-col items-center text-center">
          
          {/* Icon */}
          <div className="mb-6 p-4 bg-blue-500/10 rounded-full border border-blue-500/20">
            <ShieldAlert className="w-12 h-12 text-blue-400" />
          </div>

          {/* Label */}
          <span className="mb-3 px-3 py-1 bg-slate-700/50 border border-slate-600 rounded-full text-xs font-semibold text-slate-300 tracking-wider uppercase">
            {content.label}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            {content.title}
          </h1>

          {/* Description */}
          <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-sm mx-auto">
            {content.subtitle}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-slate-700/50 mb-8"></div>

          {/* Contact Section */}
          <div className="w-full">
            <p className="text-sm text-slate-500 font-medium mb-3 uppercase tracking-wider">
              {content.contactLabel}
            </p>
            
            <button
              onClick={handleCopyEmail}
              className="group w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900/80 border border-slate-700 hover:border-blue-500/50 rounded-xl transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
                </div>
                <span className="text-slate-200 font-mono text-lg">{EMAIL}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className={`text-xs ${copied ? 'text-green-400' : 'text-slate-500'} transition-colors`}>
                  {copied ? content.copySuccess : ''}
                </span>
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-900/40 p-4 text-center border-t border-slate-700/30">
          <p className="text-xs text-slate-600 font-medium">
            {content.footer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceCard;