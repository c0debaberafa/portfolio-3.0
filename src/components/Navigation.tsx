export default function Navigation() {
  return (
    <div className="sticky top-0 mx-auto max-w-5-xl px-4">
      <header className="py-4 gap-8">
        <div className="flex flex-col items-center gap-2">
          <nav className="flex gap-4 text-sm ">
            <a className="text-white/40 hover:text-white transition-colors">
              about
            </a>
            <a className="text-white/40 hover:text-white transition-colors">
              experience
            </a>
            <a className="text-white/40 hover:text-white transition-colors">
              projects
            </a>
          </nav>
        </div>
      </header>
    </div>
  );
}
