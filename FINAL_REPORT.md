# Relatorio Final

## Implementado

- Projeto React + TypeScript strict + Vite.
- Chakra UI com duas marcas white-label: Aurora Store e Brisa Market.
- Carrinho funcional com mocks, estados loading/vazio/erro, cupom, quantidade, remocao e persistencia local com TTL.
- Checkout com rotas por etapa: dados do cliente, entrega, pagamento e resumo.
- Formularios com React Hook Form e Zod.
- Validacoes para e-mail, telefone, CPF, nascimento, CEP, UF, endereco, entrega e cartao mockado.
- Pagamento mockado com credito, debito, boleto e Pix.
- Dados de cartao exibidos apenas como demonstracao e fora do `CheckoutDraft`.
- Camada de servicos, adapters mockados, contratos e modelos de dominio.
- Cenarios mockados configuraveis por env.
- Estrutura reorganizada em `pages`, `components`, `domain`, `services`, `adapters`, `config`, `white-label` e `tests`.
- README e `.env.example`.

## Validacoes Executadas

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`

## Limitacoes Conhecidas

- Nao ha integracao real com Shopify, gateways de pagamento, frete ou fiscal.
- Pagamento e pedido sao simulados.
- Testes visuais manuais em 320, 375, 768, 1024 e 1440 px ainda dependem de execucao local do app.
- Build emite aviso de chunk acima de 500 kB.

## Riscos

- Integracoes reais podem exigir DTOs e regras adicionais.
- Regras de negocio futuras de login, frete, impostos e pagamento podem alterar contratos.
- Coleta real de pagamento exigira fluxo seguro com provedor especializado; o app nao deve armazenar dados sensiveis.

## Decisoes Tomadas

- Brasil, `pt-BR` e `BRL` no MVP.
- CPF obrigatorio; CNPJ fora do fluxo.
- Compra como convidado no MVP.
- Sem impostos e sem termos de aceite no MVP.
- Estoque apenas exibido como disponibilidade recebida, sem regra interna.
- Cupom mockado `BEMVINDO10`.
- Testes centralizados em `src/tests`.

## Decisoes Pendentes

- Quando login/conta passa a ser obrigatorio.
- Provedor real de pagamento.
- Regras reais de frete, imposto e estoque.
- Politica de termos de aceite.
- Idade minima para data de nascimento, se aplicavel.

## Proximos Passos Recomendados

- Rodar validacao visual manual nas larguras alvo.
- Introduzir code splitting para reduzir o bundle inicial.
- Definir contrato de adapter real prioritario.
- Definir regras de conta/login antes da proxima evolucao de checkout.
