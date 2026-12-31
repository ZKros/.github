# Padrões dos meus projetos

Este repositório guarda o que é comum a todos os meus projetos:

- **[`ESTRUTURA-PROJETOS.md`](ESTRUTURA-PROJETOS.md):** como organizo pastas e arquivos.
- **[`CHECKLIST-SEGURANCA.md`](CHECKLIST-SEGURANCA.md):** os 27 itens que todo projeto precisa responder antes de ir ao ar.
- **[`SECURITY.md`](SECURITY.md):** como reportar uma vulnerabilidade. O GitHub mostra esse arquivo em todo repositório meu que não tenha um próprio.
- **[`seguranca.yml`](.github/workflows/seguranca.yml):** workflow que os projetos chamam no CI. Ele faz três verificações:
  - confere se o `SECURITY.md` do projeto responde a todos os itens do checklist;
  - procura segredos em todo o histórico do git com o [gitleaks](https://github.com/gitleaks/gitleaks), em versão fixa e com o checksum conferido;
  - roda o `npm audit`.

## Como um projeto usa a verificação de segurança

1. Escreva o `SECURITY.md` do projeto com uma tabela que responda a cada item do checklist. "Não se aplica" vale, desde que diga o motivo. Cada projeto escreve as próprias respostas, porque elas dependem do código dele.
2. Adicione `.github/workflows/seguranca.yml`:

```yaml
name: Segurança

on:
  push:
    branches: [main]
  pull_request:
  schedule:
    - cron: '0 11 * * 1' # toda segunda, para pegar vulnerabilidades novas em dependências
  workflow_dispatch:

permissions:
  contents: read

jobs:
  seguranca:
    uses: ZKros/.github/.github/workflows/seguranca.yml@main
```

Quando um item entra no checklist, a próxima execução de cada projeto falha até ele ser respondido.

## Projetos que usam

- [agenda-barbearia](https://github.com/ZKros/agenda-barbearia)
- [painel-estoque](https://github.com/ZKros/painel-estoque)
- [gateway-pagamentos](https://github.com/ZKros/gateway-pagamentos)
- [modal-reutilizavel](https://github.com/ZKros/modal-reutilizavel)
- [zkros.github.io](https://github.com/ZKros/ZKros.github.io) (site pessoal)

## Rodar o verificador localmente

```bash
node scripts/verificar-checklist.mjs CHECKLIST-SEGURANCA.md ../meu-projeto/SECURITY.md
node --test scripts/verificar-checklist.test.mjs
```
