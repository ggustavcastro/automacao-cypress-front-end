# Automação Front-End com Cypress

Projeto de automação de testes Front-End utilizando Cypress, JavaScript, Cucumber e Gherkin.

## Tecnologias

- Node.js
- JavaScript
- Cypress
- Cucumber
- Gherkin
- Git

## Pré-requisitos

É necessário ter instalado:

- Node.js
- npm
- Git

Verifique as instalações:

```bash
node --version
npm --version
git --version

Instale as dependências:

npm install

Instale o Cypress:

npx cypress install

Verifique se o Cypress está funcionando:

npx cypress verify

Bibliotecas utilizadas:

npm install -D cypress
npm install -D @badeball/cypress-cucumber-preprocessor
npm install -D @bahmutov/cypress-esbuild-preprocessor
npm install -D esbuild

Caso o projeto já tenha sido clonado, não é necessário instalar cada biblioteca individualmente. Basta executar:

npm install
Configuração

A URL utilizada nos testes está no arquivo:

cypress/config/dev.json

Conteúdo:

{
  "env": {
    "baseUrl": "https://demoqa.com/automation-practice-form"
  }
}

Abrir o Cypress:

npx cypress open

Executar os testes pelo terminal:

npx cypress run
