// Conteúdo editável do site (Stacki). Cada collection lê arquivos JSON de src/conteudo/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texto = (campo: string) =>
  z.string({ error: `Preencha o campo "${campo}".` }).min(1, `O campo "${campo}" não pode ficar vazio.`);

/** Dados do restaurante usados em várias páginas: src/conteudo/geral/empresa.json */
const empresa = defineCollection({
  loader: glob({ pattern: 'empresa.json', base: './src/conteudo/geral' }),
  schema: z.object({
    /** nome do restaurante */
    nome: texto('nome'),
    /** resumo do restaurante usado no Google (dados estruturados) */
    descricaoCurta: texto('descricaoCurta'),
    /** texto que já vem escrito quando o cliente abre o WhatsApp pelo site */
    mensagemPadraoWhatsapp: texto('mensagemPadraoWhatsapp'),
    /** endereço completo */
    endereco: z.object({
      /** rua e número/km, ex.: 'Rodovia Benedito Gomes de Souza, Km 5' */
      rua: texto('rua'),
      /** bairro */
      bairro: texto('bairro'),
      /** cidade */
      cidade: texto('cidade'),
      /** sigla do estado, ex.: 'SP' */
      estado: texto('estado'),
      /** CEP, ex.: '12490-000' */
      cep: texto('cep'),
    }),
    /** link 'Ver no Google Maps' */
    linkGoogleMaps: z.url('Cole o link completo do Google Maps.'),
    /** endereço do mapa incorporado (Google Maps > Compartilhar > Incorporar mapa > link do src) */
    mapaIncorporado: z.url('Cole o link do mapa incorporado.'),
    /** latitude no Google Maps, ex.: -22.675175 */
    latitude: z.number(),
    /** longitude no Google Maps, ex.: -45.68203 */
    longitude: z.number(),
    /** horários de funcionamento */
    horarios: z.array(
      z.object({
        /** dias como aparecem no site, ex.: 'Seg. a qui.' */
        dias: texto('dias'),
        /** os mesmos dias em inglês, para o Google, ex.: ['Monday', 'Tuesday'] */
        diasEmIngles: z.array(
          z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
        ),
        /** hora que abre, ex.: '11:00' */
        abre: z.string().regex(/^\d{2}:\d{2}$/, 'Escreva a hora assim: 11:00'),
        /** hora que fecha, ex.: '23:00' */
        fecha: z.string().regex(/^\d{2}:\d{2}$/, 'Escreva a hora assim: 23:00'),
      }),
    ),
    /** nota e quantidade de avaliações (Tripadvisor), usadas no Google */
    avaliacao: z.object({
      /** nota com ponto, ex.: '4.3' */
      nota: texto('nota'),
      /** total de avaliações, ex.: '511' */
      totalDeAvaliacoes: texto('totalDeAvaliacoes'),
    }),
    /** redes sociais; nome deve ser Google, Instagram, Facebook ou Tripadvisor */
    redesSociais: z.array(
      z.object({
        nome: z.enum(['Google', 'Instagram', 'Facebook', 'Tripadvisor']),
        link: z.url('Cole o link completo da rede social.'),
      }),
    ),
  }),
});

/** Menu do topo e links do rodapé: src/conteudo/geral/menu-e-rodape.json */
const menuERodape = defineCollection({
  loader: glob({ pattern: 'menu-e-rodape.json', base: './src/conteudo/geral' }),
  schema: z.object({
    /** links do menu e do rodapé */
    links: z.array(
      z.object({
        texto: texto('texto'),
        link: texto('link'),
        /** false = o link aparece só no rodapé, não no menu do topo */
        mostrarNoTopo: z.boolean().default(true),
      }),
    ),
    /** texto do botão que leva ao cardápio */
    botaoCardapio: texto('botaoCardapio'),
    /** texto do botão que abre o WhatsApp */
    botaoPedido: texto('botaoPedido'),
  }),
});

/** Listas da página inicial: src/conteudo/inicio/*.json */
const inicio = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/conteudo/inicio' }),
  schema: z.object({
    /** faixa de destaques e cards de comodidades/eventos */
    itens: z
      .array(
        z.object({
          /** ícone: estrela, talheres, peixe, calendario, carro, wifi, pet, entrega, cartao, pousada, coracao, bolo, joia, aperto-de-maos, pessoas, brilho, local */
          icone: z.string(),
          /** título do card (destaques e comodidades) */
          titulo: z.string().optional(),
          /** texto menor do card; nos destaques, {horarios} vira o horário de empresa.json */
          descricao: z.string().optional(),
          /** texto da linha (eventos) */
          texto: z.string().optional(),
          /** frase que vai junto no WhatsApp quando clicam no card (comodidades) */
          mensagemWhatsapp: z.string().optional(),
        }),
      )
      .optional(),
    /** perguntas frequentes; na resposta, {horarios} vira o horário de empresa.json */
    perguntas: z
      .array(z.object({ pergunta: texto('pergunta'), resposta: texto('resposta') }))
      .optional(),
    /** depoimentos de clientes */
    depoimentos: z
      .array(
        z.object({
          /** nome do cliente */
          nome: texto('nome'),
          /** cidade ou tipo de visita, ex.: 'Casal' */
          origem: z.string(),
          /** link da foto do cliente */
          foto: z.url('Cole o link completo da foto.'),
          /** o que o cliente disse */
          texto: texto('texto'),
        }),
      )
      .optional(),
  }),
});

/** Listas do blog: src/conteudo/blog/*.json */
const blog = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/conteudo/blog' }),
  schema: z.object({
    /** itens com ✓ no quadro 'Visite o Restaurante' no fim de cada artigo */
    itens: z.array(z.string()),
  }),
});

/** Artigos do blog, um arquivo .mdx por artigo: src/conteudo/blog/artigos/<endereco-do-artigo>.mdx
 *  O nome do arquivo vira o endereço: farofa-de-pinhao.mdx -> /blog/farofa-de-pinhao */
const artigos = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/conteudo/blog/artigos' }),
  schema: z.object({
    /** título do artigo, aparece na página, na lista do blog e no Google */
    titulo: texto('titulo'),
    /** resumo do artigo para a lista do blog e o Google (até ~155 caracteres) */
    descricao: texto('descricao'),
    /** etiqueta mostrada acima do título na lista, ex.: 'Gastronomia' */
    categoria: texto('categoria'),
    /** data de publicação no formato ano-mês-dia, ex.: '2026-06-08' */
    dataDePublicacao: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Escreva a data assim: 2026-06-08'),
    /** palavras-chave para o Google (opcional) */
    palavrasChave: z.array(z.string()).default([]),
    /** link de uma imagem para quando o artigo é compartilhado (opcional; usa a imagem padrão do site) */
    imagemDeCompartilhamento: z.url('Cole o link completo da imagem.').optional(),
    /** 'noindex' para esconder o artigo do Google (opcional) */
    robots: z.string().optional(),
    /** perguntas frequentes do artigo, usadas pelo Google (opcional) */
    perguntas: z.array(z.object({ pergunta: texto('pergunta'), resposta: texto('resposta') })).default([]),
    /** true = aparece no site; false = só aparece no preview do Stacki */
    publicado: z.boolean().default(false),
  }),
});

/** SEO de cada página fixa: src/conteudo/seo/<pagina>.json */
const seo = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/conteudo/seo' }),
  schema: z.object({
    /** título na aba do navegador e no Google (até ~60 caracteres) */
    titulo: texto('titulo'),
    /** descrição no Google (até ~155 caracteres) */
    descricao: texto('descricao'),
    /** endereço da página, ex.: '/cardapio' */
    caminho: z.string().startsWith('/', 'O caminho começa com /, ex.: /cardapio'),
    /** título quando o link é compartilhado no WhatsApp/Facebook (opcional; usa o título) */
    tituloRedesSociais: z.string().optional(),
    /** descrição ao compartilhar (opcional; usa a descrição) */
    descricaoRedesSociais: z.string().optional(),
    /** descrição da imagem de compartilhamento, para acessibilidade */
    textoAlternativoDaImagem: texto('textoAlternativoDaImagem'),
    /** palavras-chave separadas por vírgula (opcional) */
    palavrasChave: z.string().optional(),
    /** 'noindex' para esconder a página do Google (opcional) */
    robots: z.string().optional(),
  }),
});

export const collections = { artigos, empresa, menuERodape, inicio, blog, seo };
