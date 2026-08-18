import { useEffect, useState } from "react";
import { FinancialForm } from "./components/FinancialForm";
import { Header } from "./components/Header";
import { History } from "./components/History";
import { Result } from "./components/Result";
import type { Diagnosis, FinancialData, Simulation } from "./types";

type Page = "home" | "result" | "history";
const STORAGE_KEY = "planejai-simulacoes";
const THEME_KEY = "planejai-theme";

function generateDiagnosis(data: FinancialData): Diagnosis {
  const totalExpenses = data.housing + data.food + data.transport + data.leisure + data.other;
  const savings = data.income - totalExpenses;
  const percentage = data.income > 0 ? (savings / data.income) * 100 : 0;
  let level: Diagnosis["level"];
  if (percentage >= 30) level = "Excelente";
  else if (percentage >= 20) level = "Saudável";
  else if (percentage >= 0) level = "Atenção";
  else level = "Crítico";
  const suggestions: string[] = [];
  if (percentage >= 20) suggestions.push("Você possui uma boa margem para economizar. Considere direcionar parte dela para uma reserva de emergência.");
  if (data.leisure > data.income * 0.15) suggestions.push("Seus gastos com lazer estão relativamente altos. Avalie reduzir uma parte temporariamente para acelerar seu objetivo.");
  if (data.housing > data.income * 0.3) suggestions.push("Sua moradia representa uma parcela significativa da renda. Procure oportunidades para reduzir esse custo.");
  if (savings <= 0) suggestions.push("Seus gastos estão consumindo toda a sua renda. Comece identificando pequenas despesas que podem ser reduzidas.");
  if (data.goalValue > 0 && savings > 0) {
    const months = Math.ceil(data.goalValue / savings);
    suggestions.push(`Mantendo uma economia de ${savings.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} por mês, seu objetivo pode levar aproximadamente ${months} ${months === 1 ? "mês" : "meses"} para ser alcançado.`);
  }
  suggestions.push(`Acompanhe mensalmente seu progresso em direção ao objetivo "${data.goal}".`);
  const formattedSavings = savings.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return { savings, percentage, level, summary: savings >= 0 ? `Depois de considerar seus gastos, você possui aproximadamente ${formattedSavings} disponíveis por mês. Seu objetivo atual é ${data.goal}.` : "Seus gastos estão acima da sua renda mensal. Antes de focar no objetivo, o ideal é reorganizar seu orçamento para recuperar uma margem positiva.", suggestions };
}

function readSimulations(): Simulation[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function App() {
  const [page, setPage] = useState<Page>("home");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(THEME_KEY) === "dark");
  const [simulations, setSimulations] = useState<Simulation[]>(readSimulations);
  const [result, setResult] = useState<{ data: FinancialData; diagnosis: Diagnosis } | null>(null);

  useEffect(() => { document.documentElement.classList.toggle("dark", darkMode); localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light"); }, [darkMode]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations)); }, [simulations]);

  function handleSubmit(data: FinancialData) {
    const diagnosis = generateDiagnosis(data);
    const simulation: Simulation = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString(), diagnosis };
    setSimulations((previous) => [simulation, ...previous]);
    setResult({ data, diagnosis });
    setPage("result");
  }
  function deleteSimulation(id: string) { setSimulations((previous) => previous.filter((simulation) => simulation.id !== id)); }
  function openSimulation(simulation: Simulation) { setResult({ data: simulation, diagnosis: simulation.diagnosis }); setPage("result"); }
  function newSimulation() { setResult(null); setPage("home"); }

  return <div className="min-h-screen bg-pink-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-white">
    <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((previous) => !previous)} onHistory={() => setPage("history")} onHome={newSimulation} />
    {page === "home" && <main className="px-6 py-16"><div className="mx-auto mb-12 max-w-3xl text-center"><div className="mb-5 text-6xl">💰</div><h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Organize sua vida financeira com o <span className="text-pink-500">Planej.ai</span></h1><p className="mx-auto mt-5 max-w-2xl text-lg text-slate-500">Informe sua renda, seus gastos e seu objetivo. Receba uma análise personalizada para tomar decisões financeiras melhores.</p></div><FinancialForm onSubmit={handleSubmit} /></main>}
    {page === "result" && result && <Result data={result.data} diagnosis={result.diagnosis} onNewSimulation={newSimulation} />}
    {page === "history" && <History simulations={simulations} onBack={() => setPage("home")} onDelete={deleteSimulation} onOpen={openSimulation} />}
  </div>;
}

export default App;
