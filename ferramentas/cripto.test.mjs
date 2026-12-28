import { test } from 'node:test';
import assert from 'node:assert/strict';
import './cripto.js';
const { cifrar, decifrar } = globalThis.Cripto;
const dados = { prova: 'abc_123-XYZ' };
const bloco = await cifrar('1234', dados);

test('ida e volta', async () => assert.deepEqual(await decifrar('1234', bloco), dados));
test('ignora espaços no código', async () => assert.deepEqual(await decifrar(' 1234 ', bloco), dados));
test('rejeita código errado', async () => assert.rejects(decifrar('9999', bloco)));
