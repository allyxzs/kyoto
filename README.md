<div align="center">
  <img
  src="https://raw.githubusercontent.com/allyxzs/kyoto/main/kyoto-mark.svg"
  width="72"
  alt="Kyoto logo"
/>
  <p><strong>Seu próximo “oi” começa com um bom portfólio.</strong></p>
  <p>Um estúdio simples para transformar cinco respostas em uma presença profissional pronta para editar.</p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-15-111111?style=flat-square&logo=nextdotjs" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/AI-OpenAI%20%7C%20Gemini-c8f169?style=flat-square" alt="OpenAI e Gemini" />
  </p>
</div>

![Prévia da interface Kyoto](https://raw.githubusercontent.com/allyxzs/kyoto/main/kyoto-preview.svg)

## Uma boa apresentação, sem começar do zero

Kyoto guia a pessoa por cinco perguntas curtas e monta dois materiais que podem ser personalizados: uma página de portfólio em HTML e um README em Markdown. A interface mostra uma prévia enquanto o conteúdo ganha forma.

## O que vem no estúdio

- **Cinco perguntas guiadas** para nome, atuação, história, habilidades e projetos.
- **Três direções visuais**: Mono, Editorial e Aurora.
- **Geração opcional por IA** com OpenAI ou Gemini, mantendo as chaves no servidor.
- **Modo demonstração** para explorar a experiência sem configurar uma chave.
- **Prévia responsiva** do portfólio gerado.
- **README editável** com projetos, tecnologias e apresentação pessoal.
- **Download e cópia** do HTML e do Markdown.
- **Português do Brasil** na experiência completa.

## Prévia

![Kyoto em ação — perguntas e prévia do portfólio](https://raw.githubusercontent.com/allyxzs/kyoto/main/kyoto-preview.svg)

## Tecnologias

| Camada | Escolhas |
|---|---|
| Interface | Next.js App Router, React e TypeScript |
| Estilo | CSS responsivo e componentes leves |
| IA | OpenAI Chat Completions ou Gemini Generate Content |
| Saída | HTML independente e README Markdown |

## Configuração da IA

O modo demonstração funciona sem credenciais. Para conectar um provedor, configure `OPENAI_API_KEY` ou `GEMINI_API_KEY` no ambiente do servidor. Os nomes de modelo podem ser ajustados por `OPENAI_MODEL` e `GEMINI_MODEL`. Consulte `.env.example` para os campos disponíveis.

As chaves são lidas exclusivamente pela rota do servidor e não são incluídas no código enviado ao navegador.

## Estrutura

```text
app/
  api/generate/       rota de geração com IA e fallback
  globals.css         identidade visual e layout responsivo
  page.tsx            fluxo de criação e prévia
lib/
  content.ts          modelos de demonstração e exportação
  types.ts            tipos e opções de template
public/
  kyoto-mark.svg      símbolo da marca
  kyoto-preview.svg   ilustração da interface
```

## Feito para personalizar

O HTML exportado é independente e pode ser adaptado livremente. O README gerado também fica disponível em um editor dentro da própria interface, para ajustar voz, projetos e links antes de usar.

<div align="center">
  <sub>KYOTO — feito com cuidado para quem cria.</sub>
</div>
