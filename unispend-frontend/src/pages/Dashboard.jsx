/*import React from 'react';

const Dashboard = () => {
    // Plus tard, ces données viendront de ton API
    const stats = {
        soldeTotal: "3 500 000",
        depensesMois: "450 000",
        revenus: "1 200 000"
    };

    return (
        <div className="min-h-screen bg-[#f4f7fe] flex">
            {/* Sidebar (Menu latéral bleu du prototype) *}
            <div className="w-64 bg-[#1e3a8a] m-4 rounded-[2rem] hidden lg:flex flex-col p-6 shadow-xl">
                <h1 className="text-white text-2xl font-bold italic mb-10">UniSpend</h1>
                <nav className="space-y-4">
                    <div className="bg-white/10 p-3 rounded-xl text-white font-medium">Dashboard</div>
                    <div className="text-blue-200 p-3 hover:bg-white/5 rounded-xl transition-all">Transactions</div>
                    <div className="text-blue-200 p-3 hover:bg-white/5 rounded-xl transition-all">Statistiques</div>
                </nav>
            </div>

            {/* Contenu Principal *}
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-slate-500 text-sm font-medium">Pages / Dashboard</h2>
                        <h1 className="text-2xl font-bold text-slate-800">Tableau de bord</h1>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-2 rounded-full shadow-sm border border-slate-100">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">👤</div>
                    </div>
                </header>

                {/* Section Solde (Le cœur de ton prototype) *}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    
                    {/* Carte Solde Total - Bleu Profond *}
                    <div className="bg-[#1e3a8a] p-6 rounded-[2rem] shadow-lg shadow-blue-900/20 text-white relative overflow-hidden">
                        <p className="text-blue-200 text-sm mb-1">Solde Total</p>
                        <h3 className="text-3xl font-bold mb-4">{stats.soldeTotal} FCFA</h3>
                        <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-xs backdrop-blur-md transition-all border border-white/10">
                            + Portefeuilles
                        </button>
                        {/* Petit effet visuel de cercle en fond *}
                        <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full"></div>
                    </div>

                    {/* Carte Dépenses - Blanche *}
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-xl">📉</div>
                        <div>
                            <p className="text-slate-400 text-xs">Dépenses du Mois</p>
                            <p className="text-xl font-bold text-slate-700">{stats.depensesMois} FCFA</p>
                        </div>
                    </div>

                    {/* Carte Revenus - Blanche *}
                    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-xl">💰</div>
                        <div>
                            <p className="text-slate-400 text-xs">Revenus</p>
                            <p className="text-xl font-bold text-slate-700">{stats.revenus} FCFA</p>
                        </div>
                    </div>

                </div>

                {/* Ici on ajoutera le graphique plus tard *}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-64 flex items-center justify-center">
                    <p className="text-slate-300 italic">Graphique des dépenses quotidiennes en cours de préparation...</p>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;*/


import React, { useState } from 'react';
import { AreaChart, Area, XAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Données fictives
const chartData = [
  { day: '10 Jan', amount: 200 },
  { day: '12 Jan', amount: 450 },
  { day: '14 Jan', amount: 300 },
  { day: '16 Jan', amount: 800 },
  { day: '18 Jan', amount: 500 },
  { day: '20 Jan', amount: 900 },
];

const pieData = [
  { name: 'Transport', value: 400, color: '#3b82f6' },
  { name: 'Nourriture', value: 300, color: '#10b981' },
  { name: 'Loisirs', value: 300, color: '#f59e0b' },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showDetails, setShowDetails] = useState(null);

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex p-4 gap-4 relative">
      
      {/* 1. SIDEBAR */}
      <aside className="w-20 lg:w-64 bg-gradient-to-b from-[#1e3a8a] to-[#1e40af] rounded-[2.5rem] flex flex-col items-center lg:items-start p-6 shadow-2xl transition-all">
        <div className="mb-12 text-white text-2xl font-black italic">UniSpend</div>
        <nav className="w-full space-y-2">
          <NavItem icon="📊" label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <NavItem icon="💸" label="Transactions" active={activeTab === 'Transactions'} onClick={() => setActiveTab('Transactions')} />
          <NavItem icon="👥" label="Utilisateurs" active={activeTab === 'Utilisateurs'} onClick={() => setActiveTab('Utilisateurs')} />
          <NavItem icon="📄" label="Rapports" active={activeTab === 'Rapports'} onClick={() => setActiveTab('Rapports')} />
          <NavItem icon="⚙️" label="Paramètres" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 overflow-y-auto pr-2">
        <div className="flex justify-between items-center mb-8 bg-white/50 p-4 rounded-3xl backdrop-blur-sm border border-white">
          <h2 className="text-xl font-bold text-slate-800">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">GD</div>
          </div>
        </div>

        {/* LOGIQUE DE NAVIGATION */}
        {activeTab === 'Dashboard' && <DashboardHome setShowDetails={setShowDetails} />}
        {activeTab === 'Transactions' && <TransactionsPage setShowDetails={setShowDetails} />}
        {activeTab === 'Utilisateurs' && <UserManagementPage />}
        {activeTab === 'Rapports' && <ReportsPage />}
        {activeTab === 'Settings' && <SettingsPage />}
      </main>

      {showDetails && <TransactionModal data={showDetails} onClose={() => setShowDetails(null)} />}
    </div>
  );
};

// --- SOUS-PAGE : PARAMÈTRES ---
const SettingsPage = () => (
  <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50">
      <h4 className="font-bold text-slate-800 mb-6 uppercase text-[10px] tracking-widest">Profil Utilisateur</h4>
      <div className="flex items-center gap-6 mb-8 p-6 bg-slate-50 rounded-[2rem]">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl text-white font-black shadow-lg">GD</div>
        <div>
          <p className="font-black text-lg text-slate-800">Mègbéhou Gaston DAHASSOUTON</p>
          <p className="text-slate-400 text-sm font-medium">Master 2 Finance Digitale</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <SettingToggle label="Notifications Push" active={true} />
        <SettingToggle label="Authentification Biométrique" active={true} />
        <SettingToggle label="Mode Sombre" active={false} />
      </div>
    </div>

    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50">
      <h4 className="font-bold text-red-500 mb-6 uppercase text-[10px] tracking-widest">Sécurité & Compte</h4>
      <button className="w-full text-left p-4 rounded-2xl border border-red-50 hover:bg-red-50 text-red-600 font-bold transition-all flex justify-between items-center">
        Déconnecter toutes les institutions
        <span>→</span>
      </button>
    </div>
  </div>
);

const SettingToggle = ({ label, active }) => (
  <div className="flex justify-between items-center p-4 hover:bg-slate-50 rounded-2xl transition-all">
    <span className="text-slate-600 font-bold text-sm">{label}</span>
    <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${active ? 'bg-emerald-500' : 'bg-slate-200'}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${active ? 'right-1' : 'left-1'}`}></div>
    </div>
  </div>
);

// --- AUTRES SOUS-PAGES (DashboardHome, TransactionsPage, etc.) ---
const DashboardHome = ({ setShowDetails }) => (
  <>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
        <p className="opacity-80 text-sm">Solde Total</p>
        <h3 className="text-3xl font-bold mt-1 mb-6">3 500 000 FCFA</h3>
        <button className="bg-white/20 px-6 py-2 rounded-full text-xs font-bold border border-white/30">🔗 Portefeuilles</button>
      </div>
      <StatCard title="Dépenses du Mois" amount="450 000 FCFA" icon="📉" color="text-emerald-500" />
      <StatCard title="Revenus" amount="1 200 000 FCFA" icon="💰" color="text-blue-500" />
    </div>

    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50 mb-8">
      <h4 className="font-bold text-slate-800 mb-6">Dépenses quotidiennes</h4>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
            <Tooltip />
            <Area type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={4} fill="url(#colorAmt)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  </>
);

const TransactionsPage = ({ setShowDetails }) => (
  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50">
    <h4 className="font-bold text-slate-800 mb-8">Historique des Transactions</h4>
    <div className="space-y-4">
      {[
        { id: 1, icon: "🚌", title: "Transport", sub: "Orange Money", amount: "-15 000", type: "neg", date: "12 Jan 2024, 10:45" },
        { id: 2, icon: "💼", title: "Salaire", sub: "SG Bank", amount: "+200 000", type: "pos", date: "10 Jan 2024, 09:10" },
        { id: 3, icon: "🍴", title: "Restaurant", sub: "Bank BICIS", amount: "-75 000", type: "neg", date: "12 Jan 2024, 14:30" },
      ].map(t => (
        <TransactionItem key={t.id} {...t} onClick={() => setShowDetails(t)} />
      ))}
    </div>
  </div>
);

const ReportsPage = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50">
      <h4 className="font-bold text-slate-800 mb-6">Répartition</h4>
      <div className="h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
              {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50 flex flex-col justify-center text-center">
      <div className="bg-blue-50 p-6 rounded-3xl mb-6 font-bold text-blue-800">Rapport Janvier 2026</div>
      <button className="w-full bg-[#1e3a8a] text-white py-4 rounded-2xl font-bold mb-3">📥 Exporter PDF</button>
      <button className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold">📊 Exporter Excel</button>
    </div>
  </div>
);

const UserManagementPage = () => (
  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200/50">
    <h3 className="font-bold text-slate-800 mb-6 italic">Gestion d'Équipe</h3>
    <div className="space-y-4">
      <UserRow name="Jean Martin" role="Admin" color="bg-blue-100 text-blue-600" />
      <UserRow name="Sophie Diallo" role="Comptable" color="bg-emerald-100 text-emerald-600" />
      <UserRow name="Alex Kamara" role="Employé" color="bg-orange-100 text-orange-600" />
    </div>
  </div>
);

// --- COMPOSANTS ATOMIQUES ---
const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${active ? 'bg-white/20 text-white shadow-lg' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}>
    <span className="text-xl">{icon}</span><span className="text-sm font-bold hidden lg:block">{label}</span>
  </div>
);

const StatCard = ({ title, amount, icon, color }) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200/50 hover:shadow-md transition-all">
    <div className="text-xl mb-2">{icon}</div>
    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{title}</p>
    <p className={`text-2xl font-black ${color}`}>{amount}</p>
  </div>
);

const TransactionItem = ({ icon, title, sub, amount, type, onClick }) => (
  <div onClick={onClick} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-[2rem] cursor-pointer transition-all border border-transparent hover:border-slate-100">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-xl">{icon}</div>
      <div><p className="font-bold text-sm text-slate-800">{title}</p><p className="text-slate-400 text-xs">{sub}</p></div>
    </div>
    <p className={`font-bold text-lg ${type === 'pos' ? 'text-emerald-500' : 'text-red-500'}`}>{amount} FCFA</p>
  </div>
);

const UserRow = ({ name, role, color }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center font-bold text-xl shadow-sm`}>{name[0]}</div>
      <div><p className="font-black text-slate-800 text-sm">{name}</p><p className="text-slate-400 text-xs font-medium tracking-tighter">{role}</p></div>
    </div>
    <button className="text-blue-600 text-xs font-bold hover:underline">Modifier</button>
  </div>
);

const TransactionModal = ({ data, onClose }) => (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="bg-[#1e3a8a] w-full max-w-sm rounded-[3rem] p-8 text-white shadow-2xl animate-in fade-in zoom-in duration-300">
      <div className="text-center mb-8">
        <p className="opacity-60 text-sm tracking-widest uppercase">Transaction</p>
        <h2 className="text-4xl font-black mt-2">{data.amount} FCFA</h2>
      </div>
      <div className="space-y-5 border-t border-white/10 pt-6">
        <DetailRow label="Date" value={data.date || "N/A"} />
        <DetailRow label="Compte" value={data.sub} />
        <DetailRow label="Catégorie" value={data.title} />
      </div>
      <button onClick={onClose} className="w-full mt-10 bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-bold border border-white/20">OK</button>
    </div>
  </div>
);

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between text-sm"><span className="opacity-50">{label}</span><span className="font-bold">{value}</span></div>
);

export default Dashboard;