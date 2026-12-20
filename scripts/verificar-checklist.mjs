#!/usr/bin/env node
// Confere se o SECURITY.md de um projeto responde a todos os itens do checklist.
// Uso: node verificar-checklist.mjs <CHECKLIST-SEGURANCA.md> <SECURITY.md>
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const RESPOSTA_MINIMA = 10;

/** Itens do checklist: linhas como `1. **Nome**: descrição`. */
export function lerChecklist(texto) {
  const itens = new Map();
  for (const linha of texto.split(/\r?\n/)) {
    const m = linha.match(/^(\d+)\.\s+\*\*(.+?)\*\*/);
    if (m) itens.set(Number(m[1]), m[2].trim());
  }
  return itens;
}

/** Respostas do SECURITY.md: linhas de tabela como `| 1 | Nome | resposta |`. */
export function lerRespostas(texto) {
  const respostas = new Map();
  for (const linha of texto.split(/\r?\n/)) {
    // A última coluna é gulosa: uma resposta pode ter `|` dentro de código.
    const m = linha.match(/^\|\s*(\d+)\s*\|([^|]*)\|(.*)\|\s*$/);
    if (m) respostas.set(Number(m[1]), { nome: m[2].trim(), resposta: m[3].trim() });
  }
  return respostas;
}

/** Devolve os erros (o projeto não passa) e os avisos (passa, mas vale olhar). */
export function verificar(checklist, security) {
  const itens = lerChecklist(checklist);
  const respostas = lerRespostas(security);
  const erros = [];
  const avisos = [];
  if (itens.size === 0) erros.push('O checklist não tem nenhum item.');

  for (const [n, nome] of itens) {
    const r = respostas.get(n);
    if (!r) erros.push(`Item ${n} (${nome}) não foi respondido.`);
    else if (r.resposta.length < RESPOSTA_MINIMA || /^(todo|tbd|-|\?)$/i.test(r.resposta)) {
      erros.push(`Item ${n} (${nome}) está sem resposta. Explique como é atendido, ou por que não se aplica.`);
    } else if (r.nome.toLowerCase() !== nome.toLowerCase()) {
      avisos.push(`Item ${n} se chama "${nome}" no checklist, mas "${r.nome}" no SECURITY.md.`);
    }
  }
  for (const n of respostas.keys()) {
    if (!itens.has(n)) avisos.push(`O SECURITY.md responde ao item ${n}, que não existe no checklist.`);
  }
  return { erros, avisos, total: itens.size };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [checklistPath, securityPath] = process.argv.slice(2);
  if (!checklistPath || !securityPath) {
    console.error('Uso: node verificar-checklist.mjs <CHECKLIST-SEGURANCA.md> <SECURITY.md>');
    process.exit(2);
  }
  let security;
  try {
    security = readFileSync(securityPath, 'utf8');
  } catch {
    console.log(`::error file=${securityPath}::Crie o ${securityPath} com a tabela do checklist de segurança.`);
    process.exit(1);
  }
  const { erros, avisos, total } = verificar(readFileSync(checklistPath, 'utf8'), security);
  // Formato de anotação do GitHub Actions: aparece no resumo da execução e no PR.
  for (const a of avisos) console.log(`::warning file=${securityPath}::${a}`);
  for (const e of erros) console.log(`::error file=${securityPath}::${e}`);
  if (erros.length) process.exit(1);
  console.log(`${securityPath} responde aos ${total} itens do checklist.`);
}
