// Laço de repetição utilizando as estrutura "for" e "while"
// estrutura do for ( i=0; i > x; i++)
// i= 0 => serve para determinar onde o contador inicia
// i > 10 => indica que sera testado até que o contador seja menor que 10
// i++ => é a incrementação do contador que pode ser de um em um ou da forma que você estipular;


// VAMOS PARA O EXEMPLO

let pontosDeVida = 0;

for (let i = 0; i <= 1000; i+=15){
    if(i %2 !==0){
    pontosDeVida +=1
console.log(i);
}
}