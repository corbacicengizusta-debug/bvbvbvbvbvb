import React from 'react';
import { Search, ShoppingCart, User, Menu, Star, MapPin } from 'lucide-react';
import { TemplateProduct } from '../../data/templates';

const DUMMY_PRODUCTS = [
  { price: "₺180", title: "Vintage Deri Ceket", location: "Kadıköy, İstanbul" },
  { price: "₺4.500", title: "iPhone 11 128GB Temiz", location: "Çankaya, Ankara" },
  { price: "₺350", title: "Ahşap Kitaplık", location: "Bornova, İzmir" },
  { price: "₺1.200", title: "Dağ Bisikleti", location: "Nilüfer, Bursa" },
  { price: "₺850", title: "Ofis Çalışma Koltuğu", location: "Şişli, İstanbul" },
  { price: "₺45", title: "Klasik Dünya Romanları", location: "Merkez, Antalya" },
];

export default function EcommerceDemo({ product }: { product: TemplateProduct }) {
  return (
    <div className="w-full h-full bg-slate-50 flex flex-col font-sans overflow-y-auto custom-scrollbar">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 px-4 sm:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Menu className="sm:hidden text-slate-600" />
          <div className="text-blue-600 font-extrabold text-2xl tracking-tight flex items-center gap-2 truncate" title={product.title}>
            <ShoppingCart /> 
            <span className="hidden sm:inline">PazarYeri</span>
          </div>
        </div>
        
        <div className="hidden sm:flex flex-1 max-w-2xl mx-8 relative">
          <input 
            type="text" 
            placeholder="İlan ya da ürün ara..." 
            className="w-full bg-slate-100 border border-slate-200 rounded-lg py-2.5 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="absolute right-0 top-0 h-full px-4 text-slate-400 hover:text-blue-600 flex items-center justify-center bg-slate-200/50 rounded-r-lg">
            <Search size={20} />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <button className="hidden sm:flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium">
            <User size={20} /> Giriş Yap
          </button>
          <button className="bg-blue-600 text-white rounded-lg px-4 sm:px-6 py-2.5 font-bold hover:bg-blue-700 transition-colors shadow-sm text-sm sm:text-base">
            + İlan Ver
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
        {/* Banner */}
        <div className="w-full h-48 md:h-64 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 mb-8 overflow-hidden relative shadow-md">
          <img src={product.image} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30" alt="Banner" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 text-white">
            <h1 className="text-3xl md:text-5xl font-black mb-2">{product.title.split(' ')[0]} Premium İlanlar</h1>
            <p className="text-blue-100 max-w-lg">Aradığınız her şey burada. Güvenli alışveriş ve hızlı kargo seçenekleriyle binlerce ürünü keşfedin.</p>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-xl border p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-lg mb-2">Kategoriler</h3>
              {['Otomobil', 'Emlak', 'Elektronik', 'Moda', 'Ev & Yaşam'].map((cat) => (
                <div key={cat} className="flex items-center justify-between text-slate-600 hover:text-blue-600 cursor-pointer">
                  <span>{cat}</span>
                  <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{Math.floor(Math.random() * 500) + 10}</span>
                </div>
              ))}
              
              <div className="mt-8 border-t pt-4">
                <h3 className="font-bold text-lg mb-2">Fiyat Aralığı</h3>
                <div className="flex gap-2">
                  <input type="text" placeholder="Min" className="w-full border rounded px-2 py-1 text-sm" />
                  <input type="text" placeholder="Max" className="w-full border rounded px-2 py-1 text-sm" />
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Öne Çıkan Vitrin</h2>
              <select className="border rounded-lg px-3 py-2 text-sm bg-white text-slate-600 focus:outline-none focus:border-blue-500">
                <option>En Yeniler</option>
                <option>Fiyata Göre (Artan)</option>
                <option>Fiyata Göre (Azalan)</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {DUMMY_PRODUCTS.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
                  <div className="h-48 bg-slate-100 relative overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-${1500000000000 + idx * 10000}?auto=format&fit=crop&w=400&q=80`} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).src = product.image }}
                      alt={item.title}
                    />
                    <div className="absolute top-2 right-2 bg-white/80 backdrop-blur rounded-full p-1.5 text-slate-400 hover:text-red-500 cursor-pointer">
                      <HeartIcon />
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-lg font-black text-blue-600 mb-1">{item.price}</div>
                    <div className="font-medium text-slate-800 mb-3 line-clamp-2">{item.title}</div>
                    <div className="mt-auto flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-1"><MapPin size={12} /> {item.location}</div>
                      <div>Bugün</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function HeartIcon() {
  return <Star size={16} />;
}
