class student{

studentName :string
Course:string
 
constructor(studentName :string,Course:string ){

this.studentName=studentName
this.Course=Course
}

displaydetails(){
    console.log("The student name is " + this.studentName)
    console.log("The student Course is " + this.Course)

}
    
}
const obj1=new student("Preethi", "Playwright")
const obj2=new student("Vignesh", "Java")
obj1.displaydetails()
obj2.displaydetails()