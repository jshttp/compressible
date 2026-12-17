/*!
 * compressible
 * Copyright(c) 2013 Jonathan Ong
 * Copyright(c) 2014 Jeremiah Senkpiel
 * Copyright(c) 2015 Douglas Christopher Wilson
 * MIT Licensed
 */

import { parse, ParseOptions } from "content-type";
import { fallback } from "./fallback.js";
import { types } from "./types.js";

const parseOptions: ParseOptions = { parameters: false };

/**
 * Checks if a type is compressible.
 *
 * Returns `true` if compressible and `false` otherwise.
 */
export function compressible(type: string): boolean {
  if (typeof type !== "string") return lookup(parse(type, parseOptions).type);

  // Same value as `parse()`: up to the first `;`, without spaces or tabs
  // around it. Lower casing is left until it is known to be needed.
  let start = 0;
  let end = type.indexOf(";");
  if (end === -1) end = type.length;
  while (start < end && isSpace(type.charCodeAt(start))) start++;
  while (end > start && isSpace(type.charCodeAt(end - 1))) end--;
  const value = type.slice(start, end);

  // Database types are lower case, so a match needs no lower casing.
  const known = types.get(value);
  if (known !== undefined) return known;
  const mime = value.toLowerCase();
  return mime === value ? fallback(mime) : lookup(mime);
}

function lookup(mime: string): boolean {
  return types.get(mime) ?? fallback(mime);
}

function isSpace(code: number): boolean {
  return code === 32 || code === 9;
}
