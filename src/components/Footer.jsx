function Footer() {
  return (
    <footer className="py-20 border-t border-black/[0.03] bg-transparent text-center">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center gap-10">
          <div className="w-16 h-16 bg-zinc-950 rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-white font-black text-2xl font-display">F</span>
          </div>
          <div className="space-y-4">
            <p className="text-zinc-950 font-black text-[11px] uppercase tracking-[0.4em]">© 2026 MUHAMMAD FARIS ABQARI</p>
            <p className="text-zinc-400 text-sm font-medium italic">Architecting the future of data intelligence.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;