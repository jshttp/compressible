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
  const { type: mime } = parse(type, parseOptions);
  return types.get(mime) ?? fallback(mime);
}
