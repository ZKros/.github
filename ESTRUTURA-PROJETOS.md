# Estrutura de pastas dos meus projetos

Quem abre o repositório deve achar o que procura pelo nome da pasta e do arquivo, sem precisar ler o código.

## As regras

1. **Uma pasta para cada necessidade.** Na raiz ficam `front/`, `back/`, `infra/` e `docs/`, só as que o projeto usa.
2. **Um papel por arquivo.** Entidade, repositório, serviço, DTOs e controller ficam separados. DTOs do mesmo assunto podem dividir um arquivo.
3. **O nome diz o que há dentro.** Nada de `misc.tsx`, `utils.ts` ou `Controllers.kt`.
4. **O código é agrupado por assunto, não por camada.** Tudo de `agendamento` fica junto, em vez de uma pasta com todos os controllers.
5. **Página longa vira pasta.** O `index.tsx` monta a tela, e formulários e etapas ganham arquivo próprio.
6. **A convenção da linguagem vale mais que o gosto pessoal.** Se o framework já define uma estrutura, como o Angular, ela fica.

## Raiz

```
front/              interface
back/               API; com vários serviços, um módulo para cada
comum/              código usado pelo front e pelo back, se houver
infra/              Dockerfiles, Nginx, scripts
docs/               arquitetura, decisões e imagens
.github/            CI, segurança e Dependabot
compose.yaml        sobe tudo com um comando
README.md           o que é, como rodar e o mapa das pastas
SECURITY.md         respostas ao checklist de segurança
```

## Kotlin

As pastas começam no assunto. A [convenção do Kotlin](https://kotlinlang.org/docs/coding-conventions.html#directory-structure) recomenda omitir a parte comum do pacote, que continua declarada em cada arquivo.

```
back/src/main/kotlin/
├── AgendaApiApplication.kt
└── bloqueio/
    ├── Bloqueio.kt
    ├── BloqueioController.kt
    ├── BloqueioDtos.kt
    ├── BloqueioRepository.kt
    └── BloqueioService.kt
```

## Java

O caminho completo do pacote fica, porque é o que ferramentas e pessoas esperam. Cada serviço é um módulo do Gradle.

```
back/
├── api/src/main/java/dev/zkros/gateway/
│   ├── cobranca/
│   └── webhook/
├── processador/
└── comum/
```

## React

```
front/src/
├── api/                 chamadas ao servidor
├── components/
│   └── ui/              um componente por arquivo: card.tsx, badge.tsx
├── lib/                 funções compartilhadas: tempo.ts, telefone.ts
└── pages/
    └── servicos/
        ├── index.tsx
        └── form-servico.tsx
```

Em projetos pequenos, `pages/` e `lib/` bastam.

## Exemplos

- [agenda-barbearia](https://github.com/ZKros/agenda-barbearia): Kotlin e React
- [painel-estoque](https://github.com/ZKros/painel-estoque): NestJS e React, com código comum
- [gateway-pagamentos](https://github.com/ZKros/gateway-pagamentos): vários serviços em Java, com Kafka e Docker

## Projeto novo

- [ ] As pastas da raiz e o mapa delas no README
- [ ] `compose.yaml`, se houver banco ou mais de um serviço
- [ ] CI com testes e build
- [ ] `SECURITY.md` e `seguranca.yml`, como explica o [README](README.md)
- [ ] `dependabot.yml` e, com Gradle, um workflow que envie as dependências ao GitHub
