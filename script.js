// get user to input a number using prompt("enter a number"). check if the number is multiple of 5

let name=prompt("Enter the name: ")
console.log(name," hello!")

let num=prompt("Enter a number");
if (num%5==0){
    console.log(num , " is a multiple of 5");
}
else{
    console.log(num , " is not multiple of 5")
}

// write a code which can give grades to students according to their scores

let grade=prompt("Enter the number: ")

if (grade>=80 && grade<=100){
    console.log(grade, " Grade- A");
}
else if(grade>= 70 && grade<=89){
    console.log(grade, "Grade- B");
}
else if(grade>= 60 && grade<=69){
    console.log(grade, "Grade- C");
}
else if(grade>= 50 && grade<=59){
    console.log(grade, "Grade- D");
}
else if(grade>= 0 && grade<=49){
    console.log(grade, "F");
}