'use strict'

var COMPRESSIBLE_TYPE_REGEXP = /^text\/|\+(?:json|text|xml)$/
var ZIP_TYPE_REGEXP = /\+zip$/

module.exports = function fallback (mime) {
  if (COMPRESSIBLE_TYPE_REGEXP.test(mime)) return true
  if (ZIP_TYPE_REGEXP.test(mime)) return false
}
