import { getEntry, type CollectionEntry } from 'astro:content';

// Single-file collections: fail the build with a clear message if the file is missing.
const required = async <C extends 'empresa' | 'menuERodape' | 'inicio' | 'blog' | 'seo'>(
  collection: C,
  id: string,
): Promise<CollectionEntry<C>['data']> => {
  const entry = await getEntry(collection, id);
  if (!entry) throw new Error(`Arquivo de conteúdo não encontrado: ${collection}/${id}.json`);
  return entry.data as CollectionEntry<C>['data'];
};

export const getEmpresa = () => required('empresa', 'empresa');
export const getMenuERodape = () => required('menuERodape', 'menu-e-rodape');
export const getInicio = (arquivo: string) => required('inicio', arquivo);
export const getBlog = (arquivo: string) => required('blog', arquivo);
export const getSeo = (pagina: string) => required('seo', pagina);

export const formatarEndereco = (e: CollectionEntry<'empresa'>['data']['endereco']) =>
  `${e.rua} — ${e.bairro}, ${e.cidade}, ${e.estado}`;

export const formatarHorarios = (horarios: CollectionEntry<'empresa'>['data']['horarios']) =>
  horarios.map((h) => `${h.dias}: ${h.abre.replace(':00', 'h')}–${h.fecha.replace(':00', 'h')}`).join(' · ');
