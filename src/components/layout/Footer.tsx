export function Footer() {
  return (
    <footer className="border-t border-fuchsia-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌈</span>
            <span className="font-bold bg-gradient-to-r from-fuchsia-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
              queerit
            </span>
          </div>
          <p className="text-sm text-zinc-500">
            A safe space for the queer community. Built with pride.
          </p>
        </div>
      </div>
    </footer>
  );
}
