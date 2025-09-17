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

// //Listas
// const lista = [1, 'Lucas', true, null];
// console.log(lista);

// lista.push('Sebastian'); //adiciona no final da lista
// lista.unshift('Maria'); //adiciona ao primeiro item da lista
// lista.pop(); //remove o ultimo item da lista
// console.log(lista);

// //verifica se é array
// const listaIsArrays = Array.isArray(lista);
// console.log(listaIsArrays);


// Aula 04 - MAP / FILTER / REDUCE

// const numbers = [1, 2, 3, 4, 5];
// const numbersMultipliedByTwo = numbers.map(function (number) {
//   return number * 2;
// })

// console.log(numbersMultipliedByTwo);

// const ages = [18, 22, 15, 30, 25];

// // const evenAges = ages.filter(function (ages) {
// //   return ages % 2 == 0;
// // })

// // console.log(evenAges);

// const sumAges = ages.reduce(function (ages, accumulator) {
//   return accumulator + ages
// }, 0)

// console.log(sumAges);


// Aula 05 - Objetos

// const person = {
//   firstName: 'Lucas',
//   lastName: 'De Jesus',
//   age: '22',
//   hobbies: ['Jogar', 'Ler', 'Lutar'],
//   dog: {
//     name: 'Rex',
//     age_dog: 4
//   }
// };

// // const firstName = person.firstName;
// // const lastName = person.lastName;
// // const age = person.age;
// // const hobbies = person.hobbies;
// const read = person.hobbies[2];

// const { firstName, lastName, age, hobbies, dog: { name, age_dog } } = person;

// // console.log(firstName);
// // console.log(lastName);
// // console.log(age);
// // console.log(hobbies);

// // console.log(hobbies[2]);

// // person.dog = 'Thor';
// console.log(person);

// const todos = [
//   {
//     id: 1,
//     description: 'Estudar JavaScript',

//   },
//   {
//     id: 2,
//     description: 'Estudar React',
//     isCompleted: true,
//   },
//   {
//     id: 3,
//     description: 'Estudar Node.js',
//     isCompleted: false,
//   },
// ];

// const descriptions = todos[2].description;

// console.log(descriptions);