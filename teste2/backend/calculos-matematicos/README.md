<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# 📊 API de Cálculos Financeiros

[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/RodrigoSobralM/back-calculos-financeiros)

Esta é uma **API backend** desenvolvida com o framework **NestJS** para realizar cálculos financeiros comuns. A aplicação disponibiliza endpoints para cálculo de **juros simples**, **juros compostos** e **valor presente**.

---

## ✨ Funcionalidades

- Cálculo de **Juros Simples** e do respectivo valor final (montante).
- Cálculo de **Juros Compostos** e do respectivo valor final (montante).
- Cálculo de **Valor Presente** com base em um valor futuro, taxa de juros e período.

---

## 🛠️ Tecnologias Utilizadas

- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Class-Validator](https://github.com/typestack/class-validator)
- [Class-Transformer](https://github.com/typestack/class-transformer)

---

## 🚀 Como Executar o Projeto

Siga as instruções abaixo para obter uma cópia do projeto e executá-lo localmente para desenvolvimento e testes.

---

### Pré-requisitos

- Node.js (**v18 ou superior** recomendado)
- npm ou outro gerenciador de pacotes

---

### Instalação

1.  Clone o repositório:

    ```bash
    git clone https://github.com/rodrigosobralm/back-calculos-financeiros.git
    ```

2.  Acesse o diretório do projeto:

    ```bash
    cd back-calculos-financeiros
    ```

3.  Instale as dependências:
    ```bash
    npm install
    ```

## ▶️ Executando a Aplicação

A aplicação pode ser executada em diferentes modos.
Por padrão, ela estará disponível em: `http://localhost:3001`.

```bash
# Modo desenvolvimento (watch)
$ npm run start:dev

# Modo produção
$ npm run build
$ npm run start:prod
```

## 📡 Endpoints da API

A URL base para todos os endpoints é: `/financeiro`.

### ➕ Calcular Juros Simples

Calcula os juros simples e o valor final (`montante`).

- **Endpoint:** `POST /financeiro/juros-simples`
- **Corpo da Requisição:**

  ```json
  {
    "capitalIncial": 1000,
    "taxaJuros": 5,
    "tempo": 2
  }
  ```

  - `capitalIncial` (number): Valor inicial do capital.
  - `taxaJuros` (number): Taxa de juros (em %).
  - `tempo` (number): Período de tempo.

- **Resposta de Sucesso (201):**

  ```json
  {
    "montante": 1100,
    "juros": 100
  }
  ```

### ➕ Calcular Juros Compostos

Calcula os juros compostos e o valor final (`montante`).

- **Endpoint:** `POST /financeiro/juros-composto`
- **Corpo da Requisição:**

  ```json
  {
    "capitalIncial": 1000,
    "taxaJuros": 5,
    "tempo": 2
  }
  ```

  - `capitalIncial` (number): Valor inicial do capital.
  - `taxaJuros` (number): Taxa de juros (em %).
  - `tempo` (number): Número de períodos de capitalização.

- **Resposta de Sucesso (201):**

  ```json
  {
    "montante": 1102.5,
    "juros": 102.5
  }
  ```

### ➕ Calcular Valor Presente

Calcula o valor presente de uma quantia futura.

- **Endpoint:** `POST /financeiro/valor-presente`
- **Corpo da Requisição:**

  ```json
  {
    "valorFuturo": 1102.5,
    "taxaJuros": 5,
    "tempo": 2
  }
  ```

  - `valorFuturo` (number): Valor futuro.
  - `taxaJuros` (number): Taxa de desconto (em %).
  - `tempo` (number): Número de períodos.

- **Resposta de Sucesso (201):**

  ```json
  {
    "valorPresente": 1000
  }
  ```
