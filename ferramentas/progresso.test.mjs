import { test } from 'node:test';
import assert from 'node:assert/strict';
import './progresso.js';
const { juntar, fracao } = globalThis.Progresso;

test('une trechos sobrepostos sem contar duas vezes', () =>
  assert.deepEqual(juntar([[0, 10], [50, 60]], [[5, 20]]), [[0, 20], [50, 60]]));
test('ouvir o mesmo trecho de novo não aumenta', () =>
  assert.equal(fracao(juntar([[0, 30]], [[0, 30]]), 100), 0.3));
test('pular para o fim não conta o que ficou para trás', () =>
  assert.equal(fracao(juntar([[0, 5]], [[95, 100]]), 100), 0.1));
test('duração desconhecida vale zero', () => assert.equal(fracao([[0, 10]], NaN), 0));
