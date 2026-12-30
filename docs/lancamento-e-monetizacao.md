# Lançamento e modelo de receita — 30/12/2026

## Prioridade: portal gratuito e acessível

- O endereço público existente [GitHub Pages](https://buniorcomj.github.io/calculadora-entregadores/) ainda apresenta a calculadora original. A prévia de desenvolvimento e o endereço público não são equivalentes.
- O primeiro lançamento reúne fechamento diário, planejador de metas e comparação de corridas, apresentação, tutorial e páginas institucionais. O comparador Aplicativo x CLT e seu tutorial foram corrigidos e testados, mas permanecem no desenvolvimento, conforme decisão de 25/11.
- Para preparar um pacote sem remover funcionalidades do repositório:

```sh
python3 scripts/gerar_publicacao.py --saida dist
python3 tests/navegacao.py --raiz dist --publico
```

O pacote tem apenas as nove páginas permitidas, recursos estáticos e nenhuma rota CLT pública. Após aprovação da data editorial, use `--publicado AAAA-MM-DD` com a data efetiva e `--base https://endereco-publico/` se o provedor mudar. O script recusa sobrescrever arquivos; gere em pasta nova. Não colocar segredos ou chaves no front-end.

- GitHub Pages serve a demonstração comunitária sem anúncios, contas ou comércio. Sua [política de uso](https://docs.github.com/pt/pages/getting-started-with-github-pages/github-pages-limits) restringe uso como hospedagem para negócio on-line e SaaS comercial. Não presumir que monetização está autorizada ali.
- Para o futuro portal monetizado, avaliar hospedagem estática no plano gratuito da Cloudflare: [Pages estático](https://developers.cloudflare.com/pages/functions/pricing/) e [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). O acesso estático é gratuito e ilimitado segundo a documentação, mas funções e serviços adicionais têm cotas. O [subdomínio workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) destina-se a projetos não críticos. Verificar termos completos e o endereço definitivo; nenhum cadastro ou mudança de plano autorizado nesta revisão.

## Receita sem cobrar os entregadores

| Canal | Por que faz sentido | Condição para testar |
|---|---|---|
| Patrocínios identificados | Oficinas, pneus, capacetes, chuva e manutenção têm afinidade com o público de Guarulhos. Um anunciante pode pagar pelo espaço sem alterar as ferramentas. | Medir audiência agregada primeiro; proposta clara, sem promessas de alcance, publicidade separada da análise editorial. Não contatar sem autorização. |
| Afiliados transparentes | Comissão quando alguém compra um produto útil por um link de uma matéria. Sem venda direta, estoque ou atendimento de pedidos. | Inscrição aprovada; identificar publicidade/afiliado, conferir adequação e segurança dos produtos, não usar rastreio nas calculadoras. |
| Anúncios contextuais | Pode escalar com audiência nacional, especialmente matérias práticas; tende a gerar pouco com visitas iniciais. | Site aprovado pelo programa, conteúdo útil e original, política de privacidade, regras de cookies e experiência sem anúncios invasivos. |

A [tabela oficial de associados Amazon Brasil](https://associados.amazon.com.br/help/node/topic/GRXPHT8U84RAYDXZ), consultada em 30/12/2026, informa 7% em automotivo e 8% em ferramentas/eletrônicos para compras qualificadas. Exemplo de sensibilidade, não previsão: com 20 compras qualificadas de R$100 na categoria automotivo, R$140 brutos antes de cancelamentos/tributos; com 100 compras, R$700. Não há audiência, conversão ou inscrição confirmada. Verificar [requisitos AdSense](https://support.google.com/adsense/answer/9724?hl=pt-BR) para anúncios; não estimar rendimento sem volume e dados reais. Conforme [orientação ANPD sobre cookies](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/anonimizado___guia_de_cookies.pdf), avaliar a base legal, obter consentimento quando aplicável e permitir recusa de rastreamento não necessário, antes de carregar publicidade.

## Etapas propostas

1. Validar e publicar o portal comunitário gratuito; testar por acesso anônimo em celular. Não colocar script de anúncios no lançamento.
2. Produzir conteúdo original a partir de dúvidas de entregadores (custo/km, comparação de propostas, manutenção preventiva, taxa de plataforma e tempo de espera), sem números inventados.
3. Medir uso agregado com solução gratuita e privacidade revisada. Não registrar valores das calculadoras, endereços nem identificadores de entregadores.
4. Testar um único parceiro local ou links de afiliados, após autorização e adequação do provedor de hospedagem. Separar publicidade de conteúdo editorial. Não vender os dados dos visitantes.
5. Revisar mensalmente visitas, cliques, receita efetivamente recebida, horas de manutenção e custos. Só ampliar após sinais reais de retorno. Não cobrar o acesso recorrente à calculadora.
