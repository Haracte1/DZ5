const student = {  name: "Ivan",  age: 21,  skills: ["js", "css"] };
const{name, age, ...restkeys } = student;
const{skills} = restkeys;
console.log(skills);

function printStudent({name,age}){
    console.log( " student " + name + ", age " + age);
}

printStudent({name: "Ivan", age: 21});

const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]

const array =  [...arraySecond, ...arrayFourth, ...arrayFirst, ...arrayFiveth];
console.log(array);