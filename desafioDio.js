let homemAranha = 8000;
let nivelHeroi = ""

switch (true) {
    case homemAranha >= 1000:
        nivelHeroi = "Ferro";
        break;
        case (homemAranha >1001 && homemAranha <=2000):
        nivelHeroi = "Bronze";
        case (homemaranha >2001 && homemAranha <=5000):
        nivelHeroi = "Prata";
        break;
        case (homemAranha >5001 && homemAranha <=7000):
        nivelHeroi = "Ouro";
        break;
        case(homemAranha >7001 && homemAranha <=8000):
        nivelHeroi = "Platina";
        break;
        case(homemAranha >8001 && homemAranha <=9000):
        nivelHeroi = "ascendente";
        break;
        case(homemAranha >9001 && homemAranha <=10000):
        nivelHeroi = "imortal";
        break;
        case(homemAranha >10001):
        nivelHeroi = "divino";
        break;
}

console.log("O nivel do meu heroi é " + nivelHeroi);