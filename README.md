# React + Vite

# Soul Kitchen

**Soul Kitchen** é uma aplicação web desenvolvida em **React** que simula a gestão completa de um restaurante, com diferentes perfis de utilizador (Gestor, Consumidor e Cozinha).
O objetivo do projeto é demonstrar domínio de **componentização**, **gestão de estado**, **React Router**, **Context API** e **integração com uma API (JSON Server)**.

---

##  Funcionalidades

###  Autenticação

* Registo de utilizadores (nome, email, password, role)
* Login com validação de credenciais
* Persistência de sessão com `localStorage`
* Rotas protegidas por perfil (`ProtectedRoute`)

###  Gestor

* Criar, editar e remover pratos do menu (CRUD)
* Organização do menu por categorias
* Interface simples e funcional

###  Cozinha

* Visualização de todos os pedidos
* Alteração do estado do pedido:

  * Pendente → Em confeção → Pronto → Entregue
* Interface por cartões com feedback visual por estado

###  Consumidor

* Visualização do menu
* Adicionar pratos ao pedido
* Carrinho de compras com total
* Finalizar pedido e envio para a cozinha
* Mensagem de confirmação de pedido enviado

---

##  Tecnologias Utilizadas

* **React (Vite)**
* **React Router DOM**
* **Context API**
* **JSON Server**
* **CSS puro (Design System próprio)**
* **Git & GitHub**

---

##  Estrutura do Projeto

```
src/
 ├─ components/
 │   ├─ Consumer/
 │   ├─ Kitchen/
 │   ├─ Manager/
 │   ├─ Layout/
 │   └─ ProtectedRoute.jsx
 ├─ contexts/
 │   └─ AuthContext.jsx
 ├─ pages/
 │   ├─ HomePage.jsx
 │   ├─ LoginPage.jsx
 │   ├─ RegisterPage.jsx
 │   ├─ ConsumerPage.jsx
 │   ├─ ManagerPage.jsx
 │   └─ KitchenPage.jsx
 ├─ services/
 │   ├─ menuService.js
 │   ├─ ordersService.js
 │   └─ usersService.js
 ├─ styles/
 ├─ App.jsx
 ├─ App.css
 └─ main.jsx
```

---

## ▶ Como correr o projeto localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/saramelodesign-arch/soul-kitchen.git
cd soul-kitchen
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Iniciar o JSON Server

```bash
npx json-server --watch db.json --port 3000
```

### 4. Iniciar a aplicação

```bash
npm run dev
```

A aplicação ficará disponível em:

```
http://localhost:5173
```

---

##  Perfis de Utilizador (exemplo)

* **Gestor**
  * Role: `gestor`

* **Consumidor**
  * Role: `consumidor`

* **Cozinha**
  * Role: `cozinha`

> O role define automaticamente a navegação após o login.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
