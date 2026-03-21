# Performance Test API

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Fastify](https://img.shields.io/badge/Fastify%20%20%20-000000?style=for-the-badge&logo=fastify&logoColor=white)

[Leia em Português<img src="https://flagcdn.com/w20/br.png" width="20">](#versão-em-português) | [Read in English<img src="https://flagcdn.com/w20/us.png" width="20">](#english-version)

## English Version

A minimalist API developed with **Fastify** to serve as a target for performance engineering studies, load testing, and metrics monitoring.

### 📌 Endpoints
* **GET /fast**: Immediate response for connectivity validation.
* **GET /slow**: Simulates variable latency between 200ms and 600ms. Ideal for testing P95/P99 **Thresholds**.
* **GET /unstable**: Has a **20% chance of error (HTTP 500)**. Used to validate resilience and error handling.
* **POST /order**: Simulates resource creation with a fixed 100ms delay.

### 🚀 How to Run
1. Install dependencies: `npm install`
2. Start the server: `node server.js`
*The server will run at http://localhost:3000.*

---

## Versão em Português

Uma API minimalista desenvolvida em **Fastify** para servir de alvo em estudos de engenharia de performance, testes de carga e monitoramento de métricas.

### 📌 Endpoints
* **GET /fast**: Resposta imediata para validação de conectividade.
* **GET /slow**: Simula latência variável entre 200ms e 600ms. Ideal para testar **Thresholds** de P95/P99.
* **GET /unstable**: Possui **20% de chance de erro (HTTP 500)**. Utilizado para validar resiliência e tratamento de erros no k6.
* **POST /order**: Simula a criação de um recurso com um delay fixo de 100ms.

### 🚀 Como Rodar
1. Instale as dependências: `npm install`
2. Inicie o servidor: `node server.js`
*O servidor subirá em http://localhost:3000.*
