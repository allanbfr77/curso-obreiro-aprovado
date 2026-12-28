// Uso: node ferramentas/cifrar.mjs
// Lê links-privados.json (fora do git): {"1":{"codigo":"","links":{}},"2":{...}}
// e imprime o objeto BLOCOS para colar no index.html.
import { readFileSync } from 'node:fs';
import './cripto.js';

const entrada = JSON.parse(readFileSync(new URL('../links-privados.json', import.meta.url), 'utf8'));
for (const [n, { codigo, links }] of Object.entries(entrada)) {
  console.log(`${n}: '${await globalThis.Cripto.cifrar(codigo, links)}',`);
}
