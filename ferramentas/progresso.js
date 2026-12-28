/* Trechos de áudio realmente tocados: listas de [início, fim] em segundos. */
(function (raiz) {
  function juntar(a, b) {
    var todos = a.concat(b).map(function (t) { return [t[0], t[1]]; })
      .sort(function (x, y) { return x[0] - y[0]; });
    var saida = [];
    todos.forEach(function (t) {
      var ultimo = saida[saida.length - 1];
      if (ultimo && t[0] <= ultimo[1] + 1) ultimo[1] = Math.max(ultimo[1], t[1]);
      else saida.push(t);
    });
    return saida;
  }
  function fracao(trechos, duracao) {
    if (!(duracao > 0) || !isFinite(duracao)) return 0;
    var soma = trechos.reduce(function (s, t) { return s + t[1] - t[0]; }, 0);
    return Math.min(1, soma / duracao);
  }
  raiz.Progresso = { juntar: juntar, fracao: fracao };
})(globalThis);
