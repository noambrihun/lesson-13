class Student {
constructor(name,lastName,yearOfBirth,grades){
this.name = name;
this.lastName = lastName;
this.yearOfBirth = yearOfBirth; 
this.grades = grades;

}
getAge(){
 return 2025 - this.yearOfBirth;
}
get average(){
    return this.grades.reduce((sum, grade) => sum + grade, 0) / this.grades.length;

}

}
let student1 = new Student("noam","brihun",2002,[20,30,40]);
console.log(student1);
console.log("Age:", student1.getAge());
console.log(student1.average);

localStorage.setItem("username", "noam");

const name = localStorage.getItem("username");
console.log(name); 
