# Arquitetura técnica

## Por que o SDK oficial não entra diretamente no addon?

A API documentada do Revera/Myspoti executa `main.js` em Rhino 1.8.1, numa sandbox isolada. O ambiente não disponibiliza `require`, APIs de Node, DOM, `fetch`, timers nem acesso a classes Java. O SDK oficial do MEGA é uma biblioteca nativa C++.

Logo, compilar o SDK para Android não torna suas funções automaticamente acessíveis ao JavaScript da extensão. É necessária uma ponte implementada e autorizada pelo aplicativo host.

## Componentes propostos

### 1. Addon JavaScript

Responsabilidades:
- receber a faixa e seus metadados;
- solicitar ao host a resolução da faixa;
- devolver URL HTTPS temporária, MIME type e duração ao hook `audio-source`;
- oferecer arquivos compatíveis ao hook `download-source`;
- apresentar erros em linguagem clara.

### 2. Adaptador nativo MEGA

Responsabilidades:
- iniciar e encerrar sessões por meio do SDK oficial;
- autenticar sem entregar senha ou chave à extensão;
- listar pastas e arquivos;
- resolver metadados e tamanho;
- obter um fluxo ou URL temporária de mídia;
- renovar sessão e URLs expiradas;
- executar downloads com validação e cancelamento.

### 3. Ponte do host

A ponte ainda não faz parte da API pública documentada do Revera. Precisará ser proposta ao mantenedor. Requisitos mínimos:
- API versionada e estritamente tipada;
- isolamento por extensão;
- nenhum acesso arbitrário ao sistema de arquivos;
- nenhum token de sessão ou chave MEGA retornado ao JavaScript;
- URLs temporárias com validade curta;
- limites de tamanho, tempo e concorrência;
- confirmação explícita do usuário para login e logout.

## Organização da biblioteca

A conta do usuário já contém músicas organizadas em pastas. A primeira versão deverá preservar essa hierarquia e permitir navegar por pasta/artista/álbum sem mover ou renomear arquivos na nuvem.

## Correspondência de faixas

O Revera fornece título, artista, álbum, duração e, quando disponível, ISRC. A extensão deverá priorizar correspondência exata por identificadores/metadados e evitar selecionar outra gravação apenas por título semelhante. Para arquivos pessoais, uma tela de navegação por pastas é a forma confiável de escolher a faixa.

## Streaming

O SDK/host precisa fornecer um fluxo HTTP(S) compatível com o transporte de mídia do Revera, com suporte a solicitações Range quando possível, duração e MIME type corretos. Não anunciar FLAC/Hi-Res com base apenas na extensão do nome do arquivo: validar o conteúdo real.

## Plataformas

- Android: SDK oficial compilado para ABI(s) suportadas pelo aplicativo host, com JNI/NDK ou wrapper oficial.
- Windows/Linux: possível reutilizar o núcleo C++, mas será necessário um host desktop e uma ponte própria.
- O addon não deve declarar compatibilidade multiplataforma antes de cada host ser implementado e testado.
