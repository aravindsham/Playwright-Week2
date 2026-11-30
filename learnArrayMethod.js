

let eDetail=["aravind",2083,31,"amani@gmail.com","Software Engineer","trichy"] //Index=5,length=6

 // push()
console.log(eDetail.push("+91-9750775088",90000)); // Adding elements at the end of the array
console.log(eDetail); // print with newly add elements ['aravind',2083,31,'amani@gmail.com','Software Engineer','trichy','+91-9750775088',90000]

 //pop() - Delete one element at the end of array
console.log(eDetail.pop()); 
console.log(eDetail); // Salary will removed ['aravind',2083,31,'amani@gmail.com','Software Engineer','trichy','+91-9750775088']
 
//Shift() - Remove the first element of the array
console.log(eDetail.shift()); 
console.log(eDetail); // eName removed [2083,31,'amani@gmail.com','Software Engineer','trichy','+91-9750775088']

//unshift() - Add one or more element to start of array
console.log(eDetail.unshift("Arun","Automation"));
console.log(eDetail); // ["'Arun','Automation',,2083,31,'amani@gmail.com','Software Engineer','trichy','+91-9750775088']

console.log(eDetail.indexOf("amani@gmail.com")); // Index of amani@gmail.com will be 4

//reverse()
console.log(eDetail.reverse()); // print the output in reverse order ['+91-9750775088','trichy'.........]

//Sort()
console.log(eDetail.sort()); // Sort from numeric to alphabets['+91-9750775088',2083,31,'Arun','Automation','Software Engineer','amani@gmail.com','trichy']

//includes() // check whether the element present in the array
console.log(eDetail.includes("Software Engineer")); //return true

//join
console.log(eDetail.join()); //array to string +91-9750775088,2083,31,Arun,Automation,Software Engineer,amani@gmail.com,trichy

