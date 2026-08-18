import type { Simulation } from "../types";

interface HistoryProps { simulations: Simulation[]; onBack: () => void; onDelete: (id: string) => void; onOpen: (simulation: Simulation) => void; }
const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function History({ simulations, onBack, onDelete, onOpen }: HistoryProps) {
  return <main className="mx-auto max-w-5xl px-6 py-10">
    <div className="mb-8 flex items-center justify-between gap-4"><div><h1 className="text-3xl font-bold text-slate-800 dark:text-white">Histórico</h1><p className="mt-2 text-slate-500">Suas simulações anteriores.</p></div><button onClick={onBack} className="rounded-xl border border-slate-200 px-5 py-3 dark:border-slate-700">Voltar</button></div>
    {simulations.length === 0 ? <div className="rounded-3xl bg-white p-12 text-center shadow dark:bg-slate-900"><p className="text-5xl">📊</p><h2 className="mt-4 text-xl font-bold">Nenhuma simulação ainda</h2><p className="mt-2 text-slate-500">Faça sua primeira análise financeira.</p></div> : <div className="space-y-4">{simulations.map((simulation) => <article key={simulation.id} className="rounded-2xl bg-white p-6 shadow dark:bg-slate-900"><div className="flex flex-col justify-between gap-4 md:flex-row"><div><h2 className="text-xl font-bold">{simulation.goal}</h2><p className="mt-1 text-sm text-slate-500">{new Date(simulation.createdAt).toLocaleString("pt-BR")}</p><div className="mt-4 flex flex-wrap gap-4 text-sm"><span>Renda: <strong>{money(simulation.income)}</strong></span><span>Economia: <strong>{money(simulation.diagnosis.savings)}</strong></span><span>Situação: <strong>{simulation.diagnosis.level}</strong></span></div></div><div className="flex gap-2 self-start"><button onClick={() => onOpen(simulation)} className="rounded-xl bg-pink-100 px-4 py-2 text-sm font-medium text-pink-600 hover:bg-pink-200 dark:bg-slate-800 dark:text-pink-300">Ver</button><button onClick={() => onDelete(simulation.id)} className="rounded-xl px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950">Excluir</button></div></div></article>)}</div>}
  </main>;
}
