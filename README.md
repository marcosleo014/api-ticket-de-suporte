# API de Tickets de Suporte

API REST desenvolvida durante o curso Full Stack da Rocketseat, no módulo Fundamentos do Node.js.

## Sobre o projeto

Esta API permite gerenciar ticket de suporte técnico, permitindo criar um ticket solicitando suporte, atualizar as informações do ticket, listar os tickets podendo filtrar pelo status e atualizar o status de um ticket para fechado.

## Funcionalidades

- Criar tickets
- Listar todos os tickets
- Filtrar tickets por status
- Atualizar informações de um ticket
- Fechar um ticket

## Tecnologias utilizadas

- Node.js
- JavaScript
- HTTP nativo
- File System (fs)
- JSON como persistência de dados

## Aprendizados

Projeto desenvolvido para praticar conceitos fundamentais de Node.js, como:

- Criação de servidores HTTP
- Rotas
- Métodos HTTP
- Persistência de dados em JSON
- Manipulação de arquivos com `fs`
- Streams
- CRUD
- Query Parameters
- Route Parameters

## Estrutura da API

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/tickets` | Criar um ticket |
| GET | `/tickets` | Listar tickets |
| PATCH | `/tickets/:id` | Atualizar um ticket |
| PATCH | `/tickets/:id/close` | Fechar um ticket |
| DELETE | `/tickets/:id` | Excluir um ticket |

## Rotas da API

### Criar Ticket

Cria um novo ticket de suporte.

- **Método:** `POST`
- **URL:** `/tickets`

**Corpo da requisição (JSON):**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|:-----------:|-----------|
| `equipment` | string | sim | Nome do equipamento (ex.: computador). |
| `description` | string | sim | Descrição do problema. |
| `user_name` | string | sim | Nome do usuário que está criando o ticket. |

---

### Obter Tickets

Retorna uma lista de todos os tickets de suporte.

- **Método:** `GET`
- **URL:** `/tickets`

**Query Parameters**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|:-----------:|-----------|
| `status` | string | não | Filtra os tickets pelo status (`open` ou `closed`). |

---

### Atualizar Ticket

Atualiza as informações de um ticket específico.

- **Método:** `PATCH`
- **URL:** `/tickets/:id`

**Parâmetros de rota**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|:-----------:|-----------|
| `id` | UUID | sim | ID do ticket. |

**Corpo da requisição (JSON)**

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|:-----------:|-----------|
| `equipment` | string | sim | Nome do equipamento. |
| `description` | string | sim | Descrição do problema. |

> **Observação:** O campo `user_name` não pode ser alterado.

---

### Fechar Ticket

Altera o status de um ticket para **`closed`**.

- **Método:** `PATCH`
- **URL:** `/tickets/:id/status`

**Parâmetros de rota**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|:-----------:|-----------|
| `id` | UUID | sim | ID do ticket. |

---

### Excluir Ticket

Exclui um ticket específico.

- **Método:** `DELETE`
- **URL:** `/tickets/:id`

**Parâmetros de rota**

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|:-----------:|-----------|
| `id` | UUID | sim | ID do ticket. |