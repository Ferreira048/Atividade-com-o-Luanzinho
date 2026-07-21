let numeros = [4, 8, 15, 16, 23, 42];

for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
}

let soma = 0;

for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}

console.log(soma);

function media(vetor) {
    if (vetor.length === 0) {
        return 0;
    }

    let soma = 0;

    for (let i = 0; i < vetor.length; i++) {
        soma += vetor[i];
    }

    return soma / vetor.length;
}

console.log(media([10, 5])); // 7.5
console.log(media([]));      // 0

function contem(vetor, valor) {
    for (let i = 0; i < vetor.length; i++) {
        if (vetor[i] === valor) {
            return true;
        }
    }

    return false;
}

console.log(contem([1, 2, 3], 2)); // true
console.log(contem([1, 2, 3], 5)); // false

function contem(vetor, valor) {
    for (let i = 0; i < vetor.length; i++) {
        if (vetor[i] === valor) {
            return i;
        }
    }

    return -1;
}

let nomes = ["Ana", "Bruno", "Carla"];
let texto = "";

for (let i = 0; i < nomes.length; i++) {
    texto += (i + 1) + " - " + nomes[i];

    if (i < nomes.length - 1) {
        texto += "\n";
    }
}

console.log(texto);