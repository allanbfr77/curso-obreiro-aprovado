// Uso: node ferramentas/cifrar.mjs
// Lê os códigos de links-privados.json ({"1":{"codigo":""},"2":{...}}) e os
// originais em privado/1/ e privado/2/ (ambos fora do git), grava
// arquivos/bloqueado/<nome>.bin e imprime o objeto BLOCOS do index.html.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import './cripto.js';

const raiz = new URL('../', import.meta.url);
const codigos = JSON.parse(readFileSync(new URL('links-privados.json', raiz), 'utf8'));
mkdirSync(new URL('arquivos/bloqueado/', raiz), { recursive: true });

for (const [n, { codigo }] of Object.entries(codigos)) {
  if (n === '3') { console.log(`3: '${await globalThis.Cripto.cifrar(codigo, { ok: true })}',`); continue; } // código do responsável
  for (const nome of readdirSync(new URL(`privado/${n}/`, raiz))) {
    const cifrado = await globalThis.Cripto.cifrarBytes(codigo, readFileSync(new URL(`privado/${n}/${nome}`, raiz)));
    writeFileSync(new URL(`arquivos/bloqueado/${nome.replace(/\.\w+$/, '')}.bin`, raiz), cifrado);
  }
  console.log(`${n}: '${await globalThis.Cripto.cifrar(codigo, { ok: true })}',`);
}
