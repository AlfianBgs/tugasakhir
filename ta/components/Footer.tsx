export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] py-6 px-4 md:px-8 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#64748B]">
        <div className="font-[var(--font-inter)] font-bold text-[#0F172A] text-lg">
          ShowCase<span className="text-[#4F46E5]">Mabar</span>
        </div>
        <p className="text-center md:text-right">
          © 2026 ShowCaseMabar Komunitas Mabar Gaming.
        </p>
      </div>
    </footer>
  );
}
