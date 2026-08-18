# Planej.ai 💰

Aplicação web de planejamento financeiro pessoal desenvolvida com React, TypeScript e Tailwind CSS. O projeto permite que a pessoa usuária informe sua renda, seus principais gastos e um objetivo financeiro para receber um diagnóstico personalizado.

## O que o projeto faz

O Planej.ai possui um formulário dividido em três etapas:

1. Renda mensal.
2. Gastos mensais.
3. Objetivo financeiro.

A aplicação calcula a capacidade mensal de economia e apresenta resumo financeiro, valor disponível, percentual de economia, classificação da situação e recomendações.

As simulações são armazenadas no navegador utilizando `localStorage`.

## Como executar

Pré-requisito: Node.js instalado.

```bash
npm install
npm run dev
```

Depois, abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
```

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- HTML/CSS
- LocalStorage

## Melhoria implementada

### Histórico de Simulações

Foi implementada uma página de histórico que salva cada simulação no `localStorage`, incluindo objetivo, renda, gastos, diagnóstico, data e identificador.

Também é possível consultar uma simulação novamente, excluir registros e alternar entre tema claro e escuro.

## Como testar o fluxo principal

1. Execute `npm run dev`.
2. Informe uma renda mensal, por exemplo `3000`.
3. Preencha os gastos.
4. Informe um objetivo, como `Comprar um notebook`.
5. Informe o valor do objetivo.
6. Clique em **Gerar diagnóstico**.
7. Confira a análise e as recomendações.
8. Acesse **Histórico**.
9. Atualize a página e confirme que a simulação continua salva.
10. Teste o botão de tema.
11. Teste abrir e excluir uma simulação.

## O que aprendi

Durante o desafio foram praticados:

- criação de interfaces com React;
- componentes reutilizáveis;
- gerenciamento de estado com `useState`;
- efeitos com `useEffect`;
- formulários em múltiplas etapas;
- tipagem com TypeScript;
- estilização com Tailwind CSS;
- tema claro e escuro;
- persistência com `localStorage`;
- organização de dados;
- criação de uma experiência responsiva.

## Próximos passos

Uma evolução futura é substituir o diagnóstico local pela integração real com a API do Google Gemini, além de adicionar conversa com o Educador Financeiro, gráficos, metas e autenticação.

## Autor

Projeto desenvolvido como parte do desafio **Desenvolvendo Seu Educador Financeiro Inteligente com React e IA Generativa**.
