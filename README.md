# 🚀 Users API

Uma API REST desenvolvida com **Node.js**, utilizando boas práticas de arquitetura, integração com banco de dados e validação de dados.

## ✨ Funcionalidades

- 📌 CRUD de usuários
- 🗄️ Integração com PostgreSQL
- 🔄 ORM com Prisma
- ✅ Validação de dados
- 📦 Estrutura organizada por camadas
- 🌐 API REST

---

## 🛠️ Tecnologias

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Dotenv

---

## 📁 Estrutura do Projeto

```text
.
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Pré-requisitos

Antes de iniciar, certifique-se de possuir instalado:

- Node.js 18+
- PostgreSQL
- npm

---

## 🚀 Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/nodejs-users-api.git
```

Entre na pasta:

```bash
cd users-api
```

Instale as dependências:

```bash
npm install
```

---

## 🔐 Configuração

Crie um arquivo `.env` na raiz do projeto.

Exemplo:

```env
DATABASE_URL="postgresql://postgres:senha@localhost:5432/users_api"
PORT=3000
```

---

## 🗄️ Banco de Dados

Execute as migrations:

```bash
npx prisma migrate dev
```

Gerar o Prisma Client:

```bash
npx prisma generate
```

---

## ▶️ Executando a aplicação

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

A aplicação ficará disponível em:

```
http://localhost:3000
```

---

## 📚 Scripts

| Comando | Descrição |
|----------|-----------|
| `npm run dev` | Inicia o servidor em modo desenvolvimento |
| `npm start` | Inicia o servidor |
| `npx prisma migrate dev` | Executa migrations |
| `npx prisma generate` | Gera o Prisma Client |

---

## 📌 Tecnologias Utilizadas

- Express
- Prisma
- PostgreSQL
- Node.js

---

## 👨‍💻 Autor

Desenvolvido por **Arthur Primo**.