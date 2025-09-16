// // const - não se pode alterar o valor
// // let - pode alterar o valor


// const firstName = 'Lucas';
// const lastName = 'De jesus';
// console.log('Meu nome é ' + firstName + ' ' + lastName);
// console.log(`Meu nome é ${firstName.toUpperCase()} ${lastName}`);

// // String 'Hello World';
// // LISTAS - ARRAYS
// const names = 'Lucas, Maria, João';
// console.log(names.split(", "));

// // Numeros
// const number = 5;
// console.log(number);
// console.log(typeof number);

// // Boolean
// false
// true
// console.log(2 == 2);

// //Null & Undefined
// const x = null
// const y = undefined

//Listas
const lista = [1, 'Lucas', true, null];
console.log(lista);

lista.push('Sebastian'); //adiciona no final da lista
lista.unshift('Maria'); //adiciona ao primeiro item da lista
lista.pop(); //remove o ultimo item da lista
console.log(lista);

//verifica se é array
const listaIsArrays = Array.isArray(lista);
console.log(listaIsArrays); 