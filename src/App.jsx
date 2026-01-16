import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Plus, Trash2, DollarSign, TrendingUp, Calculator, Edit2, List, Palette, PieChart, Wallet, Check, X, ChevronDown, AlertTriangle, FileText, Download, Calendar, Filter, History, ArrowLeft, ArrowRightCircle, LogOut, Upload, Menu, Save, Lock, Smartphone, Share2 } from 'lucide-react';

// --- CUSTOM HOOK: LOCAL STORAGE SYNC ---
const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved);
      return defaultValue;
    } catch (e) {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(e);
    }
  }, [key, value]);

  return [value, setValue];
};

// --- COMPONENTS ---

// 1. KOMPONEN "INSTALL APP" (PWA PROMPT)
const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBtn, setShowInstallBtn] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowInstallBtn(false);
    }
    setDeferredPrompt(null);
  };

  if (!showInstallBtn) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 animate-bounce">
      <button 
        onClick={handleInstallClick}
        className="w-full bg-gray-900 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between border-2 border-pink-500"
      >
        <div className="flex items-center gap-3">
          <div className="bg-pink-500 p-2 rounded-lg"><Smartphone size={24} /></div>
          <div className="text-left">
            <p className="font-bold text-sm">Install MooMoney</p>
            <p className="text-[10px] text-gray-400">Biar gak ribet buka link terus!</p>
          </div>
        </div>
        <span className="bg-white text-gray-900 text-xs font-bold px-3 py-1 rounded-full">Install</span>
      </button>
    </div>
  );
};

// 2. GATE KEEPER (MAGIC LINK LOGIC)
const GateKeeper = ({ onUnlock }) => {
  const [denied, setDenied] = useState(false);
  // KUNCI RAHASIA GLOBAL (Untuk semua pembeli Lynk.id)
  const GLOBAL_LICENSE_KEY = "PREMIUM-USER-2026"; 

  useEffect(() => {
    // Cek apakah user membuka link dengan ?license=...
    const params = new URLSearchParams(window.location.search);
    const license = params.get('license');

    if (license === GLOBAL_LICENSE_KEY) {
      // 1. Jika kunci benar, simpan ke memori HP
      localStorage.setItem('moomoney_license_valid', 'true');
      // 2. HAPUS JEJAK URL (Supaya kalau dicopy temannya, linknya sudah tawar)
      window.history.replaceState({}, document.title, window.location.pathname);
      onUnlock();
    } else {
      // Cek apakah di HP ini sudah pernah login sebelumnya
      const hasValidLicense = localStorage.getItem('moomoney_license_valid');
      if (hasValidLicense === 'true') {
        onUnlock();
      } else {
        setDenied(true);
      }
    }
  }, []);

  if (!denied) return <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50"><div className="animate-spin text-4xl mb-4">🐮</div><p className="text-pink-500 font-bold animate-pulse">Memuat MooMoney...</p></div>;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center border-t-8 border-pink-500">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400"><Lock size={40} /></div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Akses Ditolak</h1>
        <p className="text-sm text-gray-500 mb-6">Aplikasi ini khusus untuk member Premium.</p>
        <div className="p-4 bg-pink-50 rounded-xl border border-pink-100 text-left mb-6">
          <h3 className="text-pink-600 font-bold text-sm mb-1">Cara Masuk:</h3>
          <p className="text-xs text-gray-600 leading-relaxed">Buka link yang ada di email pembelian Lynk.id kamu. Jangan buka link ini langsung.</p>
        </div>
      </div>
    </div>
  );
};

// (CowAvatar Component - Sama)
const CowAvatar = ({ mood, className = "w-48 h-48 sm:w-60 sm:h-60", uniqueId = "main" }) => {
  const isAngry = mood === 'angry'; const isWarning = mood === 'warning'; const isHappy = mood === 'happy'; const isAnnoyed = mood === 'annoyed';
  const skinColor = isAngry ? "#fee2e2" : "#ffffff"; const muzzleColor = isAngry ? "#fca5a5" : "#fbcfe8"; const hornColor = "#9ca3af"; const spotColor = "#2d3748";
  const safeId = uniqueId.replace(/[^a-zA-Z0-9-_]/g, '_'); const clipId = `face-${safeId}`; const leftEarId = `lear-${safeId}`; const rightEarId = `rear-${safeId}`;
  return (
    <div className={`transition-all duration-500 transform ${isAngry || isWarning ? 'scale-105 sm:scale-110 animate-shake' : 'scale-100'} ${className} flex items-center justify-center`}>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id={clipId}><rect x="50" y="50" width="100" height="100" rx="40" /></clipPath><clipPath id={leftEarId}><ellipse cx="40" cy="95" rx="25" ry="18" transform="rotate(-20 40 95)"/></clipPath><clipPath id={rightEarId}><ellipse cx="160" cy="95" rx="25" ry="18" transform="rotate(20 160 95)"/></clipPath></defs>
        {isAngry && <circle cx="100" cy="100" r="90" fill="#fee2e2" className="animate-pulse" />}{isWarning && <circle cx="100" cy="100" r="90" fill="#ffedd5" className="animate-pulse" />}{isHappy && <circle cx="100" cy="100" r="90" fill="#dcfce7" className="animate-pulse" />}{isAnnoyed && <circle cx="100" cy="100" r="90" fill="#f3f4f6" className="animate-pulse" />}
        <path d="M55 75 Q 40 55 50 45 Q 60 45 70 70 Z" fill={hornColor} stroke="#000" strokeWidth="3" /><path d="M145 75 Q 160 55 150 45 Q 140 45 130 70 Z" fill={hornColor} stroke="#000" strokeWidth="3" />
        <g><ellipse cx="40" cy="95" rx="25" ry="18" fill={skinColor} stroke="#000" strokeWidth="3" transform="rotate(-20 40 95)"/><g clipPath={`url(#${leftEarId})`}><path d="M20 90 Q 40 100 30 115 L 15 105 Z" fill={spotColor} opacity="0.95" /></g><ellipse cx="40" cy="95" rx="25" ry="18" fill="none" stroke="#000" strokeWidth="3" transform="rotate(-20 40 95)"/></g>
        <g><ellipse cx="160" cy="95" rx="25" ry="18" fill={skinColor} stroke="#000" strokeWidth="3" transform="rotate(20 160 95)"/><g clipPath={`url(#${rightEarId})`}><path d="M180 90 Q 160 100 170 115 L 185 105 Z" fill={spotColor} opacity="0.95" /></g><ellipse cx="160" cy="95" rx="25" ry="18" fill="none" stroke="#000" strokeWidth="3" transform="rotate(20 160 95)"/></g>
        <g clipPath={`url(#${clipId})`}><rect x="50" y="50" width="100" height="100" rx="40" fill={skinColor} /><path d="M50 40 Q 80 50 60 70 Q 40 80 30 60 Z" fill={spotColor} opacity="0.95" /><path d="M150 110 Q 120 120 140 140 Q 160 150 170 130 Z" fill={spotColor} opacity="0.95" /></g><rect x="50" y="50" width="100" height="100" rx="40" fill="none" stroke="#000" strokeWidth="3" /><ellipse cx="100" cy="125" rx="40" ry="22" fill={muzzleColor} stroke="#000" strokeWidth="3" /><circle cx="85" cy="125" r="4" fill={isAngry ? "#ef4444" : "#ec4899"} /><circle cx="115" cy="125" r="4" fill={isAngry ? "#ef4444" : "#ec4899"} />
        {isAngry ? (<><path d="M70 80 L 90 90" stroke="#000" strokeWidth="3" strokeLinecap="round" /><path d="M130 80 L 110 90" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="80" cy="90" r="4" fill="#000" /><circle cx="120" cy="90" r="4" fill="#000" /><path d="M75 125 Q 60 140 50 135" stroke="#ef4444" strokeWidth="2" fill="none" className="animate-bounce" /><path d="M125 125 Q 140 140 150 135" stroke="#ef4444" strokeWidth="2" fill="none" className="animate-bounce" /></>) : isWarning ? (<><circle cx="80" cy="85" r="8" fill="#fff" stroke="#000" strokeWidth="2" /><circle cx="80" cy="85" r="3" fill="#000" /><circle cx="120" cy="85" r="8" fill="#fff" stroke="#000" strokeWidth="2" /><circle cx="120" cy="85" r="3" fill="#000" /><circle cx="100" cy="135" r="5" fill="#333" /><path d="M125 60 Q 130 55 125 50 Q 120 55 125 60" fill="#3b82f6" opacity="0.8" /></>) : isHappy ? (<><path d="M70 90 Q 80 80 90 90" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M110 90 Q 120 80 130 90" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M85 135 Q 100 150 115 135" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" /><circle cx="65" cy="105" r="6" fill="#fca5a5" opacity="0.6" /><circle cx="135" cy="105" r="6" fill="#fca5a5" opacity="0.6" /></>) : isAnnoyed ? (<><path d="M70 85 L 90 85" stroke="#000" strokeWidth="3" strokeLinecap="round" /><path d="M110 85 L 130 85" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="80" cy="90" r="4" fill="#000" /><circle cx="120" cy="90" r="4" fill="#000" /><path d="M90 140 L 110 140" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" /><path d="M65 75 L 95 75" stroke="#000" strokeWidth="2" strokeLinecap="round" /><path d="M105 75 L 135 75" stroke="#000" strokeWidth="2" strokeLinecap="round" /></>) : (<><circle cx="80" cy="85" r="5" fill="#000" /><circle cx="120" cy="85" r="5" fill="#000" /><circle cx="78" cy="83" r="2" fill="#fff" /><circle cx="118" cy="83" r="2" fill="#fff" /><path d="M90 135 Q 100 145 110 135" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" /></>)}
      </svg>
    </div>
  );
};

// --- MODALS (History, Month, Summary, Backup) ---
const HistoryModal = ({ isOpen, onClose, archives, onLoadArchive, onDeleteArchive, currentMonthLabel }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative max-h-[80vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50"><h3 className="font-bold text-gray-800 flex items-center gap-2"><History size={20} /> Riwayat</h3><button onClick={onClose}><X size={20} className="text-gray-400" /></button></div>
        <div className="p-4 overflow-y-auto flex-1">{archives.length === 0 ? (<div className="text-center py-8 text-gray-400"><p>Belum ada arsip.</p></div>) : (<div className="space-y-2">{archives.map((arch) => (<div key={arch.id} className="w-full p-2 pl-4 pr-2 rounded-xl border border-gray-100 hover:border-pink-300 hover:bg-pink-50 transition-all flex justify-between items-center group"><div onClick={() => onLoadArchive(arch)} className="flex-1 text-left cursor-pointer"><p className="font-bold text-gray-800">{arch.period}</p><p className="text-xs text-gray-500">Saldo: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(arch.balance)}</p></div><div className="flex items-center gap-2"><button onClick={() => onLoadArchive(arch)} className="p-2 text-gray-300 hover:text-pink-500 transition-colors"><ChevronDown className="-rotate-90" size={20} /></button><button onClick={(e) => { e.stopPropagation(); onDeleteArchive(arch.id); }} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18} /></button></div></div>))}</div>)}</div>
      </div>
    </div>
  );
};
const ManualMonthChangeModal = ({ isOpen, onClose, onConfirm, newMonthName }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-in fade-in backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden relative border-4 border-orange-200">
         <div className="p-6 text-center"><div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-500"><ArrowRightCircle size={32} /></div><h3 className="text-xl font-bold text-gray-800 mb-2">Ganti ke {newMonthName}?</h3><p className="text-sm text-gray-500 mb-6">Arsip otomatis data bulan ini dan mulai baru.</p><div className="flex gap-2"><button onClick={onClose} className="flex-1 py-2 rounded-xl border border-gray-300 font-bold text-gray-600 hover:bg-gray-50">Batal</button><button onClick={onConfirm} className="flex-1 py-2 rounded-xl bg-orange-500 font-bold text-white hover:bg-orange-600 shadow-lg">Lanjut</button></div></div>
      </div>
    </div>
  );
}
const NewMonthModal = ({ isOpen, onClose, onExport, onReset, monthName }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-in fade-in backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative border-4 border-pink-200">
        <div className="p-6 text-center bg-pink-50"><h2 className="text-2xl font-bold text-pink-600 mb-2 flex items-center justify-center gap-2"><Calendar size={28} /> Bulan Baru!</h2><p className="text-sm text-gray-600">Masuk bulan <b>{monthName}</b>. Mulai lembaran baru? 🐮</p><div className="mt-4"><CowAvatar mood="happy" className="w-24 h-24 mx-auto" uniqueId="new-month-cow" /></div></div>
        <div className="p-6 space-y-3"><button onClick={onExport} className="w-full py-3 rounded-xl font-bold text-white bg-green-500 hover:bg-green-600 shadow-lg flex items-center justify-center gap-2"><Download size={20} /> Unduh Excel</button><button onClick={onReset} className="w-full py-3 rounded-xl font-bold text-white bg-pink-500 hover:bg-pink-600 shadow-lg">Reset & Mulai Baru</button><button onClick={onClose} className="w-full py-2 text-xs font-bold text-gray-400 hover:text-gray-600">Nanti Saja</button></div>
      </div>
    </div>
  );
}
const SummaryModal = ({ isOpen, onClose, totalBudget, totalExpenses, balance, theme }) => {
  if (!isOpen) return null;
  const isSurplus = balance >= 0;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={24} /></button>
        <div className={`p-6 text-center ${isSurplus ? 'bg-green-50' : 'bg-red-50'}`}><h2 className="text-2xl font-bold text-gray-800 mb-2">Laporan Bulan Ini</h2><div className="mt-6 mb-4"><CowAvatar mood={isSurplus ? 'happy' : 'angry'} className="w-32 h-32 mx-auto" uniqueId="summary-cow" /></div><p className={`text-lg font-bold ${isSurplus ? 'text-green-600' : 'text-red-600'} mb-6`}>{isSurplus ? "Moo~ Mantap! Kamu Hemat!" : "Moo... Kantong Jebol!"}</p></div>
        <div className="p-6 space-y-4"><div className="flex justify-between items-center border-b border-dashed pb-2"><span className="text-gray-500">Budget</span><span className="font-bold text-gray-800">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(totalBudget)}</span></div><div className="flex justify-between items-center border-b border-dashed pb-2"><span className="text-gray-500">Pengeluaran</span><span className="font-bold text-red-500">-{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(totalExpenses)}</span></div><div className={`flex justify-between items-center pt-2 text-xl font-bold ${isSurplus ? 'text-green-600' : 'text-red-600'}`}><span>{isSurplus ? 'Sisa' : 'Defisit'}</span><span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(Math.abs(balance))}</span></div></div>
        <div className="p-6 pt-0"><button onClick={onClose} className={`w-full py-3 rounded-xl font-bold text-white shadow-lg ${theme.bg} ${theme.hover}`}>Tutup</button></div>
      </div>
    </div>
  );
};
const BackupRestoreModal = ({ isOpen, onClose, onBackup, onRestoreClick }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in backdrop-blur-sm">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={24} /></button>
          <div className="p-6"><h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Save size={24}/> Backup & Restore</h2><p className="text-sm text-gray-500 mb-6">Simpan data ke file (JSON) atau pindahkan ke HP lain.</p><div className="space-y-3"><button onClick={onBackup} className="w-full py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg"><Download size={20}/> Download Backup</button><button onClick={onRestoreClick} className="w-full py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold flex items-center justify-center gap-2 border border-gray-200"><Upload size={20}/> Restore File</button></div></div>
        </div>
      </div>
    );
}

// --- MAIN APP ---

const SapiFinanceApp = () => {
  const INITIAL_CATEGORIES = ['Kebutuhan Bulanan', 'Kebutuhan Mingguan', 'Buah', 'Snack', 'Tagihan', 'Skincare', 'Kesehatan', 'Sedekah', 'Transportasi', 'Lainnya'];
  const CATEGORY_UNITS = { 'Kebutuhan Bulanan': 'pcs', 'Kebutuhan Mingguan': 'pcs/kg', 'Buah': 'kg', 'Snack': 'pcs', 'Tagihan': '-', 'Skincare': 'pcs', 'Kesehatan': 'pcs', 'Sedekah': '-', 'Transportasi': 'kali', 'Lainnya': '-', 'Refill Galon': 'galon', 'Galon': 'galon' };
  
  const THEMES = {
    pink: { base: 'pink', hex: '#ec4899', name: 'Pink', bg: 'bg-pink-500', bgSoft: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-400', hover: 'hover:bg-pink-600', light: 'bg-pink-100', icon: 'text-pink-400', ring: 'focus:border-pink-500', table: { header: ['bg-pink-200', 'bg-pink-300', 'bg-pink-400', 'bg-pink-500', 'bg-pink-600', 'bg-pink-700', 'bg-pink-800'], cell: ['bg-pink-50', 'bg-pink-100', 'bg-pink-200', 'bg-pink-300', 'bg-pink-400', 'bg-pink-500', 'bg-pink-600'] } },
    blue: { base: 'blue', hex: '#3b82f6', name: 'Biru', bg: 'bg-blue-500', bgSoft: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-400', hover: 'hover:bg-blue-600', light: 'bg-blue-100', icon: 'text-blue-400', ring: 'focus:border-blue-500', table: { header: ['bg-blue-200', 'bg-blue-300', 'bg-blue-400', 'bg-blue-500', 'bg-blue-600', 'bg-blue-700', 'bg-blue-800'], cell: ['bg-blue-50', 'bg-blue-100', 'bg-blue-200', 'bg-blue-300', 'bg-blue-400', 'bg-blue-500', 'bg-blue-600'] } },
    green: { base: 'emerald', hex: '#10b981', name: 'Hijau', bg: 'bg-emerald-500', bgSoft: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-400', hover: 'hover:bg-emerald-600', light: 'bg-emerald-100', icon: 'text-emerald-400', ring: 'focus:border-emerald-500', table: { header: ['bg-emerald-200', 'bg-emerald-300', 'bg-emerald-400', 'bg-emerald-500', 'bg-emerald-600', 'bg-emerald-700', 'bg-emerald-800'], cell: ['bg-emerald-50', 'bg-emerald-100', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-400', 'bg-emerald-500', 'bg-emerald-600'] } },
    purple: { base: 'purple', hex: '#8b5cf6', name: 'Ungu', bg: 'bg-purple-500', bgSoft: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-400', hover: 'hover:bg-purple-600', light: 'bg-purple-100', icon: 'text-purple-400', ring: 'focus:border-purple-500', table: { header: ['bg-purple-200', 'bg-purple-300', 'bg-purple-400', 'bg-purple-500', 'bg-purple-600', 'bg-purple-700', 'bg-purple-800'], cell: ['bg-purple-50', 'bg-purple-100', 'bg-purple-200', 'bg-purple-300', 'bg-purple-400', 'bg-purple-500', 'bg-purple-600'] } },
    orange: { base: 'orange', hex: '#f97316', name: 'Oranye', bg: 'bg-orange-500', bgSoft: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-400', hover: 'hover:bg-orange-600', light: 'bg-orange-100', icon: 'text-orange-400', ring: 'focus:border-orange-500', table: { header: ['bg-orange-200', 'bg-orange-300', 'bg-orange-400', 'bg-orange-500', 'bg-orange-600', 'bg-orange-700', 'bg-orange-800'], cell: ['bg-orange-50', 'bg-orange-100', 'bg-orange-200', 'bg-orange-300', 'bg-orange-400', 'bg-orange-500', 'bg-orange-600'] } },
  };
  const THEME_HUES = { pink: 330, blue: 217, green: 150, purple: 270, orange: 30 };
  const getCurrentMonthISO = () => new Date().toISOString().slice(0, 7);

  // --- AUTH STATE (Controlled by GateKeeper) ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // --- DATA STATE ---
  const [budget, setBudget] = useLocalStorage('moomoney_budget', 2000000);
  const [themeKey, setThemeKey] = useLocalStorage('moomoney_theme', 'pink');
  const [categories, setCategories] = useLocalStorage('moomoney_categories', INITIAL_CATEGORIES);
  const [visibleBudgetCats, setVisibleBudgetCats] = useLocalStorage('moomoney_visibleBudgets', []);
  const [lastActiveMonth, setLastActiveMonth] = useLocalStorage('moomoney_lastMonth', getCurrentMonthISO());
  const [archives, setArchives] = useLocalStorage('moomoney_archives', []);
  const [categoryBudgets, setCategoryBudgets] = useLocalStorage('moomoney_catBudgets', { 'Kebutuhan Bulanan': 0, 'Kebutuhan Mingguan': 0, 'Buah': 0, 'Snack': 0, 'Tagihan': 0, 'Skincare': 0, 'Kesehatan': 0, 'Sedekah': 0, 'Transportasi': 0, 'Lainnya': 0 });
  const [expenses, setExpenses] = useLocalStorage('moomoney_expenses', [{ id: 1, date: new Date().toISOString().slice(0, 10), item: 'Beli Rumput Premium', category: 'Kebutuhan Bulanan', amount: 50000, qty: 1, unit: 'kg', isCustomCategory: false }]);

  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [isAddingCat, setIsAddingCat] = useState(false); 
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const newCatInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const backupInputRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showMonthAlert, setShowMonthAlert] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [viewArchiveData, setViewArchiveData] = useState(null);
  const [filterCategory, setFilterCategory] = useState(null);
  const [showManualMonthAlert, setShowManualMonthAlert] = useState(false);
  const [pendingMonth, setPendingMonth] = useState(null);
  const [pendingRowId, setPendingRowId] = useState(null);
  const [pendingDateValue, setPendingDateValue] = useState(null);

  // --- DERIVED & EFFECTS (Same logic as before, minified for space) ---
  const activeBudget = viewArchiveData ? viewArchiveData.budget : budget;
  const activeExpenses = viewArchiveData ? viewArchiveData.expenses : expenses;
  const activeCategoryBudgets = viewArchiveData ? viewArchiveData.categoryBudgets : categoryBudgets;
  const totalExpenses = activeExpenses.reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);
  const balance = activeBudget - totalExpenses;
  const isOverBudget = totalExpenses > activeBudget;
  const currentTheme = THEMES[themeKey] || THEMES.pink;
  const expenseByCategory = useMemo(() => { const totals = {}; activeExpenses.forEach(e => { const amount = parseFloat(e.amount) || 0; const cat = e.category || 'Lainnya'; totals[cat] = (totals[cat] || 0) + amount; }); return totals; }, [activeExpenses]);
  const overBudgetCategories = useMemo(() => { const cats = viewArchiveData ? Object.keys(activeCategoryBudgets) : (Array.isArray(visibleBudgetCats) ? visibleBudgetCats : []); return cats.filter(cat => { const bud = activeCategoryBudgets[cat] || 0; const spent = expenseByCategory[cat] || 0; return bud > 0 && spent > bud; }); }, [visibleBudgetCats, activeCategoryBudgets, expenseByCategory, viewArchiveData]);
  const almostOverBudgetCategories = useMemo(() => { const cats = viewArchiveData ? Object.keys(activeCategoryBudgets) : (Array.isArray(visibleBudgetCats) ? visibleBudgetCats : []); return cats.filter(cat => { const bud = activeCategoryBudgets[cat] || 0; const spent = expenseByCategory[cat] || 0; return bud > 0 && spent >= (bud * 0.8) && spent <= bud; }); }, [visibleBudgetCats, activeCategoryBudgets, expenseByCategory, viewArchiveData]);
  const filteredExpenses = useMemo(() => { if (!filterCategory) return activeExpenses; return activeExpenses.filter(e => e.category === filterCategory); }, [activeExpenses, filterCategory]);
  
  const hasCheckedRef = useRef(false);
  useEffect(() => { if (hasCheckedRef.current) return; const currentISO = getCurrentMonthISO(); if (lastActiveMonth && lastActiveMonth < currentISO && !showMonthAlert && !showManualMonthAlert) { setShowMonthAlert(true); } hasCheckedRef.current = true; }, [lastActiveMonth, showMonthAlert, showManualMonthAlert]);
  useEffect(() => { const loadScript = (src) => { return new Promise((resolve, reject) => { const script = document.createElement('script'); script.src = src; script.async = true; script.onload = resolve; script.onerror = reject; document.body.appendChild(script); }); }; Promise.all([ loadScript("https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"), loadScript("https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js"), loadScript("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js") ]).catch(e => console.error("Failed to load excel libraries", e)); }, []);
  useEffect(() => { const handleClickOutside = (event) => { if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) { setIsMobileMenuOpen(false); } }; if (isMobileMenuOpen) { document.addEventListener("mousedown", handleClickOutside); } else { document.removeEventListener("mousedown", handleClickOutside); } return () => { document.removeEventListener("mousedown", handleClickOutside); }; }, [isMobileMenuOpen]);

  let cowMood = 'normal'; let cowMessage = 'Moo~ Aman nih!'; let appBg = currentTheme.bgSoft; let headerBg = currentTheme.bg; let cardBorder = currentTheme.border; let progressBarColor = currentTheme.bg; let speechBubbleClass = `${currentTheme.border} ${currentTheme.text}`;
  if (isOverBudget) { cowMood = 'angry'; cowMessage = "Moo!! Boros banget sih!"; appBg = 'bg-red-50'; headerBg = 'bg-red-500'; cardBorder = 'border-red-500'; progressBarColor = 'bg-red-600'; speechBubbleClass = 'border-red-500 text-red-600 font-bold'; } else if (overBudgetCategories.length > 0) { cowMood = 'warning'; cowMessage = `Moo! Ada kategori over budget!`; appBg = 'bg-orange-50'; speechBubbleClass = 'border-orange-400 text-orange-600 font-bold'; } else if (almostOverBudgetCategories.length > 0) { cowMood = 'warning'; cowMessage = `Moo! Hati-hati ya.`; appBg = 'bg-yellow-50'; speechBubbleClass = 'border-yellow-500 text-yellow-700 font-bold'; } else if (balance < (activeBudget * 0.2) && activeBudget > 0) { cowMood = 'annoyed'; cowMessage = "Moo... Uang menipis."; speechBubbleClass = `${currentTheme.border} ${currentTheme.text} font-extrabold text-lg border-4`; }
  if (viewArchiveData) { cowMessage = `Arsip: ${viewArchiveData.period}`; appBg = 'bg-gray-100'; }

  const chartData = useMemo(() => { const data = {}; let total = 0; activeExpenses.forEach(e => { const amount = parseFloat(e.amount) || 0; if (amount > 0) { const cat = e.category || 'Tanpa Kategori'; data[cat] = (data[cat] || 0) + amount; total += amount; } }); const sortedEntries = Object.entries(data).sort(([,a], [,b]) => b - a); const baseHue = THEME_HUES[themeKey] || 330; const count = sortedEntries.length; return sortedEntries.map(([name, value], index) => { const startL = 40; const endL = 85; const step = count > 1 ? (endL - startL) / (count - 1) : 0; const l = startL + (step * index); return { name, value, percentage: total > 0 ? ((value / total) * 100).toFixed(1) : 0, color: `hsl(${baseHue}, 85%, ${l}%)` }; }); }, [activeExpenses, themeKey]);
  const gradientString = useMemo(() => { if (chartData.length === 0) return 'conic-gradient(#e5e7eb 0% 100%)'; let currentDeg = 0; const gradients = chartData.map(d => { const start = currentDeg; const percent = parseFloat(d.percentage); currentDeg += percent; return `${d.color} ${start}% ${currentDeg}%`; }); return `conic-gradient(${gradients.join(', ')})`; }, [chartData]);

  // Actions (Condensed)
  const updateArchive = (d) => { if (!viewArchiveData) return; const n = { ...viewArchiveData, ...d }; if (d.expenses || d.budget) { const e = d.expenses || n.expenses; const b = d.budget !== undefined ? d.budget : n.budget; const t = e.reduce((a, c) => a + (parseFloat(c.amount) || 0), 0); n.totalExpenses = t; n.balance = b - t; } setViewArchiveData(n); setArchives(archives.map(a => a.id === viewArchiveData.id ? n : a)); };
  const handleKeyDown = (e) => { if (e.key === 'Enter') { e.preventDefault(); const i = Array.from(document.querySelectorAll('input:not([type="hidden"]), select')); const idx = i.indexOf(e.target); if (idx > -1 && idx < i.length - 1) { i[idx + 1].focus(); if (['text','number'].includes(i[idx+1].type)) i[idx+1].select(); } } };
  const formatNumber = (n) => new Intl.NumberFormat('id-ID').format(n); const formatRupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
  const guessUnitFromCategory = (c) => { if (!c) return 'pcs'; const l = c.toLowerCase(); if (l.includes('galon')) return 'galon'; if (l.includes('liter') || l.includes('bensin')) return 'liter'; if (l.includes('token') || l.includes('pulsa')) return '-'; if (l.includes('kg')) return 'kg'; return 'pcs'; };
  const handleCategoryBudgetChange = (c, v) => { const val = parseFloat(v.replace(/\D/g, '')) || 0; if (viewArchiveData) updateArchive({ categoryBudgets: { ...viewArchiveData.categoryBudgets, [c]: val } }); else setCategoryBudgets(p => ({ ...p, [c]: val })); };
  const handleMainBudgetChange = (v) => { const val = parseFloat(v.replace(/\D/g, '')) || 0; if (viewArchiveData) updateArchive({ budget: val }); else setBudget(val); };
  const handleAddCategoryToBudget = (c) => { if (viewArchiveData) updateArchive({ categoryBudgets: { ...viewArchiveData.categoryBudgets, [c]: 0 } }); else { if (!visibleBudgetCats.includes(c)) setVisibleBudgetCats([...visibleBudgetCats, c]); } setIsAddingCat(false); };
  const handleRemoveCategoryFromBudget = (c) => { if (viewArchiveData) { const n = { ...viewArchiveData.categoryBudgets }; delete n[c]; updateArchive({ categoryBudgets: n }); } else setVisibleBudgetCats(visibleBudgetCats.filter(i => i !== c)); };
  const handleToggleFilter = (c) => setFilterCategory(filterCategory === c ? null : c);
  const handleAddCustomCategory = () => { if (newCatName.trim()) { const n = newCatName.trim(); if (!categories.includes(n)) setCategories([...categories, n]); if (viewArchiveData) updateArchive({ categoryBudgets: { ...viewArchiveData.categoryBudgets, [n]: 0 } }); else { setVisibleBudgetCats([...visibleBudgetCats, n]); setCategoryBudgets(p => ({ ...p, [n]: 0 })); } setNewCatName(""); setIsCreatingCustom(false); setIsAddingCat(false); } };
  const handleChange = (id, f, v) => { if (!viewArchiveData && f === 'date' && v) { const m = v.slice(0, 7); if (m !== lastActiveMonth) { setPendingMonth(m); setPendingRowId(id); setPendingDateValue(v); setShowManualMonthAlert(true); return; } } const logic = (r) => { if (r.id === id) { if (f === 'amount') { const val = parseFloat(v.replace(/\D/g, '')) || 0; return { ...r, [f]: val }; } if (f === 'category') { let u = CATEGORY_UNITS[v]; if (!u) u = guessUnitFromCategory(v); return { ...r, [f]: v, unit: u }; } return { ...r, [f]: v }; } return r; }; if (viewArchiveData) updateArchive({ expenses: viewArchiveData.expenses.map(logic) }); else setExpenses(expenses.map(logic)); };
  const handleConfirmManualSwitch = () => { const d = new Date(lastActiveMonth + "-01"); const label = d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }); const arc = { id: Date.now(), period: label, isoDate: lastActiveMonth, budget, categoryBudgets, expenses, totalExpenses, balance }; setArchives(p => [arc, ...p]); const tRow = expenses.find(e => e.id === pendingRowId) || {}; const nRow = { id: 1, date: pendingDateValue, item: tRow.item || '', category: tRow.category || 'Lainnya', amount: tRow.amount || 0, qty: tRow.qty || 1, unit: tRow.unit || '-' }; setExpenses([nRow]); setLastActiveMonth(pendingMonth); setShowManualMonthAlert(false); };
  const smartParseItem = (id, t) => { if (!t) return; let q = null; let u = null; let n = t; const m1 = t.match(/(.*)\s+(\d+[\.,]?\d*)\s*(kg|g|gr|liter|pcs|buah|bks|pak|kotak|porsi|gelas|btl|galon)$/i); const m2 = t.match(/(.*)\s+(\d+[\.,]?\d*)$/); if (m1) { n = m1[1].trim(); q = parseFloat(m1[2].replace(',', '.')); u = m1[3].toLowerCase(); } else if (m2) { n = m2[1].trim(); q = parseFloat(m2[2].replace(',', '.')); } if (!u) { const l = n.toLowerCase(); if (l.includes('galon')) u = 'galon'; else if (l.includes('mi') || l.includes('nasi')) u = 'porsi'; } const logic = r => (r.id === id ? { ...r, item: n, qty: q !== null ? q : r.qty, unit: u !== null ? u : r.unit } : r); if (viewArchiveData) updateArchive({ expenses: viewArchiveData.expenses.map(logic) }); else setExpenses(expenses.map(logic)); };
  const handleAddRow = () => { const target = viewArchiveData ? viewArchiveData.expenses : expenses; const id = target.length > 0 ? Math.max(...target.map(e => e.id)) + 1 : 1; const date = viewArchiveData ? (viewArchiveData.isoDate + "-01") : (lastActiveMonth + "-01"); const row = { id, date, item: '', category: 'Lainnya', amount: 0, qty: 1, unit: '-', isCustomCategory: false }; if(viewArchiveData) updateArchive({ expenses: [...target, row] }); else setExpenses([...target, row]); };
  const handleDeleteRow = (id) => { if (viewArchiveData) updateArchive({ expenses: viewArchiveData.expenses.filter(r => r.id !== id) }); else setExpenses(expenses.filter(r => r.id !== id)); };
  const toggleCategoryMode = (id) => { const logic = r => (r.id === id ? { ...r, isCustomCategory: !r.isCustomCategory, category: '' } : r); if (viewArchiveData) updateArchive({ expenses: viewArchiveData.expenses.map(logic) }); else setExpenses(expenses.map(logic)); };
  const handleDeleteArchive = (id) => { setArchives(archives.filter(a => a.id !== id)); if (viewArchiveData && viewArchiveData.id === id) setViewArchiveData(null); };
  const handleLoadArchive = (a) => { setViewArchiveData(a); setShowHistory(false); };
  const handleBackToCurrent = () => setViewArchiveData(null);
  const handleArchiveAndReset = () => { const d = new Date(lastActiveMonth + "-01"); const label = d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }); const arc = { id: Date.now(), period: label, isoDate: lastActiveMonth, budget, categoryBudgets, expenses, totalExpenses, balance }; setArchives(p => [arc, ...p]); setExpenses([]); setLastActiveMonth(getCurrentMonthISO()); setShowMonthAlert(false); };
  const handleResetData = handleArchiveAndReset; const handleKeepData = () => { setLastActiveMonth(getCurrentMonthISO()); setShowMonthAlert(false); };
  const exportToExcel = async () => { if (!window.ExcelJS || !window.saveAs) { alert("Loading Excel..."); return; } const wb = new window.ExcelJS.Workbook(); const ws = wb.addWorksheet('Laporan'); const hex = currentTheme.hex.replace('#', ''); const argb = 'FF' + hex; const hFill = { type: 'pattern', pattern: 'solid', fgColor: { argb } }; const wFont = { name: 'Arial', color: { argb: 'FFFFFFFF' }, bold: true }; const tFont = { name: 'Arial', size: 16, bold: true, color: { argb } }; ws.mergeCells('A1:G1'); const t = ws.getCell('A1'); t.value = `Laporan MooMoney - ${viewArchiveData ? viewArchiveData.period : new Date(lastActiveMonth).toLocaleDateString('id-ID', {month:'long', year:'numeric'})}`; t.font = tFont; t.alignment = { horizontal: 'center' }; ws.addRow([]); [['Total Pemasukan', activeBudget], ['Total Pengeluaran', totalExpenses], ['Sisa Saldo', balance]].forEach((d, i) => { const r = ws.addRow(['', d[0], d[1]]); r.getCell(3).numFmt = '"Rp"#,##0'; if(i===1) r.getCell(3).font = {color:{argb:'FFFF0000'}, bold:true}; if(i===2) r.getCell(3).font = {color:{argb:balance>=0?'FF008000':'FFFF0000'}, bold:true}; }); ws.addRow([]); const h = ws.addRow(['No', 'Tanggal', 'Deskripsi', 'Qty', 'Kategori', 'Jumlah']); h.eachCell(c => { c.fill=hFill; c.font=wFont; }); activeExpenses.forEach((item, idx) => { const r = ws.addRow([idx+1, item.date, item.item, `${item.qty} ${item.unit||''}`, item.category, item.amount]); r.getCell(6).numFmt = '"Rp"#,##0'; }); const buf = await wb.xlsx.writeBuffer(); const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); window.saveAs(blob, `MooMoney_${viewArchiveData ? viewArchiveData.period.replace(/ /g,'_') : 'Laporan'}.xlsx`); };
  const handleImportClick = () => { if (fileInputRef.current) fileInputRef.current.click(); };
  const handleFileImport = (e) => { const f = e.target.files[0]; if (!f) return; if (!window.XLSX) { alert("Excel system not ready."); return; } const r = new FileReader(); r.onload = (evt) => { try { const d = new Uint8Array(evt.target.result); const wb = window.XLSX.read(d, { type: 'array' }); const ws = wb.Sheets[wb.SheetNames[0]]; const json = window.XLSX.utils.sheet_to_json(ws, { header: 1 }); let hIdx = -1; for(let i=0; i<Math.min(json.length, 20); i++) { if (json[i] && json[i].join(' ').toLowerCase().includes('tanggal')) { hIdx = i; break; } } if (hIdx === -1) { alert("Format salah."); return; } const rows = json.slice(hIdx + 1); const groups = {}; rows.forEach((row) => { if (!row[1]) return; const dateStr = typeof row[1] === 'number' ? new Date(Math.round((row[1] - 25569)*86400*1000)).toISOString().split('T')[0] : row[1]; const mKey = dateStr.slice(0, 7); if (!groups[mKey]) groups[mKey] = []; groups[mKey].push({ id: Date.now()+Math.random(), date: dateStr, item: row[2]||'', category: row[4]||'Lainnya', amount: parseFloat(String(row[5]||0).replace(/[^\d]/g, ''))||0, qty: 1, unit: '-', isCustomCategory: false }); }); Object.keys(groups).forEach(k => { if(k === lastActiveMonth) setExpenses(p => [...p, ...groups[k]]); }); alert("Impor Selesai!"); } catch (err) { alert("Gagal Impor."); } }; r.readAsArrayBuffer(f); e.target.value = null; };
  const handleBackupJSON = () => { const data = { budget, themeKey, categories, visibleBudgetCats, lastActiveMonth, archives, categoryBudgets, expenses }; const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `MooMoney_Backup_${new Date().toISOString().slice(0,10)}.json`; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url); };
  const handleRestoreJSON = (e) => { const f = e.target.files[0]; if(!f) return; const r = new FileReader(); r.onload = (evt) => { try { const d = JSON.parse(evt.target.result); if(d.budget) setBudget(d.budget); if(d.expenses) setExpenses(d.expenses); alert("Data dipulihkan!"); setShowBackupModal(false); } catch(err) { alert("Gagal restore."); } }; r.readAsText(f); e.target.value = null; };
  const activeDateObj = new Date(lastActiveMonth + "-01"); const headerMonthLabel = activeDateObj.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  // CHECK AUTHENTICATION
  if (!isAuthenticated) return <GateKeeper onUnlock={() => setIsAuthenticated(true)} />;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 pb-12 ${appBg}`}>
      <NewMonthModal isOpen={showMonthAlert} onClose={handleKeepData} onExport={exportToExcel} onReset={handleArchiveAndReset} monthName={new Date().toLocaleDateString('id-ID', { month: 'long' })} />
      <ManualMonthChangeModal isOpen={showManualMonthAlert} onClose={() => setShowManualMonthAlert(false)} onConfirm={handleConfirmManualSwitch} newMonthName={pendingMonth ? new Date(pendingMonth + "-01").toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }) : ''} />
      <SummaryModal isOpen={showSummary} onClose={() => setShowSummary(false)} totalBudget={activeBudget} totalExpenses={totalExpenses} balance={balance} theme={currentTheme} />
      <HistoryModal isOpen={showHistory} onClose={() => setShowHistory(false)} archives={archives} onLoadArchive={handleLoadArchive} onDeleteArchive={handleDeleteArchive} currentMonthLabel={headerMonthLabel} />
      <BackupRestoreModal isOpen={showBackupModal} onClose={() => setShowBackupModal(false)} onBackup={handleBackupJSON} onRestoreClick={() => backupInputRef.current.click()} />
      <InstallPrompt />

      <input type="file" ref={fileInputRef} onChange={handleFileImport} accept=".xlsx, .xls" className="hidden" />
      <input type="file" ref={backupInputRef} onChange={handleRestoreJSON} accept=".json" className="hidden" />

      <div className={`w-full px-4 py-3 md:p-4 shadow-md transition-colors duration-300 ${headerBg} text-white sticky top-0 z-30`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="bg-white p-1.5 rounded-full shadow-sm"><span className="text-xl md:text-2xl leading-none">🐮</span></div>
            <div><h1 className="text-lg md:text-2xl font-bold tracking-wide leading-tight">MooMoney</h1><p className="text-[10px] md:text-xs opacity-90 font-medium">{viewArchiveData ? 'Arsip Laporan' : headerMonthLabel}</p></div>
          </div>
          <div className="flex items-center gap-2">
            {viewArchiveData && <button onClick={handleBackToCurrent} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 animate-pulse"><ArrowLeft size={16} /> KEMBALI</button>}
            <div className="hidden md:flex gap-2 mr-2">
                <button onClick={() => setShowHistory(true)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><History size={18} /></button>
                <button onClick={() => setShowSummary(true)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><FileText size={18} /></button>
                <button onClick={exportToExcel} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><Download size={18} /></button>
                <button onClick={handleImportClick} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><Upload size={18} /></button>
                <button onClick={() => setShowBackupModal(true)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><Save size={18} /></button>
            </div>
            <div className="hidden md:flex items-center gap-2">
                {!viewArchiveData && (<div className="relative"><button onClick={() => setShowThemeSelector(!showThemeSelector)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><Palette size={18} /></button>{showThemeSelector && (<div className="absolute right-0 top-12 bg-white text-gray-800 rounded-xl shadow-xl p-3 w-40 z-50 animate-in fade-in border border-gray-100"><div className="grid grid-cols-1 gap-1">{Object.entries(THEMES).map(([key, theme]) => (<button key={key} onClick={() => { setThemeKey(key); setShowThemeSelector(false); }} className={`flex items-center gap-2 px-2 py-1.5 rounded text-sm hover:bg-gray-100 ${themeKey === key ? 'font-bold bg-gray-50' : ''}`}><div className={`w-4 h-4 rounded-full ${theme.bg}`}></div> {theme.name}</button>))}</div></div>)}</div>)}
            </div>
            <div className="md:hidden relative" ref={mobileMenuRef}>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-white"><Menu size={24} /></button>
                {isMobileMenuOpen && (
                    <div className="absolute right-0 top-12 bg-white text-gray-800 rounded-xl shadow-xl p-2 w-48 z-50 border border-gray-100 animate-in fade-in slide-in-from-top-2">
                          <div className="flex flex-col gap-1">
                            <button onClick={() => { setShowHistory(true); setIsMobileMenuOpen(false); }} className="px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2"><History size={16}/> Riwayat</button>
                            <button onClick={() => { setShowSummary(true); setIsMobileMenuOpen(false); }} className="px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2"><FileText size={16}/> Laporan</button>
                            <button onClick={() => { exportToExcel(); setIsMobileMenuOpen(false); }} className="px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2"><Download size={16}/> Download Excel</button>
                            <button onClick={() => { handleImportClick(); setIsMobileMenuOpen(false); }} className="px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2"><Upload size={16}/> Import Excel</button>
                            <button onClick={() => { setShowBackupModal(true); setIsMobileMenuOpen(false); }} className="px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2"><Save size={16}/> Backup Data</button>
                            {!viewArchiveData && ( <div className="border-t border-gray-100 my-1 pt-1"> <div className="grid grid-cols-5 gap-1 px-2"> {Object.entries(THEMES).map(([key, theme]) => ( <button key={key} onClick={() => setThemeKey(key)} className={`w-6 h-6 rounded-full ${theme.bg} border-2 ${themeKey === key ? 'border-gray-600' : 'border-transparent'}`} title={theme.name} /> ))} </div> </div> )}
                          </div>
                    </div>
                )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto p-3 md:p-6 lg:p-8">
        {viewArchiveData && ( <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4 rounded shadow-sm"> <p className="font-bold flex items-center gap-2"><History size={18}/> Mode Arsip: {viewArchiveData.period}</p> <p className="text-xs">Data masa lalu (Dapat diedit).</p> </div> )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className={`bg-white rounded-3xl shadow-lg p-4 md:p-6 flex flex-col items-center justify-center border-4 ${cardBorder} text-center relative overflow-visible mt-6 lg:mt-0 transition-colors`}>
            <div className={`absolute -top-6 lg:top-4 right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-4 w-max max-w-[90%] bg-white border-2 px-3 py-2 md:px-4 md:py-2 rounded-xl rounded-b-none lg:rounded-bl-none lg:rounded-b-xl shadow-sm z-10 transition-colors text-sm md:text-base ${speechBubbleClass}`}>{cowMessage}</div>
            <CowAvatar mood={cowMood} uniqueId="main-cow" />
            <div className={`mt-2 md:mt-4 font-bold text-base md:text-lg ${cowMood === 'angry' ? 'text-red-600' : cowMood === 'warning' ? 'text-orange-600' : 'text-gray-700'}`}>Status: {cowMood === 'angry' ? 'BAHAYA' : cowMood === 'warning' ? 'WASPADA' : 'AMAN'}</div>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
              <div className={`grid grid-cols-1 ${totalExpenses > 0 ? 'md:grid-cols-2' : ''} gap-4`}>
              <div className={`bg-white rounded-2xl shadow-lg p-4 md:p-6 border-l-8 ${cardBorder} transition-colors flex flex-col justify-center`}><h2 className="text-gray-500 text-xs md:text-sm font-semibold uppercase tracking-wider mb-2">Target Budget Bulanan</h2><div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4"><div className={`hidden sm:block p-3 rounded-full ${isOverBudget ? 'bg-red-100 text-red-600' : `${currentTheme.light} ${currentTheme.text}`}`}> <TrendingUp size={24} /> </div><div className="flex-1 w-full"> <label className="text-[10px] md:text-xs text-gray-400 block mb-1">Ketuk angka untuk edit</label> <div className="relative w-full"> <span className="absolute left-0 bottom-2 text-lg md:text-2xl font-bold text-gray-400">Rp</span> <input type="text" inputMode="numeric" value={activeBudget === 0 ? '' : formatNumber(activeBudget)} placeholder="0" onChange={(e) => handleMainBudgetChange(e.target.value)} onKeyDown={handleKeyDown} disabled={!!viewArchiveData} className={`w-full pl-8 md:pl-10 pb-1 text-2xl md:text-4xl font-bold text-gray-800 border-b-2 border-dashed border-gray-300 ${currentTheme.ring} focus:outline-none bg-transparent transition-all disabled:opacity-50`} /> </div> </div></div></div>
              <div className="bg-white rounded-2xl shadow-lg p-4 md:p-5 border-l-8 border-indigo-300 transition-colors flex flex-col justify-center"><h3 className="text-gray-600 text-sm font-bold flex items-center gap-2 mb-3"> <PieChart size={16} className="text-indigo-400" /> Statistik Pengeluaran </h3>{totalExpenses > 0 ? ( <div className="flex flex-row items-center gap-4 justify-between"> <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0"> <div className="w-full h-full rounded-full shadow-inner" style={{ background: gradientString, transition: 'background 0.5s ease-in-out' }}></div> </div> <div className="flex-1 overflow-y-auto max-h-32 custom-scrollbar"> <div className="grid grid-cols-1 gap-1"> {chartData.map((d, i) => ( <div key={i} className="flex items-center justify-between text-[10px] sm:text-xs"> <div className="flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }}></span> <span className="text-gray-600 truncate max-w-[80px]">{d.name}</span> </div> <span className="font-mono text-gray-500">{d.percentage}%</span> </div> ))} </div> </div> </div> ) : ( <div className="flex flex-col items-center justify-center h-full min-h-[100px] text-gray-400"> <div className="w-20 h-20 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center mb-2"><span className="text-xs font-bold text-gray-300">0%</span></div> <span className="text-xs italic">Belum ada pengeluaran</span> </div> )}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <div className={`rounded-2xl shadow-lg p-4 md:p-5 border-l-8 ${isOverBudget ? 'bg-red-50 border-red-500' : 'bg-white border-green-400'}`}><div className="flex justify-between items-start"> <div> <p className="text-gray-500 text-xs md:text-sm font-semibold">Terpakai</p> <p className={`text-xl md:text-2xl font-bold mt-1 break-all ${isOverBudget ? 'text-red-600' : 'text-gray-800'}`}> {formatRupiah(totalExpenses)} </p> </div> <Calculator className={`w-5 h-5 md:w-6 md:h-6 ${isOverBudget ? 'text-red-300' : 'text-green-300'}`} /> </div><div className="w-full bg-gray-200/80 rounded-full h-2 mt-3 md:mt-4 overflow-hidden"> <div className={`h-2 rounded-full transition-all duration-500 ${progressBarColor}`} style={{ width: `${activeBudget > 0 ? Math.min((totalExpenses / activeBudget) * 100, 100) : 0}%` }}></div> </div><p className="text-[10px] md:text-xs text-right mt-1 text-gray-400"> {activeBudget > 0 ? ((totalExpenses/activeBudget)*100).toFixed(1) : 0}% dari budget </p></div>
              <div className="bg-white rounded-2xl shadow-lg p-4 md:p-5 border-l-8 border-blue-400"><div className="flex justify-between items-start"> <div> <p className="text-gray-500 text-xs md:text-sm font-semibold">Sisa Saldo</p> <p className={`text-xl md:text-2xl font-bold mt-1 break-all ${balance < 0 ? 'text-red-500' : 'text-blue-600'}`}> {formatRupiah(balance)} </p> </div> <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-blue-300" /> </div><p className="text-[10px] md:text-xs mt-3 md:mt-4 text-gray-400"> {balance < 0 ? 'Segera evaluasi!' : 'Aman terkendali.'} </p></div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 border border-gray-100 mb-8"><h3 className={`text-lg font-bold ${currentTheme.text} flex items-center gap-2 mb-4`}> <Wallet size={20} /> Alokasi Budget per Kategori </h3><div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{(viewArchiveData ? Object.keys(activeCategoryBudgets) : visibleBudgetCats).map((cat, idx) => { if (viewArchiveData && !activeCategoryBudgets[cat] && !expenseByCategory[cat]) return null; const spent = expenseByCategory[cat] || 0; const catBudget = activeCategoryBudgets[cat] || 0; const displaySpent = catBudget > 0 ? spent : 0; const isCatOver = catBudget > 0 && spent > catBudget; const percent = catBudget > 0 ? Math.min((spent / catBudget) * 100, 100) : 0; const isSelected = filterCategory === cat; const catCardBorder = isCatOver ? 'border-l-4 border-red-500 bg-red-50' : `border-l-4 ${currentTheme.border.replace('border-', 'border-')} ${isSelected ? 'bg-gray-50 ring-2 ring-offset-1 ' + currentTheme.ring.replace('focus:', '') : 'bg-white'}`; return ( <div key={cat} onClick={() => handleToggleFilter(cat)} className={`shadow-sm rounded-xl p-3 relative overflow-hidden border border-gray-100 ${catCardBorder} transition-all group cursor-pointer hover:shadow-md`}> {!viewArchiveData && <button onClick={(e) => { e.stopPropagation(); handleRemoveCategoryFromBudget(cat); }} className="absolute top-1 right-1 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1 z-20"><X size={14} /></button>} <div className="flex justify-between items-start mb-2 pr-4 relative"> <div> <span className="text-xs font-bold text-gray-600 truncate mr-2 block mb-1" title={cat}>{cat}</span> <span className={`text-[10px] font-mono ${isCatOver ? 'text-red-600 font-bold' : 'text-gray-400'}`}> Terpakai: {formatRupiah(displaySpent)} </span> </div> <div className="absolute top-0 right-4 scale-75 origin-top-right transform translate-x-2 -translate-y-2 pointer-events-none"> <CowAvatar mood={isCatOver ? 'angry' : 'normal'} className="w-16 h-16" uniqueId={`mini-${idx}-${cat}`} /> </div> {isSelected && <div className="absolute bottom-0 right-0 p-1"><Filter size={12} className="text-blue-500"/></div>} </div> <div className="relative mb-2 w-full mt-2" onClick={(e) => e.stopPropagation()}> <span className="absolute left-0 bottom-1 text-xs font-bold text-gray-400">Rp</span> <input type="text" inputMode="numeric" placeholder="0" value={catBudget === 0 ? '' : formatNumber(catBudget)} onChange={(e) => handleCategoryBudgetChange(cat, e.target.value)} onKeyDown={handleKeyDown} disabled={!!viewArchiveData} className={`w-full pl-6 text-right text-lg font-bold border-b border-dashed border-gray-300 focus:outline-none bg-transparent relative z-20 ${isCatOver ? 'text-red-600' : 'text-gray-700'} ${currentTheme.ring} disabled:opacity-50`} /> </div> <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden"> <div className={`h-full rounded-full transition-all duration-500 ${isCatOver ? 'bg-red-500' : currentTheme.bg}`} style={{ width: `${percent}%` }}></div> </div> {catBudget > 0 && ( <div className="flex justify-between items-center mt-1"> {isCatOver && <AlertTriangle size={10} className="text-red-500" />} <p className={`text-[9px] text-right w-full ${isCatOver ? 'text-red-500 font-bold' : 'text-gray-400'}`}> {isCatOver ? 'Over Budget!' : `Sisa: ${formatRupiah(catBudget - spent)}`} </p> </div> )} </div> ); })}{!viewArchiveData && (isAddingCat ? ( <div className={`shadow-sm rounded-xl p-3 relative overflow-hidden border border-gray-100 border-l-4 ${currentTheme.border} bg-white flex flex-col justify-center min-h-[100px]`}> {isCreatingCustom ? ( <> <p className="text-xs font-bold text-gray-500 mb-1">Nama Kategori Baru:</p> <div className="flex gap-2 items-center"> <input ref={newCatInputRef} type="text" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') handleAddCustomCategory(); if (e.key === 'Escape') setIsCreatingCustom(false); }} placeholder="..." className={`w-full border-b-2 ${currentTheme.border} focus:outline-none text-sm py-1 bg-transparent`} /> <button onClick={handleAddCustomCategory} className="text-green-500 hover:text-green-700 p-1"><Check size={16} /></button> <button onClick={() => setIsCreatingCustom(false)} className="text-red-400 hover:text-red-600 p-1"><X size={16} /></button> </div> </> ) : ( <> <div className="flex justify-between items-center mb-2 pb-1 border-b border-gray-50"> <p className="text-xs font-bold text-gray-500">Pilih Kategori:</p> <button onClick={() => setIsAddingCat(false)} className="text-gray-400 hover:text-red-500"><X size={14} /></button> </div> <div className="flex-1 overflow-y-auto max-h-[120px] custom-scrollbar pr-1"> <div className="grid grid-cols-1 gap-1"> {categories.filter(c => !visibleBudgetCats.includes(c)).map(cat => ( <button key={cat} onClick={() => handleAddCategoryToBudget(cat)} className={`text-left text-xs px-2 py-1.5 rounded hover:bg-gray-50 ${currentTheme.text} transition-colors flex items-center justify-between group`}> {cat} <Plus size={10} className="opacity-0 group-hover:opacity-100" /> </button> ))} <button onClick={() => setIsCreatingCustom(true)} className="text-left text-xs px-2 py-1.5 rounded hover:bg-pink-50 text-pink-500 font-bold flex items-center gap-1 mt-1 border-t border-gray-50 pt-2"> <Plus size={10} /> Buat Kategori Sendiri </button> </div> </div> </> )} </div> ) : ( <button onClick={() => setIsAddingCat(true)} className="border-2 border-dashed border-gray-300 rounded-xl p-3 flex flex-col items-center justify-center text-gray-400 hover:border-pink-400 hover:text-pink-500 transition-colors min-h-[100px]"> <Plus size={24} /> <span className="text-xs font-bold mt-1">Tambahkan Kategori</span> </button> ))}</div></div>
        <div className={`bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8`}><div className={`p-3 md:p-4 ${currentTheme.light} border-b border-gray-100 flex flex-wrap justify-between items-center gap-2 transition-colors`}> <h3 className={`font-bold ${currentTheme.text} flex items-center gap-2 text-sm md:text-base`}> <span className="bg-white/50 p-1 rounded">📝</span> <span className="hidden sm:inline">Catatan Pengeluaran</span> {filterCategory && ( <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full flex items-center gap-1"> Filter: {filterCategory} <button onClick={() => setFilterCategory(null)}><XCircle size={12}/></button> </span> )} <span className="inline sm:hidden">Daftar</span> </h3> <button onClick={handleAddRow} className={`${currentTheme.bg} ${currentTheme.hover} text-white px-2 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium flex items-center gap-1 md:gap-2 transition-colors shadow-md active:scale-95`}> <Plus size={14} className="md:w-4 md:h-4" /> <span className="hidden sm:inline">Tambah Baris</span><span className="inline sm:hidden">Tambahkan</span> </button> </div><div className="w-full"><table className="w-full text-left border-collapse table-fixed"><thead> <tr className="text-gray-900 text-[10px] md:text-sm uppercase tracking-wider"> <th className={`p-1 md:p-4 w-[8%] md:w-12 text-center ${currentTheme.table.header[0]} text-white rounded-tl-xl`}>No</th> <th className={`p-1 md:p-4 w-[19%] md:w-28 ${currentTheme.table.header[1]} text-gray-900`}>Tanggal</th> <th className={`p-1 md:p-4 w-[21%] md:w-auto ${currentTheme.table.header[2]} text-gray-900`}>Deskripsi Item</th> <th className={`p-1 md:p-4 w-[10%] md:w-20 text-center ${currentTheme.table.header[3]} text-gray-900`}>Qty</th> <th className={`p-1 md:p-4 w-[14%] md:w-44 ${currentTheme.table.header[4]} text-gray-900`}>Kategori</th> <th className={`p-1 md:p-4 w-[20%] md:w-32 text-right ${currentTheme.table.header[5]} text-gray-900`}>Jumlah (Rp)</th> <th className={`p-1 md:p-4 w-[8%] md:w-16 text-center ${currentTheme.table.header[6]} text-gray-900 rounded-tr-xl`}>Aksi</th> </tr> </thead><tbody className="divide-y divide-gray-100">{filteredExpenses.length === 0 ? ( <tr><td colSpan="7" className="p-8 text-center text-gray-400 italic text-sm">{filterCategory ? `Belum ada pengeluaran di kategori ${filterCategory}` : 'Belum ada pengeluaran. Sapi senang! 🐮'}</td></tr> ) : ( filteredExpenses.map((row, index) => ( <tr key={row.id} className="hover:bg-gray-50 transition-colors group"> <td className={`p-1 md:p-4 text-center text-gray-900 font-mono text-[10px] md:text-xs ${currentTheme.table.cell[0]}`}>{index + 1}</td> <td className={`p-1 md:p-2 ${currentTheme.table.cell[1]}`}><input type="date" value={row.date} onChange={(e) => handleChange(row.id, 'date', e.target.value)} onKeyDown={handleKeyDown} className={`w-full p-1 md:p-2 rounded border border-transparent hover:border-gray-900/20 ${currentTheme.ring} focus:bg-white focus:outline-none bg-transparent transition-all text-[10px] md:text-sm text-gray-900`} /></td> <td className={`p-1 md:p-2 ${currentTheme.table.cell[2]}`}><input type="text" placeholder="Contoh: Duku" value={row.item} onChange={(e) => handleChange(row.id, 'item', e.target.value)} onBlur={(e) => smartParseItem(row.id, e.target.value)} onKeyDown={handleKeyDown} className={`w-full p-1 md:p-2 rounded border border-transparent hover:border-gray-900/20 ${currentTheme.ring} focus:bg-white focus:outline-none bg-transparent transition-all font-medium text-[10px] md:text-sm text-gray-900 placeholder-gray-500`} /></td> <td className={`p-1 md:p-2 ${currentTheme.table.cell[3]}`}><div className="flex flex-col items-center gap-0.5"><input type="number" min="0.1" step="0.1" placeholder="1" value={row.qty} onChange={(e) => handleChange(row.id, 'qty', e.target.value)} onKeyDown={handleKeyDown} className={`w-full p-1 md:p-2 text-center rounded border border-transparent hover:border-gray-900/20 ${currentTheme.ring} focus:bg-white focus:outline-none bg-transparent transition-all font-mono text-[10px] md:text-sm text-gray-900`} /><input type="text" placeholder="pcs/kg" value={row.unit || ''} onChange={(e) => handleChange(row.id, 'unit', e.target.value)} onKeyDown={handleKeyDown} className="w-full text-center bg-transparent text-[8px] md:text-xs text-gray-900 border-none p-0 focus:ring-0 hover:text-pink-800 focus:text-pink-900 placeholder-gray-600" /></div></td> <td className={`p-1 md:p-2 ${currentTheme.table.cell[4]}`}> <div className="flex gap-1 md:gap-2 items-center"> {row.isCustomCategory && !viewArchiveData ? ( <input type="text" placeholder="Ketik..." value={row.category} autoFocus onChange={(e) => handleChange(row.id, 'category', e.target.value)} onKeyDown={handleKeyDown} className={`w-full p-1 md:p-2 rounded border border-gray-900/20 ${currentTheme.ring} focus:bg-white focus:outline-none bg-transparent transition-all text-[10px] md:text-sm text-gray-900 placeholder-gray-300`} /> ) : ( <select value={row.category} onChange={(e) => handleChange(row.id, 'category', e.target.value)} onKeyDown={handleKeyDown} className={`w-full p-1 md:p-2 rounded border border-transparent hover:border-gray-900/20 ${currentTheme.ring} focus:bg-white focus:outline-none bg-transparent transition-all text-[10px] md:text-sm text-gray-900 cursor-pointer appearance-none`}> <option value="">Pilih</option> {categories.map((cat) => ( <option key={cat} value={cat}>{cat}</option> ))} </select> )} <button onClick={() => toggleCategoryMode(row.id)} className={`hidden md:block p-1.5 md:p-2 rounded-full text-gray-800 hover:bg-white/40 transition-all flex-shrink-0`} title={row.isCustomCategory ? "Pilih dari daftar" : "Ketik sendiri"}>{row.isCustomCategory ? <List size={14} className="md:w-4 md:h-4" /> : <Edit2 size={14} className="md:w-4 md:h-4" />}</button> </div> </td> <td className={`p-1 md:p-2 ${currentTheme.table.cell[5]}`}><input type="text" inputMode="numeric" placeholder="0" value={row.amount === 0 ? '' : formatNumber(row.amount)} onChange={(e) => handleChange(row.id, 'amount', e.target.value)} onKeyDown={handleKeyDown} enterKeyHint="done" className={`w-full p-1 md:p-2 text-right rounded border border-transparent hover:border-gray-900/20 ${currentTheme.ring} focus:bg-white focus:outline-none bg-transparent transition-all font-mono font-medium text-[10px] md:text-sm text-gray-900`} /></td> <td className={`p-1 md:p-4 text-center ${currentTheme.table.cell[6]} rounded-br-xl`}><button onClick={() => handleDeleteRow(row.id)} className="text-gray-900 hover:text-red-600 transition-colors p-1 rounded hover:bg-white/40" title="Hapus Baris"><Trash2 size={14} className="md:w-[18px] md:h-[18px]" /></button></td> </tr> )) )}</tbody><tfoot className="bg-gray-50 font-bold text-gray-700"><tr><td colSpan="5" className="p-1 md:p-4 text-right uppercase text-[10px] md:text-xs tracking-wider text-gray-500">Total</td><td className={`p-1 md:p-4 text-right text-[10px] md:text-lg ${isOverBudget ? 'text-red-600' : currentTheme.text}`}>{formatRupiah(totalExpenses)}</td><td></td></tr></tfoot></table></div></div>
        <div className="text-center mt-8 pb-8 text-gray-400 text-xs md:text-sm">Dibuat dengan 💖 oleh Asisten AI-mu | <span className={`${currentTheme.text}`}>Hemat pangkal kaya!</span></div>
      </div>
    </div>
  );
};

export default SapiFinanceApp;