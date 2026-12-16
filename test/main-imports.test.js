const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const loyalty = require('../loyalty-lines');

// O cupom quebrava com "renderLoyaltyRewardHtml is not defined": main.js usava as funções sem importar.
test('main.js importa toda função de loyalty-lines que usa no cupom', () => {
  const main = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
  const used = [...new Set(main.match(/\brenderLoyalty\w+(?=\()/g) || [])];
  assert.ok(used.length > 0);
  const importLine = main.match(/const \{([^}]+)\} = require\('\.\/loyalty-lines'\)/);
  assert.ok(importLine, 'main.js não importa ./loyalty-lines');
  const imported = importLine[1].split(',').map((s) => s.trim());
  for (const name of used) {
    assert.ok(imported.includes(name), `${name} usado sem importar`);
    assert.equal(typeof loyalty[name], 'function');
  }
});
