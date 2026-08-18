import type { Diagnosis, FinancialData } from "../types";

interface ResultProps { data: FinancialData; diagnosis: Diagnosis; onNewSimulation: () => void; }
const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Result({ data, diagnosis, onNewSimulation }: ResultProps) {
  return <main className="mx-auto max-w-4xl px-6 py-10">
    <div className="mb-8 text-center"><span className="text-5xl">✨</span><h1 className="mt-4 text-3xl font-bold text-slate-800 dark:text-white">Seu diagnóstico financeiro</h1><p className="mt-2 text-slate-500">Analisamos seus dados e encontramos alguns insights.</p></div>
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-900"><p className="text-sm text-slate-500">Renda</p><p className="mt-2 text-2xl font-bold">{money(data.income)}</p></div>
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-900"><p className="text-sm text-slate-500">Disponível</p><p className="mt-2 text-2xl font-bold text-green-500">{money(diagnosis.savings)}</p></div>
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-900"><p className="text-sm text-slate-500">Situação</p><p className="mt-2 text-2xl font-bold text-pink-500">{diagnosis.level}</p></div>
    </div>
    <div className="mt-6 rounded-3xl bg-white p-8 shadow dark:bg-slate-900"><h2 className="text-xl font-bold">Análise</h2><p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{diagnosis.summary}</p><div className="mt-6"><p className="font-semibold">Capacidade de economia</p><div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-pink-500 transition-all" style={{ width: `${Math.min(Math.max(diagnosis.percentage, 0), 100)}%` }} /></div><p className="mt-2 text-sm text-slate-500">{diagnosis.percentage.toFixed(1)}% da sua renda</p></div></div>
    <div className="mt-6 rounded-3xl bg-white p-8 shadow dark:bg-slate-900"><h2 className="text-xl font-bold">Recomendações 💡</h2><div className="mt-4 space-y-3">{diagnosis.suggestions.map((suggestion, index) => <div key={index} className="rounded-xl bg-pink-50 p-4 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{suggestion}</div>)}</div></div>
    <div className="mt-8 text-center"><button onClick={onNewSimulation} className="rounded-xl bg-pink-500 px-8 py-3 font-semibold text-white hover:bg-pink-600">Nova simulação</button></div>
  </main>;
}
