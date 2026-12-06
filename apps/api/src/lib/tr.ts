import en from '@oceanx/shared/locales/en.json' with { type: 'json' };
import dv from '@oceanx/shared/locales/dv.json' with { type: 'json' };
import hi from '@oceanx/shared/locales/hi.json' with { type: 'json' };
import bn from '@oceanx/shared/locales/bn.json' with { type: 'json' };
import ne from '@oceanx/shared/locales/ne.json' with { type: 'json' };
import si from '@oceanx/shared/locales/si.json' with { type: 'json' };

type Tree = { [k: string]: string | Tree };
const LOCALES: Record<string, Tree> = { en, dv, hi, bn, ne, si } as Record<string, Tree>;

function lookup(tree: Tree, key: string): string | undefined {
  let node: string | Tree | undefined = tree;
  for (const part of key.split('.')) {
    if (!node || typeof node === 'string') return undefined;
    node = node[part];
  }
  return typeof node === 'string' ? node : undefined;
}

/**
 * Text for messages the server sends itself (phone notifications, emails), in the person's language, from the same
 * translation files as the app. Plural keys use the `_one` / `_other` forms with a `count` param. Falls back to English.
 */
export function tr(lang: string, key: string, params: Record<string, string | number> = {}): string {
  const tree = LOCALES[lang] ?? en;
  const plural = typeof params.count === 'number' ? `${key}_${params.count === 1 ? 'one' : 'other'}` : null;
  const text = (plural && (lookup(tree, plural) ?? lookup(en as Tree, plural))) || lookup(tree, key) || lookup(en as Tree, key) || key;
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k: string) => (params[k] === undefined ? '' : String(params[k])));
}
