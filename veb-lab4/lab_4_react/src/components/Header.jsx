function Header({ theme, toggleTheme }) {
  return (
    <header className="bg-slate-900 text-white p-8 shadow-lg border-b-4 border-blue-500">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-white">
            Гудаш Максим
          </h1>
          <p className="text-blue-400 text-lg mt-1 font-medium">
            Cybersecurity Student & DevSecOps Enthusiast
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 px-4 py-1.5 rounded-full text-sm font-semibold transition cursor-pointer"
          >
            {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
          </button>

          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-4 py-1.5 rounded-full text-sm font-semibold">
            КБ-205 | ЛПНУ
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;