# Eternia AI Builder

Site institucional da Eternia com construtor de páginas, prévia ao vivo e assistente de IA.

## Recursos

- Assistente de IA para alterar textos, cores, fontes, cards, botões e seções.
- Prévia instantânea em computador, tablet e celular.
- Comparação Antes/Depois das alterações feitas pela IA.
- Histórico com desfazer e refazer.
- Português, inglês e espanhol.
- Upload de logo, imagem principal e galeria.
- Exportação do site final em HTML.
- Exportação e importação do projeto em JSON.
- Modo demonstração quando não existe chave de API.
- Backend Node.js sem dependências externas.

## Estrutura do repositório

```text
.
├── index.html
├── builder.html
├── styles.css
├── script.js
├── builder-assets/
│   ├── builder.css
│   ├── builder.js
│   ├── renderer.js
│   └── templates.js
├── server.js
├── package.json
├── package-lock.json
├── render.yaml
├── .env.example
├── .gitignore
└── README.md
```

## Rodar no Mac

É necessário ter o Node.js 20 ou superior instalado.

1. Abra o Terminal na pasta do projeto.
2. Execute:

```bash
npm start
```

3. Abra no navegador:

```text
http://localhost:3000/builder.html
```

Sem chave configurada, o builder funciona no modo demonstração.

## Ativar a IA real

1. Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

2. Abra o arquivo `.env` e preencha:

```env
OPENAI_API_KEY=sk-proj-sua-chave-aqui
OPENAI_MODEL=gpt-5-mini
PORT=3000
```

3. Reinicie o servidor:

```bash
npm start
```

A chave fica somente no servidor. O arquivo `.env` está ignorado pelo Git e não deve ser enviado ao GitHub.

Para conferir o estado da IA, abra:

```text
http://localhost:3000/api/ai/status
```

## Enviar ao GitHub pelo navegador

1. Crie um repositório vazio no GitHub.
2. Abra **Add file → Upload files**.
3. Extraia o ZIP deste projeto.
4. Arraste todos os arquivos e a pasta `builder-assets` para o GitHub.
5. Clique em **Commit changes**.

O `index.html`, `server.js` e `package.json` devem ficar na raiz do repositório.

## Publicar com IA real no Render

O GitHub armazena o código, mas o GitHub Pages não executa o backend da IA. Para usar a IA real, publique o repositório em um serviço Node.js, como o Render.

1. No Render, escolha **New → Blueprint** ou **Web Service**.
2. Conecte o repositório do GitHub.
3. O arquivo `render.yaml` já contém a configuração do serviço.
4. Cadastre a variável secreta:

```text
OPENAI_API_KEY = sua chave da API
```

5. O modelo padrão já está configurado como:

```text
OPENAI_MODEL = gpt-5-mini
```

Não publique a chave no código nem no GitHub.

## Verificações

```bash
npm run check
```

Rotas de teste:

```text
GET /api/health
GET /api/ai/status
```

## Observação

O modo de IA utiliza a API Responses com saída estruturada. As alterações são validadas antes de serem aplicadas à página, evitando que a IA injete HTML ou JavaScript diretamente no projeto.
