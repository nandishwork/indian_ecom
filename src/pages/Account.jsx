import React, { useState } from 'react';
import { User, Package, MapPin, Settings, LogOut, ChevronRight, Edit2, Plus, Bell, Shield, CreditCard } from 'lucide-react';

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const orders = [
    { id: '#GJ9821', date: 'Oct 12, 2024', total: '₹12,499', status: 'Delivered', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=200' },
    { id: '#GJ9754', date: 'Sep 28, 2024', total: '₹4,299', status: 'Shipped', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=200' },
    { id: '#GJ9642', date: 'Aug 15, 2024', total: '₹8,750', status: 'Delivered', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=200' },
  ];

  const sidebarItems = [
    { id: 'profile', name: 'Profile Information', icon: User },
    { id: 'orders', name: 'Order History', icon: Package },
    { id: 'addresses', name: 'Saved Addresses', icon: MapPin },
    { id: 'settings', name: 'Account Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <section className="bg-white p-8 border border-gold/10 shadow-sm space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-playfair font-bold uppercase tracking-wider text-brandBlack">Account Details</h2>
              <button className="text-[10px] font-bold text-gold uppercase tracking-widest hover:underline decoration-gold underline-offset-4 flex items-center gap-2">
                <Edit2 size={12} /> Edit Profile
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-brandBlack/40 font-bold">Full Name</p>
                <p className="font-medium">Gajraa</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-brandBlack/40 font-bold">Email Address</p>
                <p className="font-medium text-sm">gajraa@example.com</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-brandBlack/40 font-bold">Phone Number</p>
                <p className="font-medium">+91 98765 43210</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-brandBlack/40 font-bold">Membership</p>
                <p className="font-medium text-gold italic">Gold Elite</p>
              </div>
            </div>
          </section>
        );

      case 'orders':
        return (
          <section className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-playfair font-bold uppercase tracking-wider text-brandBlack px-2">Order History</h2>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white border border-gold/10 p-5 flex items-center justify-between group hover:border-gold transition-all duration-300 shadow-sm hover:shadow-md">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-24 bg-gray-50 overflow-hidden shrink-0">
                      <img src={order.img} alt="Order item" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-gold tracking-[0.2em]">{order.id}</p>
                      <p className="font-bold text-sm tracking-tight">{order.date}</p>
                      <p className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 inline-block ${
                        order.status === 'Delivered' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-gold/5 text-gold border border-gold/10'
                      }`}>
                        {order.status}
                      </p>
                    </div>
                  </div>
                  <div className="text-right space-y-3">
                    <p className="font-black text-base">{order.total}</p>
                    <button className="text-[9px] font-bold uppercase tracking-[0.2em] text-brandBlack/40 hover:text-crimson transition-colors flex items-center gap-1 justify-end ml-auto">
                      View details <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'addresses':
        return (
          <section className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-playfair font-bold uppercase tracking-wider text-brandBlack">Saved Addresses</h2>
              <button className="flex items-center gap-2 text-[10px] font-bold text-crimson uppercase tracking-widest hover:text-brandBlack transition-colors">
                <Plus size={14} /> Add New Address
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { type: 'Home', primary: true, address: '402, Heritage Residency, Indiranagar, Bangalore, KA - 560038' },
                { type: 'Office', address: 'Plot 77, Tech Park, Whitefield, Bangalore, KA - 560066' },
              ].map((addr) => (
                <div key={addr.type} className={`p-6 bg-white border ${addr.primary ? 'border-gold shadow-md' : 'border-gold/10'} space-y-4 relative`}>
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-brandBlack">{addr.type}</h4>
                    {addr.primary && <span className="text-[8px] uppercase tracking-widest bg-gold/10 text-gold px-2 py-0.5 font-bold">Primary</span>}
                  </div>
                  <p className="text-sm text-brandBlack/70 leading-relaxed min-h-[60px]">{addr.address}</p>
                  <div className="flex items-center gap-4 pt-2">
                    <button className="text-[10px] font-bold uppercase tracking-widest text-brandBlack/40 hover:text-crimson">Edit</button>
                    <button className="text-[10px] font-bold uppercase tracking-widest text-brandBlack/40 hover:text-red-800">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'settings':
        return (
          <section className="space-y-8 animate-fadeIn">
            <h2 className="text-xl font-playfair font-bold uppercase tracking-wider text-brandBlack px-2">Account Settings</h2>
            
            <div className="space-y-4">
              {[
                { title: 'Privacy & Security', desc: 'Secure your account with 2FA and manage password.', icon: Shield },
                { title: 'Notifications', desc: 'Manage alerts for orders, arrivals and sales.', icon: Bell },
                { title: 'Payment Methods', desc: 'Manage your saved cards and UPI IDs.', icon: CreditCard },
              ].map((setting) => (
                <div key={setting.title} className="bg-white p-6 flex items-center justify-between border border-gold/10 group cursor-pointer hover:border-gold transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-gold/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                      <setting.icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold tracking-tight">{setting.title}</h4>
                      <p className="text-xs text-brandBlack/50">{setting.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gold/30" />
                </div>
              ))}
            </div>

            <div className="bg-red-50/50 p-6 border border-red-100 mt-12 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-red-900">Danger Zone</h4>
                <p className="text-xs text-red-700/60">Permanently delete your account and all data.</p>
              </div>
              <button className="px-6 py-2 border border-red-200 text-red-600 text-[10px] font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
                Delete Account
              </button>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-cream min-h-screen pt-12 pb-24 px-4 font-sans text-brandBlack overflow-x-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gold/20 pb-8">
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold animate-slideDown">Exclusive Access</h4>
            <h1 className="text-4xl font-playfair font-black uppercase tracking-widest animate-slideDown shadow-title">Gajraa</h1>
            <p className="text-xs text-brandBlack/50 animate-fadeIn">gajraa@example.com</p>
          </div>
          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-crimson hover:text-brandBlack transition-colors group">
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
            Logout
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-2">
            {sidebarItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between p-4 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 relative group overflow-hidden ${
                  activeTab === item.id 
                  ? 'bg-brandBlack text-white shadow-2xl scale-105 z-10' 
                  : 'bg-white hover:bg-gold/5 text-brandBlack/60'
                }`}
              >
                <div className="flex items-center gap-3 relative z-10">
                  <item.icon size={16} className={activeTab === item.id ? 'text-gold' : 'group-hover:text-gold transition-colors'} />
                  {item.name}
                </div>
                <ChevronRight size={14} className={`relative z-10 transition-transform ${activeTab === item.id ? 'translate-x-1 opacity-100' : 'opacity-0'}`} />
                {activeTab === item.id && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold"></div>
                )}
              </button>
            ))}
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 min-h-[500px]">
            {renderContent()}
          </main>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slideDown {
          animation: slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .shadow-title {
          text-shadow: 2px 2px 0px rgba(212, 175, 55, 0.1);
        }
      `}</style>
    </div>
  );
};

export default Account;
