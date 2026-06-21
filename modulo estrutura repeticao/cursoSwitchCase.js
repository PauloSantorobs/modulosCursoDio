// estrutra parecida com o if. exemplo para testar ate que encontre uma afirmativa verdadeira
// Break serve para quando a resposta retorna verdadeira ele parar de executar o código
// Sem a palavra Break quando o código achar a afirmativa verdadeira, tudo abaixo dela será executada também.
// Default: serve para quando não encontra uma arfimativa verdadeira ele retorna uma mensagem!

let fruta = "Melão"

switch(fruta){

    case "maçã":
        console.log("faremos um suco de maçã")
        break

        case "melancia":
            console.log("Faremos um suco de melancia")
            break

            case "banana":
                console.log("Opa que delicia, vamos fazer uma vitamina de banana")
                break

                case "goiaba":
                    console.log("Vamos fazer um doce de goiaba")
                    break

                    default:
                        console.log("Que pena, não achei o suco que queria, mas vamos fazer um suco genérico!")

}