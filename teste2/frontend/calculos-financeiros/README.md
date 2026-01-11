This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

# 📊 Frontend de Cálculos Financeiros

Este repositório contém a aplicação **frontend** de uma ferramenta de cálculos financeiros. Desenvolvida com **Next.js** e **TypeScript**, a aplicação oferece uma interface amigável para realizar cálculos financeiros comuns, consumindo uma **API REST** no backend.

O projeto foi arquitetado com foco em **manutenibilidade** e **escalabilidade**, contando com uma separação clara de responsabilidades, uma camada de serviços dedicada à comunicação com a API e uma estrutura de componentes bem organizada.

---

## ✨ Funcionalidades

- **Cálculo de Juros Simples**  
  Calcula o valor final e o total de juros com base no capital, taxa de juros e tempo.

- **Cálculo de Juros Compostos**  
  Calcula o valor futuro e os juros acumulados considerando a capitalização ao longo dos períodos.

- **Cálculo de Valor Presente**  
  Determina o valor atual de uma quantia futura com base em uma taxa de retorno definida.

- **Interface Responsiva**  
  Interface moderna e limpa, projetada para uma experiência consistente em diferentes dispositivos.

- **Tipagem Forte**  
  Projeto totalmente tipado com TypeScript, garantindo maior qualidade de código e reduzindo erros em tempo de execução.

---

## 🛠️ Tecnologias Utilizadas

- **Framework**: [Next.js](https://nextjs.org/) (v16) com App Router
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **UI**: [React](https://react.dev/) (v19)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/) & CSS-in-JS
- **Linting**: [ESLint](https://eslint.org/)

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar o projeto localmente.

### Pré-requisitos

- [Node.js](https://nodejs.org/) versão **20 ou superior**
- Uma instância da **API backend** em execução (assumida em `http://localhost:3001`)

---

### Instalação

1.  **Clone o repositório:**

    ```sh
    git clone https://github.com/rodrigosobralm/front-calculos-financeiros.git
    ```

2.  **Acesse o diretório do projeto:**

    ```sh
    cd front-calculos-financeiros
    ```

3.  **Instale as dependências:**
    ```sh
    npm install
    ```

### Configuração

A aplicação está configurada para se comunicar com a API backend no endereço: http://localhost:3001/
Esse valor está definido diretamente (hardcoded) no arquivo: src/service/financeiro.service.ts

### Executando a Aplicação

Para iniciar o servidor de desenvolvimento, execute:

```sh
npm run dev
```

Em seguida, abra o navegador e acesse:
http://localhost:3000

## 📜 Scripts Disponíveis

- `npm run dev`: Inicia a aplicação Next.js em modo de desenvolvimento.
- `npm run build`: Gera a versão de produção da aplicação.
- `npm run start`: Inicia a aplicação em modo de produção (necessário executar o build antes).
- `npm run lint`: Executa o ESLint para análise e padronização do código.

## 📂 Estrutura do Projeto

O projeto segue uma estrutura orientada a funcionalidades dentro do diretório src, facilitando a organização, manutenção e escalabilidade.

```
src/
├── app/                # Páginas e layout usando o App Router do Next.js
├── components/         # Componentes React reutilizáveis
│   └── resultado/      # Componente responsável por exibir os resultados dos cálculos
├── service/            # Camada de comunicação com a API
│   └── financeiro.service.ts
├── styles/            # Estilos globais e configurações de tema
├── types/              # Definições de tipos TypeScript
└── utils/              # Funções utilitárias (ex: formatação de valores)
```
