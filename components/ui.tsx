import React from 'react';

export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-cyber-800 border border-cyber-700/50 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl ${className}`}>
    {children}
  </div>
);

export const Badge = ({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'danger' | 'success' | 'warning' | 'accent' }) => {
  const colors = {
    default: 'bg-cyber-700 text-gray-300 border-gray-600',
    danger: 'bg-red-500/10 text-red-400 border-red-500/30',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    accent: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  };
  return (
    <span className={`px-2 py-0.5 text-xs font-mono font-bold border rounded ${colors[variant]}`}>
      {children}
    </span>
  );
};

export const Button = ({ onClick, children, variant = 'primary', disabled = false, className = '' }: any) => {
  const variants: any = {
    primary: 'bg-cyber-500 hover:bg-cyber-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]',
    danger: 'bg-cyber-danger hover:bg-red-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]',
    outline: 'border border-cyber-500 text-cyber-400 hover:bg-cyber-500/10',
    ghost: 'text-gray-400 hover:text-white hover:bg-white/5'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
