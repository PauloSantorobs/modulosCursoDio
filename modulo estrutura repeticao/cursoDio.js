//TRABALHANDO COM OPERADORES CONDICIONAIS


// AND (&&)

let idade = 50;
let vistoVerificado = true;

let resultado = (idade >= 18) && (vistoVerificado === true);
// console.log( resultado )


let moedasColetadas = 100;
let item = "estrela";
let resultadoFase =  (moedasColetadas >= 100) && (item === "estrela");

// console.log(resultadoFase)


// operador de condicional Or ( || ).

// primeiro desafio, o personagem só pode sair para trabalhar se não estiver chovendo ou se ele tiver guarda chuva.

let clima = "nublado";
let objeto = "guarda chuva";

let resultadoClima = ( (clima !== "chuva") && (clima === "sol")) || ( objeto === "guarda chuva furado" )


// console.log(resultadoClima);


// Trabalhando com operador de negação NOT (!) = nega uma afirmação

let tempo = "chuva"
let resultadoNegacao = tempo !== "chuva"

// console.log (resultadoNegacao)

