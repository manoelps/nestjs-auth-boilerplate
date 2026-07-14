# NestJS Auth Boilerplate

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

Uma API de autenticação desenvolvida com **NestJS**, seguindo boas práticas de arquitetura, segurança e organização de código.

O objetivo deste projeto é servir como uma base reutilizável para aplicações que necessitam de um sistema de autenticação moderno, seguro e escalável.

---

## 🚀 Funcionalidades

- ✅ Login com Google (OAuth 2.0)
- ✅ Autenticação com JWT
- ✅ Access Token e Refresh Token
- ✅ Rotação de Refresh Token
- ✅ Logout seguro
- ✅ Controle de acesso baseado em papéis (RBAC)
- ✅ Proteção de rotas com Guards
- ✅ Cookies HttpOnly
- ✅ Rate Limiting
- ✅ Validação global de requisições
- ✅ Tratamento global de exceções
- ✅ Documentação automática com Swagger
- ✅ Prisma ORM
- ✅ PostgreSQL
- ✅ Arquitetura modular

---

## 🏗️ Tecnologias

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Passport
- JWT
- Google OAuth
- Swagger / OpenAPI
- Docker

---

## 📁 Estrutura do projeto

```text
src
├── auth
│   ├── config
│   ├── decorators
│   ├── enums
│   ├── guards
│   ├── strategies
│   └── types
├── common
├── users
├── utils
├── generated
└── prisma
```

---

## 🔐 Fluxo de autenticação

```text
Google OAuth
        │
        ▼
Callback OAuth
        │
        ▼
Criação/Atualização do usuário
        │
        ▼
Geração do Access Token
        │
        ▼
Geração do Refresh Token
        │
        ▼
Armazenamento seguro
        │
        ▼
Cookies HttpOnly
        │
        ▼
Rotas protegidas
```

---

## 🛡️ Recursos de segurança

- Autenticação baseada em JWT.
- Access Token e Refresh Token.
- Rotação de Refresh Tokens.
- Logout seguro.
- Cookies HttpOnly.
- Controle de acesso baseado em papéis (RBAC).
- Guards para autenticação e autorização.
- Estratégias Passport (JWT, Refresh Token e Google OAuth).
- Rate Limiting para mitigação de ataques de força bruta.
- Validação global utilizando ValidationPipe.
- Tratamento centralizado de exceções.

---

## 📖 Documentação

Após iniciar a aplicação:

```
http://localhost:3000/api/docs
```

A documentação é gerada automaticamente utilizando **Swagger/OpenAPI**.

---

## 📌 Principais endpoints

### Authentication

| Método | Endpoint                    | Descrição                            |
| ------ | --------------------------- | ------------------------------------ |
| GET    | `/api/auth/google`          | Inicia autenticação via Google OAuth |
| GET    | `/api/auth/google/callback` | Callback do Google OAuth             |
| POST   | `/api/auth/refresh`         | Renova o Access Token                |
| POST   | `/api/auth/logout`          | Realiza logout do usuário            |

### Users

| Método | Endpoint                      | Descrição                          |
| ------ | ----------------------------- | ---------------------------------- |
| GET    | `/api/admin/users`            | Lista usuários (Admin)             |
| GET    | `/api/admin/users/:id/status` | Desabilita conta de usuário por ID |

---

## 🚀 Como executar

### 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- **Node.js** (v22 ou superior)
- **NPM**, **PNPM** ou **Yarn**
- **Docker** e **Docker Compose** (opcional, para o banco de dados)

---

### 🌐 Configuração do Google Cloud Console

Como este projeto utiliza o login social do Google, você precisa obter as credenciais de cliente antes de configurar o ambiente:

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/).
2. Crie um novo projeto (ou selecione um existente).
3. No menu lateral, vá em **APIs e Serviços** > **Tela de consentimento OAuth** (OAuth consent screen):
   - Escolha o tipo de usuário **Externo** (External) e clique em criar.
   - Preencha as informações básicas do app (Nome, e-mail de suporte) e salve até o final.
4. Vá em **Credenciais** (Credentials) > **Criar Credenciais** > **ID do cliente OAuth** (OAuth client ID).
5. Selecione o tipo de aplicativo como **Aplicativo da Web** (Web application).
6. Configure as URIs de redirecionamento:
   - **Origens JavaScript autorizadas:** `http://localhost:3000`
   - **URIs de redirecionamento autorizadas:** `http://localhost:3000/api/auth/google/callback` _(ou a rota exata que você definiu no NestJS)_
7. Clique em **Criar** e copie o **Client ID** e o **Client Secret** gerados para colar no seu arquivo `.env`.

---

### 1. Clonar e Instalar Dependências

Clone o repositório e instale as dependências do projeto:

```bash
# Clonar o repositório
git clone https://github.com/manoelps/nestjs-auth-boilerplate.git

# Entrar na pasta
cd nestjs-auth-boilerplate
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo .env na raiz do projeto baseado no arquivo .env.example:

```env
cp .env.example .env
```

### 4. Inicializar o Banco de Dados

Se você utiliza Docker, pode iniciar o banco de dados PostgreSQL rodando:

```bash
docker-compose up -d

ou

docker compose up -d
```

Com o banco de dados ativo, execute as migrations do Prisma para estruturar as tabelas:

```bash
npx prisma migrate dev
```

Gerando o Prisma Client:

```bash
npx prisma generate
```

### 5. Iniciar aplicação

Agora, basta iniciar o servidor de desenvolvimento do NestJS:

```bash
npm run start:dev
```

A API estará disponível em: `http://localhost:3000`

---

## 🛠️ Visualizar o Banco de Dados (Opcional)

Para visualizar, criar ou editar os dados salvos no banco através de uma interface gráfica direto no seu navegador, você pode iniciar o Prisma Studio:

```bash
npx prisma studio
```

---

## 📌 Roadmap

- [x] Google OAuth
- [x] JWT Authentication
- [x] Refresh Token
- [x] Logout
- [x] RBAC (Roles)
- [x] Swagger
- [x] Rate Limiting
- [x] Prisma ORM
- [x] PostgreSQL
- [ ] Session Management
- [ ] Email Verification
- [ ] Multi-Factor Authentication (MFA)
- [ ] Audit Logs

---

## 🎯 Objetivo

Este projeto foi criado para demonstrar a implementação de um fluxo completo de autenticação utilizando o ecossistema NestJS, aplicando conceitos de arquitetura modular, segurança, escalabilidade e boas práticas de desenvolvimento.

---

## 👨‍💻 Autor

**Manoel Pereira dos Santos**

- LinkedIn: https://linkedin.com/in/manoelps
- GitHub: https://github.com/manoelps
