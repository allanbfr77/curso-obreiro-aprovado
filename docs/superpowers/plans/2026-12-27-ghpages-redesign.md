# GitHub Pages e novo visual: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** publicar o curso no GitHub Pages com o visual do invbotafogo.com.br e os links bloqueados cifrados.

**Architecture:** um `index.html` estático. Os links de cada bloqueio são um bloco AES-GCM embutido, aberto com o código digitado via WebCrypto.

**Tech Stack:** HTML, CSS, JavaScript sem build; Node para o script de cifragem e o teste.

**Spec:** `docs/superpowers/specs/2026-12-27-ghpages-redesign-design.md`

## Global Constraints

- Cores: fundo `#14110E`, cabeçalho `#0B0B0C`, dourado `#E6B23E`, texto `#F6F5F1`; fonte Montserrat; botões em pílula.
- Códigos e links bloqueados nunca em texto puro em arquivo versionado.
- Mesmo conteúdo e mesmos links do `index.html` atual.

## Review Focus

- Código errado: mostra "Código incorreto", nada é liberado.
- `localStorage` indisponível: desbloqueio funciona na sessão.
- Código salvo que não abre mais (código trocado): volta a bloqueado e apaga o salvo.
- Espaços em volta do código: ignorados.
- Tela de 360px: sem rolagem horizontal.

---

### Task 1: Cifragem

**Files:** Create `ferramentas/cripto.js`, `ferramentas/cifrar.mjs`, `ferramentas/cripto.test.mjs`, `.gitignore` (`links-privados.json`).

**Interfaces:** `cripto.js` expõe em `globalThis.Cripto`: `cifrar(codigo: string, dados: object): Promise<string>` e `decifrar(codigo: string, bloco: string): Promise<object>` (rejeita com código errado). `bloco` = base64 de salt(16) + iv(12) + texto cifrado. PBKDF2-SHA256, 600000 iterações. `decifrar` aplica `trim()` no código.

- [ ] Teste (`node --test ferramentas/cripto.test.mjs`), com códigos fictícios: ida e volta devolve o mesmo objeto; `decifrar(' 1234 ', bloco)` abre; `decifrar('9999', bloco)` rejeita. Rodar e ver falhar.
- [ ] Implementar `cripto.js` e `cifrar.mjs` (lê `links-privados.json` no formato `{"1":{"codigo":"","links":{}},"2":{...}}` e imprime os dois blocos).
- [ ] Rodar o teste: 3 passam.
- [ ] Commit.

### Task 2: Página nova

**Files:** Modify `index.html`; Create `assets/logo.png` (de `https://invbotafogo.com.br/assets/logo-D3TWgiFq.png`), `.nojekyll`.

**Interfaces:** consome `Cripto.decifrar` via `<script src="ferramentas/cripto.js">`. Chaves de `links`: bloqueio 1 `prova`; bloqueio 2 `audio`, `apostila`.

- [ ] Gerar `links-privados.json` (ignorado) a partir do `index.html` atual e produzir os blocos.
- [ ] Reescrever `index.html`: estrutura aprovada no esboço (cabeçalho com logo, abertura, Parte I em cartões com as 8 aulas, Partes II e III trancadas, rodapé); manter mostrar/ocultar senha, "Bloquear novamente" e foco visível. Guardar o código em `localStorage` (`oa_c1`, `oa_c2`) dentro de `try`.
- [ ] Verificar: busca pelos IDs dos três arquivos bloqueados e pelos dois códigos no `index.html` não retorna nada.
- [ ] Commit.

### Task 3: Verificação e publicação

- [ ] Servir localmente e, no navegador: os dois bloqueios abrem com os códigos certos e recusam errados; recarregar mantém; "Bloquear novamente" tranca; 360px sem rolagem horizontal; console sem erros.
- [ ] Com autorização do usuário: push da `main` e GitHub Pages (Settings → Pages → branch `main`, raiz); abrir a URL publicada.
