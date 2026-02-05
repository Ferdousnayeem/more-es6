// const student = {
//     name: "Rafid",
//     1: 50,
//     'home-address': "Chattogram",
//     marks: 90
// }

// const studentName = student.name;
// const studentName1 = student["1"];
// const studentMarks = student["marks"];

// console.log(studentName, studentName1);
// console.log(studentMarks);


const student = {
    family: {
        title: 'khan',
        mothers: {
        name: 'noor jahan',
        // age: 45
        }
    },
    'home-address': 'chattogram',
    marks: 50
}

// console.log(student.family.title);
console.log(student.family.mothers?.age);