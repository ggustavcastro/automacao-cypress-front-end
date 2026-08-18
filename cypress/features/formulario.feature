# language: pt

Funcionalidade: Cadastrar novo usuário

  Esquema do Cenário: preencher formulário de cadastro com sucesso
    Dado que estou na página inicial do site
    Quando preencho o formulário de cadastro com "<nome>", "<sobrenome>", "<email>", "<celular>" e "<endereço atual>"
    E seleciono o genero
    E clico no enviar
    Então devo ser redirecionado para a página inicial

    Exemplos:
      | nome     | sobrenome | email             | celular      | endereço atual |
      | Gustavo  | teste     | gustavo@teste.com | 1234567890   | rua teste, 123 |