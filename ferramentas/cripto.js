/* AES-GCM com chave derivada do código (PBKDF2). Bloco: base64(salt16 + iv12 + cifrado). */
(function (raiz) {
  var texto = new TextEncoder();

  async function chave(codigo, salt) {
    var base = await crypto.subtle.importKey('raw', texto.encode(String(codigo).trim()), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: salt, iterations: 600000, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }

  async function cifrar(codigo, dados) {
    var salt = crypto.getRandomValues(new Uint8Array(16));
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var cifrado = new Uint8Array(await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: iv }, await chave(codigo, salt), texto.encode(JSON.stringify(dados))));
    return btoa(String.fromCharCode.apply(null, [].concat(Array.from(salt), Array.from(iv), Array.from(cifrado))));
  }

  async function decifrar(codigo, bloco) {
    var bytes = Uint8Array.from(atob(bloco), function (c) { return c.charCodeAt(0); });
    var claro = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: bytes.slice(16, 28) }, await chave(codigo, bytes.slice(0, 16)), bytes.slice(28));
    return JSON.parse(new TextDecoder().decode(claro));
  }

  raiz.Cripto = { cifrar: cifrar, decifrar: decifrar };
})(globalThis);
