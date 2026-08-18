interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onHistory: () => void;
  onHome: () => void;
}

export function Header({ darkMode, onToggleTheme, onHistory, onHome }: HeaderProps) {
  return (
    <header className="border-b border-pink-100 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button onClick={onHome} className="text-2xl font-bold text-pink-500">Planej.ai</button>
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={onHistory} className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-pink-50 dark:text-slate-300 dark:hover:bg-slate-800">Histórico</button>
          <button onClick={onToggleTheme} className="rounded-xl bg-pink-100 px-3 py-2 text-sm font-medium text-pink-600 hover:bg-pink-200 dark:bg-slate-800 dark:text-pink-300">
            {darkMode ? "☀️ Claro" : "🌙 Escuro"}
          </button>
        </div>
      </div>
    </header>
  );
}
