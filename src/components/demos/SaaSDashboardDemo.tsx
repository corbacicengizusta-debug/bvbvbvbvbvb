import React from 'react';
import { Home, Users, BarChart2, Settings, Bell, DollarSign, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TemplateProduct } from '../../data/templates';

const data = [
  { name: 'Oca', value: 4000 },
  { name: 'Şub', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Nis', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Haz', value: 2390 },
  { name: 'Tem', value: 3490 },
];

export default function SaaSDashboardDemo({ product }: { product: TemplateProduct }) {
  return (
    <div className="w-full h-full bg-slate-50 flex font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] text-slate-300 flex-col hidden md:flex h-full">
        <div className="h-16 flex items-center px-6 border-b border-slate-700">
          <div className="flex items-center gap-2 text-white font-bold text-lg truncate" title={product.title}>
            <Activity className="text-blue-500" />
            <span className="truncate">{product.title.split(' ')[0]} App</span>
          </div>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {[{ i: Home, t: 'Dashboard' }, { i: Users, t: 'Kullanıcılar' }, { i: BarChart2, t: 'Analitik' }, { i: DollarSign, t: 'Abonelikler' }].map((item, idx) => (
            <div key={idx} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${idx === 0 ? 'bg-blue-600/20 text-blue-400' : 'hover:bg-slate-800 hover:text-white'}`}>
              <item.i size={18} />
              <span className="font-medium text-sm">{item.t}</span>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-slate-800 hover:text-white transition-colors text-sm">
            <Settings size={18} /> Ayarlar
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 shrink-0">
          <div className="font-semibold text-slate-800 md:hidden">Menü</div>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <button className="relative text-slate-400 hover:text-slate-600">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              AD
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">SaaS Ana Panel</h1>
            <p className="text-slate-500 text-sm mt-1">{product.category} platformuna hoş geldiniz.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Toplam Gelir', value: '₺124,500', trend: '+12.5%', type: 'up' },
              { label: 'Aktif Kullanıcı', value: '1,245', trend: '+5.2%', type: 'up' },
              { label: 'Abonelik İptali (Churn)', value: '2.4%', trend: '-1.1%', type: 'down' },
              { label: 'Ortalama Süre', value: '14dk', trend: '+0.5%', type: 'up' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border shadow-sm">
                <div className="text-sm font-medium text-slate-500">{stat.label}</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                  <div className={`text-xs font-semibold ${stat.type === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-white p-6 rounded-xl border shadow-sm mb-8 relative">
             <div className="mb-4">
               <h3 className="text-lg font-bold text-slate-800">Aylık Büyüme (Gelir)</h3>
               <p className="text-slate-500 text-sm">Aylık tekrar eden gelir (MRR) durumu.</p>
             </div>
             <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={data}>
                   <defs>
                     <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                   <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                   <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
