import React, { useState } from 'react';
import { Gamepad2, X, Shield, ScrollText, AlertCircle, CheckCircle2, Youtube, ThumbsUp, ThumbsDown } from 'lucide-react';

const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const openModal = (type: 'privacy' | 'terms') => {
    setActiveModal(type);
    document.body.style.overflow = 'hidden'; 
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <footer className="bg-gray-950 border-t border-gray-900 pt-16 pb-8 relative z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-0 mb-12">
              
              {/* 1. Logo Section */}
              <div className="flex items-center space-x-2 self-start lg:self-center shrink-0">
                  <div className="bg-brand-yellow p-1.5 rounded-lg">
                    <Gamepad2 className="h-5 w-5 text-brand-dark" />
                  </div>
                  <span className="font-display font-bold text-xl text-white">
                    Emoji<span className="text-brand-yellow">IO</span>
                  </span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 w-full lg:w-auto lg:justify-end">
                  
                  {/* 2. Abone Ol Butonları (Emoji-İo & Nightblue-s) */}
                  <div className="flex flex-col gap-3 justify-center">
                     {/* Emoji-İo */}
                     <div className="flex items-center space-x-3 bg-gray-900/80 px-4 py-3 rounded-xl border border-gray-800 hover:border-red-600/30 transition-all cursor-pointer group w-full md:w-64 shadow-lg">
                        <div className="bg-red-600 p-2 rounded-full text-white shadow-lg shadow-red-600/20 group-hover:scale-110 transition-transform">
                          <Youtube size={18} fill="currentColor" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-white font-bold text-sm group-hover:text-red-400 transition-colors">Emoji-İo</span>
                          <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                            Abone Ol <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                          </span>
                        </div>
                     </div>

                     {/* Nightblue-s Entertainment */}
                     <div className="flex items-center space-x-3 bg-gray-900/80 px-4 py-3 rounded-xl border border-gray-800 hover:border-indigo-500/30 transition-all cursor-pointer group w-full md:w-64 shadow-lg">
                        <div className="bg-indigo-600 p-2 rounded-full text-white shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform">
                          <Youtube size={18} fill="currentColor" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-white font-bold text-sm group-hover:text-indigo-400 transition-colors">Nightblue-s Entertainment</span>
                          <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                            Abone Ol <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
                          </span>
                        </div>
                     </div>
                  </div>

                  {/* 3. YouTube Yorum Kısmı */}
                  <div className="flex flex-col w-full md:w-auto max-w-md bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-purple to-indigo-600 flex items-center justify-center shrink-0 border border-white/10 shadow-inner mt-0.5">
                            <span className="font-bold text-white text-xs">IO</span>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-[11px] font-bold text-white bg-gray-800 px-2 py-0.5 rounded-full border border-gray-700">@EmojiIO_Destek</span>
                                <span className="text-[10px] text-gray-500">Sabitlendi</span>
                            </div>
                            <p className="text-xs md:text-sm text-gray-300 leading-snug">Oyun hakkındaki düşüncelerinizi yorumlarda belirtmeyi unutmayın! 👋</p>
                            <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-1.5 group/like cursor-pointer"><ThumbsUp size={12} className="text-gray-500 group-hover/like:text-white transition-colors" /><span className="text-[10px] text-gray-500 group-hover/like:text-white">1.2B</span></div>
                                <div className="flex items-center group/dislike cursor-pointer"><ThumbsDown size={12} className="text-gray-500 group-hover/dislike:text-white transition-colors" /></div>
                            </div>
                        </div>
                      </div>
                  </div>
              </div>
          </div>
          
          {/* 4. Copyright ve Linkler */}
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-900 pt-8 text-sm text-gray-500">
              <p>&copy; 2025 Emoji IO. Tüm hakları saklıdır.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                  <button onClick={() => openModal('privacy')} className="hover:text-gray-300 transition-colors">Gizlilik Politikası</button>
                  <button onClick={() => openModal('terms')} className="hover:text-gray-300 transition-colors">Kullanım Şartları</button>
              </div>
          </div>
        </div>

        {/* Modal Logic (Aynı kaldı) */}
        {activeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" onClick={closeModal}></div>
            <div className="bg-gray-900 border border-gray-700 rounded-3xl w-full max-w-2xl relative z-10 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-fade-in-up">
              <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900 sticky top-0">
                <h3 className="text-xl md:text-2xl font-display font-bold text-white flex items-center gap-2">
                  {activeModal === 'privacy' ? <Shield className="text-brand-purple" /> : <ScrollText className="text-brand-purple" />}
                  {activeModal === 'privacy' ? 'Gizlilik Politikası' : 'Kullanım Şartları'}
                </h3>
                <button onClick={closeModal} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors"><X size={20} /></button>
              </div>
              <div className="p-6 overflow-y-auto custom-scrollbar">
                <div className="bg-gray-800/30 rounded-2xl p-1 border border-gray-700/30">
                  <div className="bg-brand-dark/80 rounded-xl p-6 md:p-8 border border-gray-800 text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
                      {activeModal === 'privacy' ? (
                          <div className="space-y-6 text-gray-300">
                              <p className="font-medium text-white text-lg">🔐 Emoji IO Gizlilik Politikası</p>
                              <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50">
                                  <ul className="space-y-3">
                                      <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" /><span>Kişisel verileriniz toplanmamaktadır.</span></li>
                                      <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" /><span>Oyun verileri cihazınızda saklanır.</span></li>
                                  </ul>
                              </div>
                          </div>
                      ) : (
                          <div className="space-y-6 text-gray-300">
                               <p className="font-medium text-white text-lg">📜 Kullanım Şartları</p>
                               <ul className="space-y-4">
                                  <li className="flex items-start gap-3 bg-gray-900/40 p-3 rounded-lg"><div className="w-2 h-2 mt-2 rounded-full bg-brand-purple shrink-0"></div><span>Tüm hakları Emoji IO ve Nightblue-s Entertainment'a aittir.</span></li>
                                  <li className="flex items-start gap-3 bg-gray-900/40 p-3 rounded-lg"><div className="w-2 h-2 mt-2 rounded-full bg-brand-purple shrink-0"></div><span>Kopyalanması yasaktır.</span></li>
                              </ul>
                          </div>
                      )}
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gray-800 bg-gray-900 flex justify-end">
                <button onClick={closeModal} className="px-8 py-3 bg-white text-brand-dark rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg">Kapat</button>
              </div>
            </div>
          </div>
        )}
      </footer>
    </>
  );
};
export default Footer;