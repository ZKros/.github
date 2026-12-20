# Checklist de segurança

Os itens que todo projeto precisa responder antes de ir ao ar. Cada repositório responde no próprio `SECURITY.md`, numa tabela com uma linha por item:

```markdown
| # | Item | Como está atendido |
| --- | --- | --- |
| 1 | Autenticação de verdade | JWT assinado pelo servidor, com expiração validada. |
| 15 | Cookies de sessão protegidos | Não se aplica: não há cookie nem sessão. |
```

"Não se aplica" é uma resposta válida, desde que diga o motivo. O workflow [`seguranca.yml`](.github/workflows/seguranca.yml) falha se faltar algum item ou se a resposta estiver vazia. Quando um item novo entra aqui, todo projeto passa a ter que respondê-lo.

1. **Autenticação de verdade**: login validado no servidor, com token assinado e expiração; usuário desativado perde o acesso.
2. **Chaves de API escondidas**: nenhuma chave no código nem no front; segredos só em variáveis de ambiente.
3. **Banco protegido**: o banco não fica exposto na rede e a aplicação usa um usuário próprio.
4. **HTTPS obrigatório**: tráfego só por HTTPS, com HSTS quando houver servidor.
5. **Senhas com hash**: bcrypt ou equivalente, nunca texto puro; o login não revela quais e-mails existem.
6. **Formulários validados no servidor**: todo dado que chega é validado no back-end, com tamanho máximo.
7. **Proteção contra XSS**: nada de HTML injetado sem escape; CSP restringindo scripts.
8. **Monitoramento de atividade suspeita**: login recusado, token inválido e excesso de requisições ficam registrados, sem dados pessoais.
9. **Rotas de admin travadas**: área restrita exige login e o papel certo, conferidos no servidor.
10. **Consultas parametrizadas**: nenhum SQL montado com texto vindo do usuário.
11. **Variáveis de ambiente conferidas**: a aplicação não sobe com segredo ausente, fraco ou de exemplo.
12. **Rate limiting**: limite de requisições no login e nas rotas públicas que gravam dados.
13. **CORS restrito**: só as origens configuradas.
14. **Cabeçalhos de segurança**: CSP, `nosniff`, proteção contra iframe e `Referrer-Policy`.
15. **Cookies de sessão protegidos**: `HttpOnly`, `Secure` e `SameSite` quando houver cookie.
16. **Proteção CSRF**: token CSRF ou `SameSite` quando a sessão usar cookie.
17. **Link de redefinição de senha que expira**: uso único e prazo curto.
18. **Uploads com tipo e tamanho limitados**: tipo conferido pelo conteúdo e tamanho máximo.
19. **Preços conferidos no servidor**: valores e totais vêm do banco, nunca do cliente.
20. **Debug desligado em produção**: sem stack trace nas respostas e sem documentação ou console de debug abertos.
21. **Dependências vulneráveis atualizadas**: auditoria no CI e correções automáticas.
22. **Pacotes sem uso removidos**: toda dependência instalada é usada.
23. **Busca por arquivos expostos**: `.env`, builds e bancos locais fora do repositório e do site publicado.
24. **Histórico do git sem segredos vazados**: varredura de todo o histórico, e bloqueio de push com segredo.
25. **Chaves comprometidas revogadas**: qualquer chave que já vazou foi trocada.
26. **Revisão de segurança**: análise estática no CI e revisão manual antes de publicar.
27. **Testes das proteções**: testes automatizados que falham se uma proteção quebrar.
