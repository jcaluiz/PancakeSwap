# RealFraction MVP – Health Check Endpoint

> **Technical Assignment – Node.js**  
> Desafio técnico de 30 minutos • PancakeSwap / RealFraction

---

## 📋 Índice / Table of Contents

- [Português](#português)
- [English](#english)

---

## Português

### O que foi implementado

Endpoint de verificação de saúde (`health check`) para o serviço backend, conforme solicitado no desafio técnico.

#### Endpoint obrigatório

```
GET /api/health
```

**Resposta de sucesso (200):**
```json
{
  "status": "ok",
  "service": "realfraction-mvp",
  "uptime": 12345,
  "timestamp": "2026-03-11T12:30:10.123Z",
  "responseTime": "0.42ms",
  "database": "not configured"
}
```

**Resposta em caso de falha de dependência (503):**
```json
{
  "status": "degraded",
  "service": "realfraction-mvp",
  "uptime": 12345,
  "timestamp": "2026-03-11T12:30:10.123Z",
  "responseTime": "1.10ms",
  "database": "down"
}
```

---

### Bônus implementados

| # | Funcionalidade | Descrição |
|---|---------------|-----------|
| 🔹 1 | **Dependency Health Check** | Retorna `"status": "degraded"` e HTTP 503 se o banco de dados estiver indisponível |
| 🔹 2 | **Response Time** | Campo `responseTime` com tempo de resposta em milissegundos |
| 🔹 3 | **Middleware Logging** | Cada requisição ao health check é logada no console em formato JSON |
| 🔹 4 | **Unit Tests** | 4 testes com Jest + Supertest cobrindo o caminho feliz, campos bônus, falha de dependência e rota desconhecida |

---

### Estrutura do projeto

```
.
├── src/
│   ├── app.js                  # Configuração do Express (rotas, middlewares)
│   ├── server.js               # Ponto de entrada – inicia o servidor
│   ├── routes/
│   │   └── health.js           # Rota GET /api/health
│   ├── middleware/
│   │   └── logger.js           # Middleware de logging (Bônus #3)
│   └── services/
│       └── healthService.js    # Verificação de dependências (Bônus #1)
├── tests/
│   └── health.test.js          # Testes Jest + Supertest (Bônus #4)
├── package.json
└── README.md
```

---

### Como rodar

#### Pré-requisitos
- Node.js ≥ 18

#### Instalar dependências
```bash
npm install
```

#### Iniciar o servidor
```bash
npm start
# Servidor disponível em http://localhost:3000
```

#### Testar o endpoint
```bash
curl http://localhost:3000/api/health
```

#### Rodar os testes
```bash
npm test
```

---

### Decisões técnicas

- **Separação de responsabilidades**: lógica de negócio (`healthService`), rota (`health.js`) e middleware (`logger.js`) em arquivos distintos, facilitando extensão e testes isolados.
- **`process.hrtime.bigint()`**: usado para medir o tempo de resposta com precisão de nanossegundos, evitando drift de `Date.now()`.
- **HTTP 503 em estado degradado**: semanticamente correto — o servidor está no ar mas um serviço dependente falhou.
- **Referência ao módulo inteiro** no route (`healthService.checkDatabase()`): permite que o Jest intercepte (`spy`) a função sem quebrar o encapsulamento do módulo.
- **`DATABASE_URL` env var**: a verificação de banco só é executada se a variável estiver definida, tornando o projeto portável sem precisar de banco real durante o desenvolvimento.

---

## English

### What was implemented

A health check endpoint for the backend service, as required by the technical assignment.

#### Required endpoint

```
GET /api/health
```

**Success response (200):**
```json
{
  "status": "ok",
  "service": "realfraction-mvp",
  "uptime": 12345,
  "timestamp": "2026-03-11T12:30:10.123Z",
  "responseTime": "0.42ms",
  "database": "not configured"
}
```

**Degraded response (503):**
```json
{
  "status": "degraded",
  "service": "realfraction-mvp",
  "uptime": 12345,
  "timestamp": "2026-03-11T12:30:10.123Z",
  "responseTime": "1.10ms",
  "database": "down"
}
```

---

### Bonus features implemented

| # | Feature | Description |
|---|---------|-------------|
| 🔹 1 | **Dependency Health Check** | Returns `"status": "degraded"` and HTTP 503 when the database is unavailable |
| 🔹 2 | **Response Time** | `responseTime` field with elapsed time in milliseconds |
| 🔹 3 | **Middleware Logging** | Every health check request is logged to the console as JSON |
| 🔹 4 | **Unit Tests** | 4 tests with Jest + Supertest covering happy path, bonus fields, dependency failure, and unknown routes |

---

### Project structure

```
.
├── src/
│   ├── app.js                  # Express setup (routes, middleware)
│   ├── server.js               # Entry point – starts the HTTP server
│   ├── routes/
│   │   └── health.js           # GET /api/health handler
│   ├── middleware/
│   │   └── logger.js           # Request logging middleware (Bonus #3)
│   └── services/
│       └── healthService.js    # Dependency checks (Bonus #1)
├── tests/
│   └── health.test.js          # Jest + Supertest tests (Bonus #4)
├── package.json
└── README.md
```

---

### How to run

#### Prerequisites
- Node.js ≥ 18

#### Install dependencies
```bash
npm install
```

#### Start the server
```bash
npm start
# Server available at http://localhost:3000
```

#### Hit the endpoint
```bash
curl http://localhost:3000/api/health
```

#### Run the tests
```bash
npm test
```

---

### Technical decisions

- **Separation of concerns**: business logic (`healthService`), route handler (`health.js`), and logging middleware (`logger.js`) are kept in separate files for clarity and testability.
- **`process.hrtime.bigint()`**: used for response time measurement with nanosecond precision, avoiding `Date.now()` drift.
- **HTTP 503 on degraded state**: semantically correct — the server is up but a downstream dependency has failed.
- **Module-level reference** in the route (`healthService.checkDatabase()`): allows Jest to spy on the function without breaking module encapsulation.
- **`DATABASE_URL` env var gate**: the database check only runs when the variable is set, keeping the project portable without a real database during development.
