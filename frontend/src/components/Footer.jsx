export default function Footer() {
  return (
    <footer className="border-t border-white/6 py-8 text-center text-sm text-zinc-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p>© 2026 Ezinne Iroha Kalu. Built with precision.</p>
        <div className="mt-4 flex justify-center gap-6 text-base text-zinc-300">
          <a href="https://linkedin.com/in/ezinne-kalu-a2731778" target="_blank" rel="noreferrer" className="transition hover:text-lime-300">LinkedIn</a>
          <a href="mailto:ireneiroha@gmail.com" className="transition hover:text-lime-300">Email</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-lime-300">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
