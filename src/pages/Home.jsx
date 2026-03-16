import HolyGames from "../assets/holygames.jpg"

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] animate-in fade-in duration-700">
      <div className="md:col-span-3 md:row-span-2 bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-end relative overflow-hidden">
        <div className="relative z-10">
          <p className="font-pixel text-white/30 text-[10px] uppercase tracking-[0.4em] mb-4">Featured Project</p>
          <a href='https://holygames-jlw7hyffd-berdia27programers-projects.vercel.app/' className="text-6xl md:text-9xl font-normal tracking-tight leading-[0.8] mb-4 font-serif italic">
            Holy<br />Games
          </a>
          <p className="text-white/40 font-nothing text-lg max-w-sm italic">Viral gaming platform. Built with React.</p>
        </div>
        <div className="absolute top-8 right-8 w-20 h-20 bg-white/5 rounded-full border border-white/10 flex items-center justify-center overflow-hidden">
          <img src={HolyGames} alt="HolyGames Logo" className="w-12 h-12 object-contain" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent z-0" />
      </div>

      <div className="md:col-span-1 md:row-span-2 bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-between group hover:border-white/30 transition-all flex justify-center items-center">
        <div>
          <h3 className="text-4xl font-normal font-serif leading-none italic">Facebook<br/>Clone</h3>
          <p className="text-[10px] text-white/40 font-pixel uppercase mt-4 tracking-widest">Full-Stack Social</p>
        </div>
      </div>

      <div className="md:col-span-2 md:row-span-1 bg-white text-black rounded-[2.5rem] p-8 flex flex-col justify-center">
        <p className="font-pixel text-[10px] uppercase tracking-[0.3em] mb-2 opacity-50">E-Commerce</p>
        <h3 className="text-3xl font-normal font-serif tracking-tight leading-none">Global Store</h3>
      </div>

      <div className="md:col-span-2 md:row-span-1 bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-center relative overflow-hidden group">
        <div className="relative z-10">
          <p className="font-pixel text-white/30 text-[10px] uppercase tracking-[0.4em] mb-2">Internal</p>
          <h3 className="text-3xl font-normal font-serif tracking-tight italic">Portfolio v2.0</h3>
        </div>
        <div className="absolute inset-0 bg-white/[0.02] group-hover:bg-white/[0.05] transition-colors" />
      </div>
    </div>
  );
}