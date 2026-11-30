# NuvemSonora

**Sua biblioteca musical do MEGA dentro do Revera.**

NuvemSonora é um projeto comunitário em desenvolvimento para integrar bibliotecas de áudio organizadas em pastas no MEGA ao Revera (Myspoti), com streaming e downloads.

> **Estado atual: protótipo de arquitetura.** O repositório inicial documenta a extensão e a integração nativa necessária. Ainda não autentica no MEGA nem reproduz arquivos. Não insira sua senha ou chave MEGA em configurações, issues ou arquivos deste repositório.

## Objetivos

- Navegar por pastas e subpastas da conta MEGA.
- Identificar arquivos de áudio e metadados básicos.
- Reproduzir áudio remoto no player do Revera.
- Baixar faixas para uso offline, respeitando os direitos e permissões do titular.
- Oferecer interface, mensagens e documentação em português brasileiro.
- Manter credenciais, chaves e sessões protegidas.

## Arquitetura

O Revera executa extensões JavaScript em uma sandbox Rhino: sem `require`, DOM, timers, Java ou chamadas de rede arbitrárias. Por isso, o SDK oficial C++ do MEGA **não pode ser carregado diretamente** por `main.js`.

O caminho planejado é:

1. **Extensão Revera (JavaScript):** manifesto, configurações e hooks `audio-source` / `download-source`.
2. **Componente nativo Android:** integração com o SDK oficial do MEGA, autenticação e operações criptográficas dentro do processo confiável.
3. **Contrato local e restrito:** ponte definida pelo host Revera, com tokens de curta duração e URLs de mídia temporárias. Essa ponte ainda depende de suporte do aplicativo anfitrião.
4. **Futuro desktop:** avaliar um host/bridge compatível com o SDK C++ para Windows e Linux, sem presumir que a extensão Android seja automaticamente multiplataforma.

Não será implementado um formulário que recolha a senha MEGA dentro da extensão nem um WebView que finja ser OAuth. O MEGA usa autenticação própria; o fluxo correto precisa ser validado com o SDK oficial.

## Estrutura

- `manifest.json` — manifesto da extensão.
- `main.js` — hooks iniciais, ainda sem acesso à conta.
- `docs/ARCHITECTURE.md` — desenho técnico e limites conhecidos.
- `docs/SECURITY.md` — modelo de segurança e decisões de autenticação.

## Compatibilidade

A API de extensões documentada pelo projeto Revera/Myspoti é a referência para o pacote. O manifesto declara apenas ações previstas pela API documentada. O suporte efetivo ao MEGA depende da implementação da ponte nativa pelo Revera ou por um componente host autorizado.

## Desenvolvimento

Este projeto ainda não publica um pacote instalável funcional. Não use links de manifesto como se a extensão já estivesse pronta.

## Licença

MIT para o código deste repositório. O SDK oficial do MEGA e suas dependências mantêm suas próprias licenças e avisos.
