import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Monitor, Smartphone, ShoppingCart, ExternalLink, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { allProducts } from '../data/templates';

import DatingDemo from '../components/demos/DatingDemo';
import EcommerceDemo from '../components/demos/EcommerceDemo';
import SaaSDashboardDemo from '../components/demos/SaaSDashboardDemo';
import CorporateDemo from '../components/demos/CorporateDemo';

export default function TemplateDemo() {
  const { slug } = useParams<{ slug: string }>();
  const product = allProducts.find((item) => item.slug === slug);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-24">
        <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl text-center">
          <h1 className="text-3xl font-bold mb-4 text-slate-900">Demo bulunamadı</h1>
          <p className="text-slate-600 mb-6">Aradığınız demo şu anda mevcut değil. Lütfen ana sayfaya dönerek başka bir şablon seçin.</p>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition">
            <ArrowLeft size={16} /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  // Determine if it's naturally a mobile app template
  const isMobileAppCategory = product.templateType.startsWith('mobile_') || product.templateType === 'flutter_app' || product.templateType === 'fintech' || product.templateType === 'dating';
  // Force mobile view if mobile-only by category
  const viewDevice = (isMobileAppCategory && device === 'desktop' && product.templateType !== 'dating') ? 'mobile' : device;

  const renderDemo = () => {
    switch (product.templateType) {
      case 'dating':
      case 'mobile_dating':
        return <DatingDemo product={product} />;
      case 'letgo':
      case 'sahibinden':
      case 'ecommerce_system':
      case 'mobile_ecommerce':
        return <EcommerceDemo product={product} />;
      case 'saas':
      case 'ai_script':
      case 'automation':
      case 'bot':
      case 'integration':
        return <SaaSDashboardDemo product={product} />;
      default:
        return <CorporateDemo product={product} />;
    }
  };

  return (
    <div className="h-screen w-full flex flex-col bg-slate-900 overflow-hidden font-sans">
      <Helmet>
        <title>{`${product.title} - Canlı Demo Ön İzleme`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      {/* Demo Top Bar */}
      <header className="h-16 shrink-0 bg-[#1a1a1a] border-b border-[#333] flex items-center justify-between px-4 sm:px-6 relative z-10 text-white">
        <div className="flex items-center gap-4">
          <Link 
            to="/" 
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
            title="Markete Dön"
          >
            <ArrowLeft size={18} />
          </Link>
          <div className="hidden sm:block">
            <h1 className="font-bold text-sm truncate max-w-xs">{product.title}</h1>
            <p className="text-xs text-slate-400 capitalize">{product.category} Kategorisi</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 bg-black/40 rounded-full p-1 border border-white/10">
          <button
            onClick={() => setDevice('desktop')}
            className={`p-2 rounded-full transition-colors flex items-center justify-center ${
              viewDevice === 'desktop' ? 'bg-[#ff4d29] text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            title="Masaüstü Görünümü"
            disabled={isMobileAppCategory && product.templateType !== 'dating'}
          >
            <Monitor size={18} />
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`p-2 rounded-full transition-colors flex items-center justify-center ${
              viewDevice === 'mobile' ? 'bg-[#ff4d29] text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            title="Mobil Görünümü"
          >
            <Smartphone size={18} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-xs text-slate-400">Proje Bedeli</span>
            <span className="font-bold text-[#ff4d29]">{product.price}</span>
          </div>
          <a
            href="https://wa.me/905555555555" // Placeholder for purchase/contact process
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#ff4d29] hover:bg-[#e63e1c] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-colors shadow-[0_0_15px_rgba(255,77,41,0.3)]"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Satın Al</span>
          </a>
        </div>
      </header>

      {/* Demo Viewport Area */}
      <main className="flex-1 overflow-hidden relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-slate-950 flex justify-center items-center p-4 sm:p-8">
        
        {/* Placeholder overlay for fun */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10 z-20 shadow-xl max-w-sm w-full pointer-events-none opacity-0 animate-[fadeOut_3s_ease-out_forwards]">
          <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
          <span className="text-xs text-slate-200 truncate flex-1 text-center">
            Etkileşimli demo ortamı başarıyla yüklendi.
          </span>
        </div>

        <div 
          className={`relative transition-all duration-500 ease-in-out flex flex-col overflow-hidden bg-white shadow-2xl ${
            viewDevice === 'mobile'
              ? 'w-[375px] h-[812px] rounded-[3rem] border-[14px] border-slate-800 ring-4 ring-white/10' 
              : 'w-full max-w-7xl h-full rounded-tr-xl rounded-tl-xl border border-slate-700'
          }`}
        >
          {viewDevice === 'desktop' && (
            <div className="h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-2 shrink-0">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              </div>
              <div className="mx-auto flex-1 max-w-md bg-white border border-slate-200 rounded-md h-6 flex items-center px-3 gap-2">
                <ShieldCheck size={12} className="text-slate-400" />
                <span className="text-[10px] text-slate-500 font-mono select-none">https://demo.projeniz.com/{product.slug}</span>
              </div>
            </div>
          )}

          {/* DYNAMIC DEMO RENDER */}
          <div className="flex-1 w-full h-full relative">
            {renderDemo()}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeOut {
          0% { opacity: 1; transform: translate(-50%, -10px); }
          10% { opacity: 1; transform: translate(-50%, 0); }
          80% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, -10px); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
}
