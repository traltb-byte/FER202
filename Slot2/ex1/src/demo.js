const x = 5;
console.log(`The value of x is: ${x}`);
//kiểm tra x là số dương hay số âm
if(x >= 0){
    console.log(`${x} là số dương`);
}else{
    console.log(`${x} là số âm`);
}
//dùng toán tử 3 ngôi
const result = (x >= 0) ? `${x} là số dương` : `${x} là số âm`;
console.log(result);

const greet = (name, age = 18) => {
    return `Xin chào ${name}, bạn ${age} tuổi`;
}
//gọi hàm greet
console.log(greet("An", 20));
console.log(greet("Bình"));

//Viết hàm tính bình phương của 1 số x
const square = x => x*x;
console.log(`Bình phương của ${x} là ${square(x)}`);
//Viết hàm in 1 đối tượng student gồm các thuộc tính: id, name, age, grade
const printStudent = (student) => {
    console.log(`ID: ${student.id}, Tên: ${student.name}, Tuổi: ${student.age}, Lớp: ${student.grade}`);
}
const student1 = {id: 1, name: "Lan", age: 19, grade: "10A1"};
printStudent(student1);
//Khai báo 1 list of students và gọi hàm printStudent cho từng student trong list
const students = [
    {id: 2, name: "Nam", age: 20, grade: "10A2"},
    {id: 3, name: "Hoa", age: 18, grade: "10A3"},
    {id: 4, name: "Minh", age: 21, grade: "10A4"},
    {id: 5, name: "Huy", age: 19, grade: "10A5"},
    {id: 6, name: "Vy", age: 18, grade: "10A6"},
    {id: 7, name: "Quân", age: 20, grade: "10A7"},
    {id: 8, name: "Hà", age: 19, grade: "10A8"},
    {id: 9, name: "Phúc", age: 21, grade: "10A9"},
    {id: 10, name: "Thảo", age: 18, grade: "10A10"}
];
students.forEach(student => printStudent(student));
//Cách khác sử dụng map
students.map(student => printStudent(student));
//Không dùng hàm printStudent
students.forEach(student => {
    console.log(`ID: ${student.id}, Tên: ${student.name}, Tuổi: ${student.age}, Lớp: ${student.grade}`);
});
//hàm map không dùng hàm printStudent
students.map(student => {
    console.log(`ID: ${student.id}, Tên: ${student.name}, Tuổi: ${student.age}, Lớp: ${student.grade}`);
});
//Sử dụng destructuring để lấy các thuộc tính của student
students.forEach(({id, name, age, grade}) => {
    console.log(`ID: ${id}, Tên: ${name}, Tuổi: ${age}, Lớp: ${grade}`);
});
students.map(({id, name, age, grade}) => {
    console.log(`ID: ${id}, Tên: ${name}, Tuổi: ${age}, Lớp: ${grade}`);
});
//Dùng rest operator để lấy phần còn lại của mảng students
const [studentA, studentB, ...restStudents] = students;
console.log("Student A:", studentA);
console.log("Student B:", studentB);
console.log("Rest of Students:", restStudents);


restStudents.map(s=> console.log(`ID: ${s.id}, Tên: ${s.name}, Tuổi: ${s.age}, Lớp: ${s.grade}`));  

//Thêm 1 students mới vào rest
const newStudent = {id: 11, name: "Dũng", age: 22, grade: "10A11"};
const updatedStudents = [...restStudents, newStudent];
console.log("Updated Students:");
updatedStudents.map(s=> console.log(`ID: ${s.id}, Tên: ${s.name}, Tuổi: ${s.age}, Lớp: ${s.grade}`));