import img from "../assets/image.png"

export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-10 md:py-20 px-4 font-nothing">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="aspect-square bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden relative group">
           <img src={img} alt="Profile" className="w-full h-full object-cover grayscale opacity-80" />
        </div>
        
        <div className="flex flex-col gap-6">
          <h2 className="text-5xl md:text-7xl font-normal font-serif leading-none italic">The<br/>Developer.</h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Berdia Bekauri. 13-year-old Full-Stack Engineer based in Georgia. 
            Mastering <span className="text-white">React</span> and <span className="text-white">React Native</span>.
          </p>
          
          <div className="p-6 bg-[#0a0a0a] border-l-2 border-white rounded-r-2xl">
            <p className="text-sm font-pixel text-white/40 uppercase tracking-[0.3em] mb-2">Vision</p>
            <p className="text-2xl font-normal font-serif tracking-tighter italic">Harvard University 2031</p>
          </div>
        </div>
      </div>
    </div>
  );
}