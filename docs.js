const fs = require('node:fs');
const {version} = require('./package.json');
const api = fs.readFileSync('plan.js','utf8').split(/\r?\n/)
  .filter(line => line.startsWith('// @api '))
  .map(line => '- ' + line.slice(8));
if (api.length !== Object.keys(require('./plan')).length) {
  throw new Error('Для каждого экспорта требуется описание');
}
fs.writeFileSync('API.md', ['# Planner '+version, '', ...api, ''].join('\n'));
console.log('API.md:', version, api.length, 'exports');
