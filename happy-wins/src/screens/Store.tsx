import React from 'react';
import { View } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { Home as HomeIcon, ShoppingBag, BookOpen, User, Search, ShoppingCart, Gift } from 'lucide-react';

interface StoreProps {
  setView: (view: View) => void;
}

export default function Store({ setView }: StoreProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#fcfaf2] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#fcfaf2]/80 backdrop-blur-md px-6 pt-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full border-2 border-primary p-0.5">
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover rounded-full" 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=256&h=256" 
              />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight">Hello, Sunshine!</h1>
              <p className="text-sm text-slate-500">Ready for some wins today?</p>
            </div>
          </div>
          <button className="relative p-2 bg-primary/10 rounded-full text-slate-900">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute top-0 right-0 size-4 bg-primary text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#fcfaf2]">2</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            className="w-full pl-12 pr-4 py-3 bg-white border-none rounded-xl focus:ring-2 focus:ring-primary text-sm shadow-sm" 
            placeholder="Search stickers, journals, kits..." 
            type="text"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {['All Items', 'Digital Stickers', 'Journals', 'Kits', 'Bundles'].map((cat, i) => (
            <button 
              key={cat}
              className={`px-5 py-2 font-semibold rounded-full whitespace-nowrap text-sm shadow-sm ${i === 0 ? 'bg-primary text-slate-900' : 'bg-white text-slate-600 border border-slate-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 px-6 overflow-y-auto">
        {/* Featured */}
        <section className="mt-4 mb-8">
          <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden shadow-xl group">
            <img 
              alt="Featured Kit" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5vRWSjwJQH5ZHE_nJyLZ20Pvp9fZWKly5Az5eSebyX2M37hklDWbUvsMhEU04tkONnkrWGHuEQgoeet0ZwIleFsy86xWkDSsvs0yoQnX1b30yy6npepPJcMNGsECeIiiqWucNO7is2yGmtR5ClVMmWK5Bltonq2YOMpTMV4SbYVE9yxHwIcpZsv3W9S82ZZKdOjHcalg74no9tYknqUKZL9jmWzKUBO93PkFQHgxK-_Cz0EaSDyCVNtrhidGi22wCNMJ7i_u4eq4" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
              <span className="bg-primary text-slate-900 px-3 py-1 rounded-full text-xs font-bold w-fit mb-2 uppercase tracking-wider">Featured Kit of the Week</span>
              <h2 className="text-white text-2xl font-bold mb-1">Golden Productivity Kit</h2>
              <p className="text-slate-200 text-sm">Everything you need to master your weekly goals.</p>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_PRODUCTS.map((p) => (
            <div key={p.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-square">
                <img alt={p.name} className="w-full h-full object-cover" src={p.imageUrl} />
                <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-slate-900">
                  <span className="material-symbols-outlined text-xl">favorite</span>
                </button>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <span className="font-bold text-primary">${p.price}</span>
                </div>
                <p className="text-xs text-slate-500 mb-4">{p.description}</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-primary hover:bg-primary/90 text-slate-900 py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-1">
                    <ShoppingBag className="w-4 h-4" /> Buy
                  </button>
                  <button className="flex-1 bg-[#fce7d2] text-[#b45309] py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-1">
                    <Gift className="w-4 h-4" /> Gift
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-md bg-white/90 backdrop-blur-lg rounded-full shadow-2xl border border-slate-200 px-6 py-3 z-50">
        <div className="flex items-center justify-between">
          <button onClick={() => setView('HOME')} className="flex flex-col items-center gap-1 text-slate-400">
            <HomeIcon className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => setView('STORE')} className="flex flex-col items-center gap-1 text-primary">
            <ShoppingBag className="w-6 h-6 fill-current" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Store</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <BookOpen className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Library</span>
          </button>
          <button onClick={() => setView('PROFILE')} className="flex flex-col items-center gap-1 text-slate-400">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
