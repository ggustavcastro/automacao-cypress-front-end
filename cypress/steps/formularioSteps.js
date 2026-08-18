import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

import FormularioPage from '../pages/formularioPage'

const formularioPage = new FormularioPage()

const And = Given

Given('que estou na página inicial do site', () => {
    formularioPage.acessarPaginaInicial()
})

When('preencho o formulário de cadastro com {string}, {string}, {string}, {string} e {string}',
    (nome, sobrenome, email, celular, enderecoAtual) => {

        formularioPage.preencherFormularioCadastro(nome, sobrenome, email, celular, enderecoAtual)
    })

And('seleciono o genero', () => {
    formularioPage.selecionarGenero()
})


And('clico no enviar', () => {
    cy.contains('Submit').click()
})

Then('devo ser redirecionado para a página inicial', () => {
    cy.url().should('include', '/automation-practice-form')
})