export default function Footer() {
    return (
        <footer className="max-w-6xl mx-auto mt-20 p-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div className="space-y-2">
                <h2 className="font-pixel text-white/20 text-xs uppercase tracking-widest">Copyright</h2>
                <p className="font-nothing text-xl">© 2026 Berdia Bekauri</p>
            </div>
            
            <div className="max-w-md">
                <h2 className="font-pixel text-white/20 text-xs uppercase tracking-widest mb-4">Inquiries</h2>
                <h3 className="font-nothing text-xl md:text-3xl font-semibold tracking-tighter leading-tight">
                    Have a question? Send a mail to <br />
                    <a href="mailto:berdiabekauri5@gmail.com" className="text-white hover:text-white/60 transition-all break-all underline underline-offset-8 decoration-1">
                        berdiabekauri5@gmail.com
                    </a>
                </h3>
            </div>
        </footer>
    );
}