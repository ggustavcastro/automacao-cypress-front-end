import FormularioElements from '../elements/formularioElements'

const formularioElements = new FormularioElements()

class FormularioPage {

    acessarPaginaInicial() {
        cy.visit(Cypress.env('baseUrl'))
    }

    preencherFormularioCadastro(nome, sobrenome, email, celular, enderecoAtual) {

        formularioElements.campoNome().type(nome)
        formularioElements.campoSobrenome().type(sobrenome)
        formularioElements.campoEmail().type(email)
        formularioElements.campoCelular().type(celular)
        formularioElements.campoEnderecoAtual().type(enderecoAtual)
    }

    selecionarGenero() {
        formularioElements.checkboxGeneroMasculino().check({ force: true })
    }

    clicarEnviar() {
        formularioElements.btnEnviar().click({ force: true })
    }
}

export default FormularioPage