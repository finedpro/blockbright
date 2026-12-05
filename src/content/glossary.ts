import en from './glossary/en.json';

const files = import.meta.glob<{ default: Record<string, { term: string; definition: string }> }>('./glossary/*.json', { eager: true });

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export type Glossary = Record<string, GlossaryEntry>;

/**
 * The English glossary is the locked source: the English term shown beside every
 * translated term always comes from here, so a translation cannot change it.
 */
export const ENGLISH_GLOSSARY: Glossary = en;

const GLOSSARIES: Record<string, Glossary> = { 'rtl-test': en };
for (const [path, mod] of Object.entries(files)) {
  GLOSSARIES[path.replace(/^.*\/(.+)\.json$/, '$1')] = mod.default;
}

export const TERM_IDS = Object.keys(ENGLISH_GLOSSARY);

export function glossaryFor(language: string): Glossary {
  return GLOSSARIES[language] ?? ENGLISH_GLOSSARY;
}

export function termEntry(id: string, language: string): GlossaryEntry {
  return glossaryFor(language)[id] ?? ENGLISH_GLOSSARY[id] ?? { term: id, definition: '' };
}

/** True when a language's own term is the same word as the English one (e.g. German "Wallet"). */
export function sameAsEnglish(id: string, language: string): boolean {
  const own = glossaryFor(language)[id]?.term ?? '';
  return own.trim().toLowerCase() === (ENGLISH_GLOSSARY[id]?.term ?? '').trim().toLowerCase();
}

/** Whether a language shows the English term beside its own term. */
export function showsEnglishTerm(language: string): boolean {
  return language !== 'en' && language !== 'rtl-test';
}
