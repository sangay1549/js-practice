// A course with an instructor
// Create a course object with title, duration, and a nested instructor object (with name and email). Then print the instructor's 
// email in a template-literal sentence.


const course={
  title: "Pelsung",
  duration:"3 months",
  instructor:{
    name:"Sangay choden",
    email:"Schoden877@gmail.com"
  }
}
  console.log(`Instructer email is ${course.instructor.email}`);
