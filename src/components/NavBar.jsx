import { Link } from "react-router-dom";

export default function NavBar() {
    return (
        <nav className="flex justify-between items-center max-w-6xl mx-auto py-8 px-4 border-b border-white/10">
            <Link to="/" className="font-pixel text-2xl tracking-tighter uppercase">Berdia</Link>
            <div className="flex gap-8 font-nothing text-[10px] uppercase tracking-[0.3em] text-white/40">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <Link to="/about" className="hover:text-white transition-colors">About</Link>
            </div>
        </nav>
    );
}