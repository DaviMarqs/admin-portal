# 📌 Admin Portal – Fullstack Application

Este projeto é um **portal administrativo** desenvolvido como desafio técnico. Ele oferece autenticação, gerenciamento de usuários e clientes, com frontend moderno e backend robusto.

---

## 🚀 Stack Utilizada

- **Frontend**

  - [React](https://react.dev/) + [Vite](https://vitejs.dev/)
  - [shadcn/ui](https://ui.shadcn.com/) (design system baseado em Radix + Tailwind)
  - [TailwindCSS](https://tailwindcss.com/)
  - [Axios](https://axios-http.com/) para consumo da API
  - [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) para validação

- **Backend**

  - [NestJS](https://nestjs.com/) (framework Node com TypeScript)
  - [TypeORM](https://typeorm.io/)
  - [MySQL](https://www.mysql.com/)
  - Autenticação JWT
  - Swagger para documentação da API

- **Infra**
  - [Docker](https://www.docker.com/) e **Docker Compose** para orquestração
  - Migrations automáticas rodando no container

---

## 🔑 Credenciais iniciais

Ao subir o projeto, um usuário administrador padrão é criado automaticamente:

📧 Email: admin@admin.com
🔑 Senha: admin123

O **admin** pode acessar o portal e criar novos usuários.

---

## ⚙️ Como rodar o projeto

### 1️⃣ Pré-requisitos

- Docker e Docker Compose instalados

### 2️⃣ Clonar o repositório

```bash
git clone https://github.com/DaviMarqs/admin-portal.git
cd admin-portal/docker

3️⃣ Subir os containers

docker compose up --build

4️⃣ Acessar os serviços
Frontend: http://localhost:5173
Backend API: http://localhost:9000/api
Swagger: http://localhost:9000/docs

🧪 Rodando os testes

Backend
Dentro da pasta server:
npm install
npm run test

🔄 Fluxo da aplicação
Login
    O usuário acessa o portal e faz login com email e senha.
        Admin inicial: admin@admin.com / admin123.

Dashboard
    Após o login, é redirecionado para o Dashboard.

Gerenciamento de Usuários
    O admin pode criar novos usuários, que terão acesso ao portal.

Gerenciamento de Clientes
    CRUD de clientes com informações pessoais e endereços.

📖 Documentação da API (Swagger)
A API está documentada via Swagger e pode ser acessada em:
    👉 http://localhost:9000/docs
    Lá você encontra todas as rotas disponíveis e pode testar as requisições.
```
