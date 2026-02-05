const students = [
    {id: 1, name: 'abul', mark: 50},
    {id: 2, name: 'Nabul', mark: 85},
    {id: 3, name: 'Kabul', mark: 95},
    {id: 4, name: 'Dabul', mark: 15}
]

const names = students.map(student => student.name);

// console.log(names);



const goodStudents = students.filter(student => student.mark > 80);

// console.log(goodStudents);


const goodStudent = students.find(student => student.mark > 80);

console.log(goodStudent);
