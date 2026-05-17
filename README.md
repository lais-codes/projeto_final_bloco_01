# Sistema de Gerenciamento de Produtos em TypeScript

Projeto desenvolvido em TypeScript com execução via terminal, simulando um sistema simples de gerenciamento de produtos.

## Tecnologias Utilizadas

- TypeScript
- Node.js
- readline-sync

## Funcionalidades

- Cadastro de produtos
- Listagem de produtos
- Busca de produtos
- Atualização de dados
- Remoção de produtos
- Organização utilizando Programação Orientada a Objetos
- Separação em camadas (Model, Repository e Controller)

## Estrutura do Projeto

```bash
src/
 ├── controller/
 │    └── ProdutoController.ts
 ├── model/
 │    ├── Produto.ts
 │    └── Cafe.ts
 └── repository/
      └── ProdutoRepository.ts
```

## Como Executar o Projeto

### Pré-requisitos

- Node.js instalado
- TypeScript instalado globalmente

### Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

### Acesse a pasta do projeto

```bash
cd projeto_final_bloco_01
```

### Instale as dependências

```bash
npm install
```

### Execute o projeto

```bash
npx ts-node Menu.ts
```

## Conceitos Trabalhados

- Programação Orientada a Objetos
- Herança
- Encapsulamento
- Classes abstratas
- Organização em camadas
- CRUD em memória
- Manipulação de dados no terminal

## Objetivo do Projeto

Este projeto foi desenvolvido com fins educacionais para praticar os conceitos fundamentais de TypeScript e orientação a objetos.
