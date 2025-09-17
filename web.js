// CHAPTER # 06 STARTED
// QUESTION # 01

let x = 10 ;
document.write("Result : <br>")
document.write(`The value of x is ${x}: <br><br>`);

// pre increment
document.write(`The value of ++x is : ${++x}<br>`)
document.write(`Now the value of x is : ${x}<br><br>`);

// post increment
document.write(`The value of x++ is  : ${x++}<br>`)
document.write(`Now the value of x is : ${x++}<br><br>`);

// pre decrement
document.write(`The value of --x is : ${--x}<br>`)
document.write(`Now the value of x is : ${--x}<br><br>`);

// post decrement
document.write(`The value of x-- is : ${x--}<br>`)
document.write(`Now the value of x is : ${x--}<br><br>`);


// QUESTION # 02

let a = 2, b = 1;
 document.write("a is = " + --a + "<br>");
 document.write("b is = " + --b  + "<br>");

let more = (a) - (b)
console.log(more);

 let other = more + ++b;
 console.log(other);

 let another = other + b--;
 document.write(`Result is = ${another}<br><br>`);
 

// CHAPTER # 07 STARTED
// QUESTION # 05

let namee = (prompt("enter your name?"))
alert(" Hello "  +  namee + " ! " );

// CHAPTER # 08 STARTED
// QUESTION # 06

let table = Number(prompt("enter a number for multiplication" , 5 ));
for (let i = 1; i <= 10; i++) {
   
    document.write(`${table} x ${i} = ${table * i}<br><br>`)
};

// CHAPTER # 09 STARTED
// QUESTION # 07

let sub1 = prompt(" Enter first subject name:");
let sub2 = prompt(" Enter second subject name:");
let sub3 = prompt(" Enter third subject name:");

let totalMarks = 100;

let marks1 = +prompt(`Enter obtained marks in ${sub1}`);
let marks2 = +prompt(`Enter obtained marks in ${sub2}`);
let marks3 = +prompt(`Enter obtained marks in ${sub3}`);

let totalObtained = marks1 + marks2 + marks3 ;
let totalNumber = totalMarks * 3;
let percentage = (totalObtained / totalNumber) * 100 ;
 
document.write("<h1> SUBJECT Total Marks Obtained Marks Percentage " + "</h1>")

document.write(`
    <table border="1" cellpadding="10">
        <tr>
            <th>Subject</th>
            <th>Total Marks</th>
            <th>Obtained Marks</th>
        </tr>
        <tr>
            <td>${sub1}</td>
            <td>${totalMarks}</td>
            <td>${marks1}</td>
        </tr>
        <tr>
            <td>${sub2}</td>
            <td>${totalMarks}</td>
            <td>${marks2}</td>
        </tr>
        <tr>
            <td>${sub3}</td>
            <td>${totalMarks}</td>
            <td>${marks3}</td>
        </tr>
        <tr>
            <th>Total</th>
            <th>300</th>
            <th>${totalObtained}</th>
        </tr>
        <tr>
            <th colspan="2">Percentage</th>
            <th>${percentage.toFixed(2)}%</th>
        </tr>
    </table>
`);




