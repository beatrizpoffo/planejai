import { useState } from "react";
import type { FinancialData } from "../types";

interface FinancialFormProps { onSubmit: (data: FinancialData) => void; }

export function FinancialForm({ onSubmit }: FinancialFormProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FinancialData>({ income: 0, housing: 0, food: 0, transport: 0, leisure: 0, other: 0, goal: "", goalValue: 0 });

  function updateNumber(field: keyof FinancialData, value: string) {
    setForm((previous) => ({ ...previous, [field]: Number(value) }));
  }
  function nextStep() {
    if (step === 1 && form.income <= 0) { alert("Informe uma renda mensal válida."); return; }
    setStep((previous) => Math.min(previous + 1, 3));
  }
  function previousStep() { setStep((previous) => Math.max(previous - 1, 1)); }
  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.goal.trim()) { alert("Informe seu objetivo financeiro."); return; }
    if (form.goalValue <= 0) { alert("Informe um valor válido para o objetivo."); return; }
    onSubmit(form);
  }
  const expenseFields = [["housing", "Moradia"], ["food", "Alimentação"], ["transport", "Transporte"], ["leisure", "Lazer"], ["other", "Outros"]] as const;
  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-xl shadow-pink-100 dark:bg-slate-900 dark:shadow-none">
      <div className="mb-8"><div className="mb-3 flex justify-between text-sm text-slate-500"><span>Etapa {step} de 3</span><span>{Math.round((step / 3) * 100)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-pink-500 transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} /></div></div>
      {step === 1 && <section><h2 className="mb-2 text-2xl font-bold text-slate-800 dark:text-white">Vamos começar 💰</h2><p className="mb-6 text-slate-500">Qual é a sua renda mensal?</p><label className="mb-2 block text-sm font-medium">Renda mensal</label><input type="number" min="0" step="0.01" value={form.income || ""} onChange={(e) => updateNumber("income", e.target.value)} placeholder="Ex.: 3000" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-pink-400 dark:border-slate-700 dark:bg-slate-800" /></section>}
      {step === 2 && <section><h2 className="mb-2 text-2xl font-bold text-slate-800 dark:text-white">Seus gastos 📊</h2><p className="mb-6 text-slate-500">Estime quanto você gasta por mês.</p><div className="grid gap-4 sm:grid-cols-2">{expenseFields.map(([field, label]) => <div key={field}><label className="mb-2 block text-sm font-medium">{label}</label><input type="number" min="0" step="0.01" value={form[field] || ""} onChange={(e) => updateNumber(field, e.target.value)} placeholder="R$ 0,00" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-pink-400 dark:border-slate-700 dark:bg-slate-800" /></div>)}</div></section>}
      {step === 3 && <section><h2 className="mb-2 text-2xl font-bold text-slate-800 dark:text-white">Seu objetivo 🎯</h2><p className="mb-6 text-slate-500">O que você deseja alcançar?</p><label className="mb-2 block text-sm font-medium">Objetivo financeiro</label><input type="text" value={form.goal} onChange={(e) => setForm((previous) => ({ ...previous, goal: e.target.value }))} placeholder="Ex.: Comprar um notebook" className="mb-4 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-pink-400 dark:border-slate-700 dark:bg-slate-800" /><label className="mb-2 block text-sm font-medium">Valor necessário</label><input type="number" min="0" step="0.01" value={form.goalValue || ""} onChange={(e) => updateNumber("goalValue", e.target.value)} placeholder="Ex.: 5000" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-pink-400 dark:border-slate-700 dark:bg-slate-800" /></section>}
      <div className="mt-8 flex justify-between gap-4">{step > 1 ? <button type="button" onClick={previousStep} className="rounded-xl border border-slate-200 px-6 py-3 font-medium dark:border-slate-700">Voltar</button> : <div />}{step < 3 ? <button type="button" onClick={nextStep} className="rounded-xl bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600">Continuar</button> : <button type="submit" className="rounded-xl bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600">Gerar diagnóstico ✨</button>}</div>
    </form>
  );
}
