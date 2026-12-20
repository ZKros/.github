import assert from 'node:assert/strict';
import { test } from 'node:test';
import { verificar } from './verificar-checklist.mjs';

const checklist = `# Checklist
1. **Autenticação de verdade**: descrição.
2. **Chaves de API escondidas**: descrição.
3. **Banco protegido**: descrição.
`;

const tabela = (...linhas) => ['| # | Item | Como está atendido |', '| --- | --- | --- |', ...linhas].join('\n');

test('passa quando todos os itens têm resposta, inclusive "não se aplica"', () => {
  const security = tabela(
    '| 1 | Autenticação de verdade | JWT assinado, com expiração validada. |',
    '| 2 | Chaves de API escondidas | Só em variáveis de ambiente. |',
    '| 3 | Banco protegido | Não se aplica: não há banco. |',
  );
  assert.deepEqual(verificar(checklist, security), { erros: [], avisos: [], total: 3 });
});

test('falha com item faltando ou com resposta vazia', () => {
  const security = tabela('| 1 | Autenticação de verdade | TODO |', '| 3 | Banco protegido |  |');
  const { erros } = verificar(checklist, security);
  assert.equal(erros.length, 3);
  assert.match(erros[0], /Item 1 .* sem resposta/);
  assert.match(erros[1], /Item 2 .* não foi respondido/);
  assert.match(erros[2], /Item 3 .* sem resposta/);
});

test('aceita `|` dentro da resposta e quebra de linha do Windows', () => {
  const security = tabela(
    '| 1 | Autenticação de verdade | Cabeçalho `Authorization: a|b` conferido. |',
    '| 2 | Chaves de API escondidas | Só em variáveis de ambiente. |',
    '| 3 | Banco protegido | Escuta só em 127.0.0.1. |',
  ).replaceAll('\n', '\r\n');
  assert.deepEqual(verificar(checklist.replaceAll('\n', '\r\n'), security).erros, []);
});

test('avisa, sem falhar, sobre nome diferente e item que não existe no checklist', () => {
  const security = tabela(
    '| 1 | Login | JWT assinado, com expiração validada. |',
    '| 2 | Chaves de API escondidas | Só em variáveis de ambiente. |',
    '| 3 | Banco protegido | Escuta só em 127.0.0.1. |',
    '| 9 | Extra | Algo que não está na lista. |',
  );
  const { erros, avisos } = verificar(checklist, security);
  assert.deepEqual(erros, []);
  assert.equal(avisos.length, 2);
});

test('um checklist sem itens é erro, para não aprovar tudo por engano', () => {
  assert.equal(verificar('# vazio', tabela()).erros.length, 1);
});
