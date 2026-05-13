import React from 'react';
import { Heart, X, MessageCircle, User, Zap } from 'lucide-react';
import { TemplateProduct } from '../../data/templates';

export default function DatingDemo({ product }: { product: TemplateProduct }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-pink-50/50 p-4 font-sans">
      <div className="w-full max-w-md bg-white border border-pink-100 rounded-[2.5rem] shadow-xl overflow-hidden flex flex-col h-[700px] max-h-full">
        {/* Header */}
        <div className="p-4 border-b border-pink-50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-pink-600 font-bold text-xl">
            <Zap className="fill-pink-600" />
            <span className="truncate max-w-[200px]" title={product.title}>{product.title.split(' ')[0]} Match</span>
          </div>
          <div className="flex gap-4 text-slate-400">
            <MessageCircle className="hover:text-pink-500 cursor-pointer transition-colors" />
            <User className="hover:text-pink-500 cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Main Swipe Area */}
        <div className="flex-1 p-4 flex flex-col items-center relative overflow-hidden">
          <div className="w-full h-[500px] rounded-3xl overflow-hidden relative shadow-md bg-slate-100 flex-shrink-0">
            <img 
              src={product.image || "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80"} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 p-6 w-full text-white pointer-events-none">
              <h2 className="text-3xl font-bold flex items-center gap-2">
                Aylin, 24 <span className="w-3 h-3 rounded-full bg-green-400" />
              </h2>
              <p className="opacity-90 flex items-center gap-2 mt-1">
                📍 5 km uzakta
              </p>
              <p className="mt-3 text-sm opacity-80 line-clamp-2">
                Yazılım geliştirici, kahve tutkunu ve seyahat etmeyi çok sever. AI startup'ında çalışıyor.
              </p>
              <div className="flex gap-2 mt-3 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold">Tasarım</span>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold">Kahve</span>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold">Müzik</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 pt-0 flex justify-center gap-6">
          <button className="w-16 h-16 rounded-full bg-white border-2 border-red-200 text-red-500 flex items-center justify-center hover:bg-red-50 hover:scale-110 transition-all shadow-sm">
            <X size={32} />
          </button>
          <button className="w-16 h-16 rounded-full bg-white border-2 border-green-200 text-green-500 flex items-center justify-center hover:bg-green-50 hover:scale-110 transition-all shadow-sm">
            <Heart size={28} className="fill-green-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
