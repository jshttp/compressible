/*!
 * compressible
 * Copyright(c) 2013 Jonathan Ong
 * Copyright(c) 2014 Jeremiah Senkpiel
 * Copyright(c) 2015 Douglas Christopher Wilson
 * MIT Licensed
 */

import { fallback } from "./fallback.js";
import { types } from "./types.js";

const EXTRACT_TYPE_REGEXP = /^\s*([^;\s]*)(?:;|\s|$)/;

/**
 * Checks if a type is compressible.
 *
 * Returns `true` if compressible, `false` if non-compressible or the input
 * is not a string, or `undefined` if indeterminate.
 */
export function compressible(type?: unknown): boolean | undefined {
  if (typeof type !== "string") return false;

  const match = EXTRACT_TYPE_REGEXP.exec(type);
  if (!match) return undefined;

  const mime = match[1].toLowerCase();
  return types[mime] ?? fallback(mime);
}
