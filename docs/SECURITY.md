# Segurança

## Princípios

1. Nunca solicitar senha MEGA em um campo de texto do addon.
2. Nunca armazenar senha, master key, session ID ou chave de arquivo no `manifest.json`, `main.js`, GitHub Pages, logs, issues ou commits.
3. Nunca enviar credenciais para servidores de terceiros.
4. Usar SDK oficial e armazenamento seguro do sistema operacional para sessão e segredos.
5. Exibir claramente o domínio e o estado da sessão ao usuário.
6. Oferecer desconexão que invalide a sessão local.
7. Minimizar permissões e dados persistidos.

## WebView

O fluxo `webview.auth` do Revera abre uma sessão isolada de navegador, mas a API documentada não expõe cookies ao addon. O login do MEGA não deve ser tratado como OAuth genérico nem automatizado por captura de formulário.

Uma WebView só será usada se houver um fluxo de autenticação oficialmente suportado pelo MEGA e uma integração host capaz de trocar o resultado por uma sessão SDK segura. Até essa validação, não há botão de login funcional.

## SDK e licenças

O SDK oficial do MEGA é um projeto separado. Antes de distribuir binários, revisar a licença vigente, avisos de copyright, dependências criptográficas e obrigações de distribuição. Não copiar bibliotecas ou binários para este repositório sem cumprir essas condições.

## Relato de vulnerabilidades

Não publique credenciais, links privados ou arquivos de sessão em issues. Para vulnerabilidades, contate o mantenedor por um canal privado disponível no perfil do GitHub.
