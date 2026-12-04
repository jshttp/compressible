'use strict'

var db = require('mime-db')
var fallback = require('../lib/fallback')
var fs = require('fs')
var path = require('path')

var types = Object.create(null)

Object.keys(db).sort().forEach(function (type) {
  var flag = db[type].compressible

  if (typeof flag === 'boolean' && flag !== fallback(type)) {
    types[type] = flag
  }
})

fs.writeFileSync(path.join(__dirname, '../lib/types.json'), JSON.stringify(types, null, 2) + '\n')
