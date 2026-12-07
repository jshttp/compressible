/*!
 * compressible
 * Copyright(c) 2013 Jonathan Ong
 * Copyright(c) 2014 Jeremiah Senkpiel
 * Copyright(c) 2015 Douglas Christopher Wilson
 * MIT Licensed
 */

import { parse } from "content-type";
import { fallback } from "./fallback.js";
import { types } from "./types.js";

const parseOptions = { parameters: false };

/**
 * Checks if a type is compressible.
 *
 * Returns `true` if compressible, `false` if non-compressible or the input
 * is not a string, or `undefined` if indeterminate.
 */
export function compressible(type: string): boolean | undefined {
  const { type: mime } = parse(type, parseOptions);
  return types[mime] ?? fallback(mime);
}
