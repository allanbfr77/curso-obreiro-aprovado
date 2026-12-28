import { test } from 'node:test';
import assert from 'node:assert/strict';
import './cripto.js';
const { cifrar, decifrar } = globalThis.Cripto;
const dados = { prova: 'abc_123-XYZ' };
const bloco = await cifrar('1234', dados);

test('ida e volta', async () => assert.deepEqual(await decifrar('1234', bloco), dados));
test('ignora espaços no código', async () => assert.deepEqual(await decifrar(' 1234 ', bloco), dados));
test('rejeita código errado', async () => assert.rejects(decifrar('9999', bloco)));
test('arquivos: ida e volta em bytes', async () => {
  const { cifrarBytes, decifrarBytes } = globalThis.Cripto;
  const original = new Uint8Array(300000).map((_, i) => i % 251);
  const cifrado = await cifrarBytes('1234', original);
  assert.notDeepEqual(cifrado.slice(28, 60), original.slice(0, 32));
  assert.deepEqual(await decifrarBytes('1234', cifrado), original);
  await assert.rejects(decifrarBytes('9999', cifrado), { name: 'OperationError' });
});
