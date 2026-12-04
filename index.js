/*!
 * compressible
 * Copyright(c) 2013 Jonathan Ong
 * Copyright(c) 2014 Jeremiah Senkpiel
 * Copyright(c) 2015 Douglas Christopher Wilson
 * MIT Licensed
 */

'use strict'

/**
 * Module dependencies.
 * @private
 */

var data = require('./lib/types.json')
var fallback = require('./lib/fallback')

/**
 * Module variables.
 * @private
 */

var EXTRACT_TYPE_REGEXP = /^\s*([^;\s]*)(?:;|\s|$)/

var types = Object.create(null)

Object.keys(data).forEach(function (mime) {
  types[mime] = data[mime]
})

/**
 * Module exports.
 * @public
 */

module.exports = compressible

/**
 * Checks if a type is compressible.
 *
 * @param {string} type
 * @return {(boolean|undefined)} Returns `true` if compressible, `false` if not, or `undefined` if indeterminate.
 * @public
 */

function compressible (type) {
  if (typeof type !== 'string') return false

  var match = EXTRACT_TYPE_REGEXP.exec(type)
  if (!match) return undefined

  var mime = match[1].toLowerCase()
  var flag = types[mime]

  // Node.js 0.8 can return null for __proto__ on a null-prototype object.
  if (typeof flag === 'boolean') return flag

  return fallback(mime)
}
