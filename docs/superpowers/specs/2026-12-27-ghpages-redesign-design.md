# Obreiro Aprovado: GitHub Pages e novo visual

**Intenção:** tirar o curso do Apps Script, publicar no GitHub Pages e aproximar o visual do invbotafogo.com.br.

**Objetivos:** mesmo conteúdo (8 aulas, prova, encerramento, dois bloqueios, mesmos links); visual da igreja (fundo `#14110E`, cabeçalho `#0B0B0C`, dourado `#E6B23E`, texto `#F6F5F1`, Montserrat, botões em pílula, logo oficial salva no repositório).

**Fora do escopo:** servidor, login, mudança de conteúdo, reescrever o histórico do git.

**Restrições:** um `index.html` estático, sem build; o repositório é público.

## Abordagens para os códigos

1. Manter em texto puro: simples, mas códigos e links legíveis no repositório.
2. **Cifrar os links bloqueados com o próprio código (escolhida):** impede a leitura direta; não resiste a força bruta.
3. Servidor que valida o código: proteção real, porém sai do GitHub Pages.

## Como

- AES-GCM com chave derivada por PBKDF2 (WebCrypto). O código não fica no repositório.
- `ferramentas/cifrar.mjs` gera os blocos cifrados a partir de `links-privados.json`, ignorado pelo git.
- O código digitado fica no `localStorage` para manter a liberação entre visitas.
- Publicação: GitHub Pages, branch `main`, raiz.

**A critério de quem implementa:** espaçamentos, ícones, estados de foco e layout no celular.

## Mudança aprovada: arquivos no repositório

Substitui o uso de links do Drive. Aulas em `arquivos/`; prova, mensagem final e apostila completa cifradas em `arquivos/bloqueado/` (AES-GCM com o código). Áudio no player do navegador, PDF com PDF.js (jsDelivr).

Para trocar um código ou arquivo bloqueado: ajustar `links-privados.json` e os originais em `privado/1/` e `privado/2/` (fora do git), rodar `node ferramentas/cifrar.mjs` e colar os blocos no `index.html`.

## Prova e encerramento

A prova final abre com as oito aulas concluídas (arquivo sem cifra, `arquivos/prova-final.pdf`). Só o encerramento continua cifrado com código.

## Aulas em sequência

Cada aula abre quando todos os áudios das anteriores tiverem 90% realmente tocados (`ferramentas/progresso.js`); o download de cada áudio abre junto com a conclusão dele. O código do responsável (chave `3` de `links-privados.json`) libera tudo. O progresso fica no aparelho; não é controle à prova de fraude.
