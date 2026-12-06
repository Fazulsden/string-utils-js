const assert = require('assert');
const { slugify, capitalize, truncate, camelToSnake, snakeToCamel, countWords } = require('./index');

assert.strictEqual(slugify('  Hello, World!  '), 'hello-world');
assert.strictEqual(slugify('Crème Brûlée 2'), 'creme-brulee-2');
assert.strictEqual(slugify('---'), '');
assert.strictEqual(capitalize('karachi'), 'Karachi');
assert.strictEqual(capitalize(''), '');
assert.strictEqual(truncate('short', 10), 'short');
assert.strictEqual(truncate('the quick brown fox jumps', 15), 'the quick...');
assert.strictEqual(truncate('abcdefghijklmnop', 8), 'abcde...');
assert.ok(truncate('the quick brown fox jumps', 15).length <= 15);
assert.strictEqual(truncate('abcdef', 2), '..');
assert.strictEqual(camelToSnake('userFirstName'), 'user_first_name');
assert.strictEqual(snakeToCamel('user_first_name'), 'userFirstName');
assert.strictEqual(countWords('  one two   three '), 3);
assert.strictEqual(countWords('   '), 0);
console.log('all checks passed');
