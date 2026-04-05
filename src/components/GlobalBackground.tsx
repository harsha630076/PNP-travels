const GlobalBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-900">
      {/* Large diffuse circle on the left */}
      <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] min-w-[400px] min-h-[400px] rounded-full border border-indigo-400/20 bg-gradient-to-tr from-indigo-800/40 to-slate-700/50 shadow-[0_0_80px_rgba(0,0,0,0.4)] backdrop-blur-3xl opacity-90" />
      
      {/* Medium circle bottom left */}
      <div className="absolute bottom-[-10%] left-[10%] w-[25vw] h-[25vw] min-w-[250px] min-h-[250px] rounded-full border border-sky-400/20 bg-gradient-to-bl from-sky-800/50 to-slate-700/20 shadow-xl backdrop-blur-md opacity-80" />

      {/* Scattered varied circles on the right */}
      <div className="absolute top-[15%] right-[5%] w-32 h-32 rounded-full border border-purple-400/30 bg-gradient-to-br from-purple-800/50 to-white/10 shadow-2xl opacity-90" />
      <div className="absolute top-[40%] right-[18%] w-16 h-16 rounded-full border border-pink-400/30 bg-gradient-to-tl from-pink-800/50 to-transparent shadow-lg opacity-100" />
      <div className="absolute bottom-[25%] right-[8%] w-48 h-48 rounded-full border border-amber-400/30 bg-gradient-to-bl from-amber-800/40 to-white/10 shadow-2xl opacity-80" />
      <div className="absolute bottom-[8%] right-[25%] w-24 h-24 rounded-full border border-emerald-400/30 bg-gradient-to-tr from-emerald-800/40 to-transparent shadow-lg opacity-90" />

      {/* Subtle overlay noise/dots */}
      <div 
        className="absolute inset-0 z-0 bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" 
        aria-hidden="true" 
      />
    </div>
  );
};

export default GlobalBackground;
