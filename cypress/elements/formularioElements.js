class formularioElements {
    campoNome = () => cy.get('#firstName')
    campoSobrenome = () => cy.get('#lastName')
    campoEmail = () => cy.get('#userEmail')
    checkboxGeneroMasculino = () => cy.get('#gender-radio-1')
    campoCelular = () => cy.get('#userNumber')
    campoDataNascimento = () => cy.get('#dateOfBirthInput')
    campoEnderecoAtual = () => cy.get('#currentAddress')
    btnEnviar = () => cy.get('#submit > font > font')
}

export default formularioElements;