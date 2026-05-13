import React from 'react';
import { TemplateProduct } from '../../data/templates';

export default function CorporateDemo({ product }: { product: TemplateProduct }) {
  return (
    <div className="w-full h-full bg-white font-sans overflow-y-auto custom-scrollbar">
      {/* Navbar */}
      <nav className="h-20 border-b flex items-center justify-between px-8 bg-white sticky top-0 z-20">
        <div className="text-2xl font-black tracking-tighter uppercase">{product.title.split(' ')[0]}</div>
        <div className="hidden md:flex gap-8 text-sm font-semibold">
          <a href="#" className="hover:text-blue-600 transition-colors">ANASAYFA</a>
          <a href="#" className="hover:text-blue-600 transition-colors">KURUMSAL</a>
          <a href="#" className="hover:text-blue-600 transition-colors">HİZMETLER</a>
          <a href="#" className="hover:text-blue-600 transition-colors">İLETİŞİM</a>
        </div>
        <button className="bg-black text-white px-6 py-2.5 rounded-none font-bold hover:bg-slate-800 transition-colors">
          TEKLİF AL
        </button>
      </nav>

      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center overflow-hidden bg-slate-900">
        <img src={product.image} className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" alt="Hero" />
        <div className="relative z-10 max-w-4xl px-4 flex flex-col items-center">
          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 mb-6 rounded-full mx-auto inline-block tracking-widest">{product.category.toUpperCase()} ÇÖZÜMLERİ</span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight shadow-xl">
            {product.title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl font-light">
             {product.description}
          </p>
          <div className="flex gap-4">
             <button className="bg-white text-black px-8 py-4 font-bold rounded hover:bg-slate-100 transition shadow-lg">BİZE ULAŞIN</button>
             <button className="border-2 border-white text-white px-8 py-4 font-bold rounded hover:bg-white hover:text-black transition shadow-lg">DETAYLI BİLGİ</button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
          {[
            { t: 'Yüksek Performans', d: 'En son teknolojiler ile geliştirilmiş, ultra hızlı altyapı.' },
            { t: 'Mobil Uyumlu (Responsive)', d: 'Tüm cihazlarda kusursuz çalışan, esnek ve modern tasarım.' },
            { t: 'SEO Optimizasyonu', d: 'Arama motorlarında üst sıralara çıkmanız için %100 uyumlu.' }
          ].map((feat, i) => (
            <div key={i} className="flex flex-col gap-4 group">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-black text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">{i+1}</div>
              <h3 className="text-2xl font-bold">{feat.t}</h3>
              <p className="text-slate-600 leading-relaxed">{feat.d}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer minimal */}
      <footer className="bg-slate-900 text-white py-12 text-center">
        <div className="font-black text-2xl mb-4">{product.title.split(' ')[0]}</div>
        <p className="text-slate-400 text-sm">© 2026 Tüm Hakları Saklıdır.</p>
      </footer>
    </div>
  );
}
