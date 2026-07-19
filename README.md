# Cart Checkout

Frontend white-label de carrinho e checkout para lojas online, preparado para integracoes futuras com plataformas como Shopify, mas atualmente executando apenas com dados mockados.

## Requisitos

- Node.js compativel com Vite 8.
- npm.

## Instalacao

```bash
npm install
```

## Comandos

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
npm run format:check
```

## Variaveis de Ambiente

Copie `.env.example` para `.env.local` se quiser alterar a demo local.

```bash
VITE_BRAND_ID=aurora
VITE_MOCK_SCENARIO=success
VITE_MOCK_LATENCY_MS=300
```

Valores suportados:

- `VITE_BRAND_ID`: `aurora` ou `brisa`.
- `VITE_MOCK_SCENARIO`: `success`, `empty` ou `error`.
- `VITE_MOCK_LATENCY_MS`: numero em milissegundos.

## Arquitetura

```txt
src/
  adapters/        Implementacoes concretas, hoje apenas mock.
  app/             Shell, rotas e providers da aplicacao.
  components/      Componentes visuais reutilizaveis por dominio e UI.
  config/          Leitura centralizada de configuracao runtime.
  domain/          Tipos e regras puras do dominio.
  mocks/           Reservado para assets ou fixtures futuras.
  pages/           Estado, schemas e factories das paginas/fluxos.
  services/        Contratos de servicos usados pelo app.
  tests/           Testes centralizados por area.
  white-label/     Marcas, tokens e provider de tema.
```

Componentes nao importam mocks diretamente. A UI conversa com hooks/providers, que usam contratos de servico. Os mocks ficam isolados em `src/adapters/mock`.

## Fluxo Funcional

- Carrinho com itens, imagens, variantes, atributos, quantidade, remocao, disponibilidade e cupom.
- Resumo com subtotal, desconto, frete e total. Impostos nao sao exibidos no MVP.
- Checkout por rotas:
  - `/checkout/customer`
  - `/checkout/shipping`
  - `/checkout/payment`
  - `/checkout/review`
- Pagamento mockado com credito, debito, boleto e Pix.
- Cartao exibe campos apenas no metodo selecionado e nao envia dados sensiveis para o draft.

## Mocks

A camada mock suporta:

- sucesso;
- vazio;
- erro recuperavel;
- latencia configuravel.

Alterne cenarios via `.env.local`:

```bash
VITE_MOCK_SCENARIO=empty
VITE_MOCK_SCENARIO=error
```

Os contratos preparados incluem:

- obter carrinho;
- atualizar quantidade;
- remover item;
- aplicar/remover cupom;
- consultar entrega;
- validar checkout;
- criar pedido simulado;
- consultar meios de pagamento mockados.

## White-Label

As marcas demo ficam em `src/white-label/brands.ts`.

Para criar uma nova marca:

1. Adicione um novo `BrandId` em `src/white-label/brand.ts`.
2. Inclua a configuracao em `demoBrands`.
3. Ajuste `VITE_BRAND_ID` para testar.

A configuracao centraliza nome, logo textual, cores, tipografia, raios, espacamento, botoes, campos e textos suportados.

## Adapter Real

Para implementar uma integracao real:

1. Crie um adapter em `src/adapters/<provider>`.
2. Implemente as interfaces em `src/services`.
3. Mapeie DTOs externos para os modelos de `src/domain`.
4. Troque a factory em `src/pages/cart/cartServiceFactory.ts` ou `src/pages/checkout/checkoutServiceFactory.ts`.
5. Mantenha componentes sem importar o adapter diretamente.

Nao ha acoplamento concreto com Shopify nesta versao.

## Decisoes Tecnicas

- React + TypeScript strict + Vite.
- Chakra UI para tema e composicao visual.
- React Hook Form + Zod para formularios.
- Valores monetarios em menor unidade da moeda.
- Locale inicial `pt-BR` e moeda `BRL`.
- Testes com Vitest e Testing Library.
- ESLint, Prettier, Husky e lint-staged configurados.
- Alias `@` aponta para `src`.

## Decisoes de Produto Confirmadas

- MVP somente Brasil.
- Vendas somente para CPF.
- Compra como convidado no MVP.
- Conta/login deve ser suportavel futuramente.
- Sem impostos exibidos.
- Frete mockado altera o total.
- Estoque nao e regra do carrinho/checkout no MVP.
- Sem aceite de termos no MVP.
- Cupom mockado `BEMVINDO10` com 10%.
- Persistencia local do carrinho com TTL de 30 minutos.

## Decisoes Pendentes

- Login/conta obrigatorio em versao futura.
- Regras reais de frete.
- Integracao real de pagamentos.
- Regras reais de estoque.
- Politica de impostos.
- Termos de aceite.
- Politica de idade minima para data de nascimento, se aplicavel.

## Qualidade

Antes de finalizar uma alteracao, rode:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

O build atual pode emitir aviso de chunk acima de 500 kB. Isso nao bloqueia a execucao, mas recomenda code splitting em uma sprint futura.
