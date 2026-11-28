/* 1. Personalized Greeting */

// var firstName = window.prompt("Enter Your First Name");
// console.log("Name:", firstName);

// var age = +window.prompt("Enter Your Age");
// console.log("Age:", age);

// console.log(
//   "Hello " +
//     firstName +
//     "! You are " +
//     age +
//     " years old and you were born around " +
//     (2026 - age),
// );

/* 2. Currency Converter */

// var number = +window.prompt("Enter Amount");
// console.log(
//   number + " EGP =",
//   "$"+(number / 47.22).toFixed(2) + " USD ,",
//   "€"+(number / 54.35).toFixed(2) + " EUR ,",
//   "£"+(number / 61.95).toFixed(2) + " GBP "
// );

/* 3. Even or Odd Checker  */

// var number=+window.prompt('Enter Number');
// if(number % 2===0 ){
//     console.log(number + " is an even number");
// }
// else{
//     console.log(number + " is an odd number");
// }

/* 4. Time of Day Greeting Easy */

// var hour=+window.prompt('Enter The Time');
// if(hour<=24){
//     if(hour<=11){
//     console.log("Hour is "+hour + " ,Good morning!");

// }
// else if(hour>17){
//     console.log("Hour is "+hour + " ,Good evening!");

// }
// else{console.log("Hour is "+hour + " ,Good afternoon!")}

// }
// else{console.log("Invalid Hour.")}

/* 5. Average Score Calculator */

// var score1 = +window.prompt("Enter First Score");
// var score2 = +window.prompt("Enter second Score");
// var score3 = +window.prompt("Enter third Score");
// var sum = score1 + score2 + score3;
// var avg = sum / 3;

// if (avg >= 50) {
//   console.log("Average:", avg.toFixed(2), ", Status: Pass");
// } else {
//   console.log("Average:", avg.toFixed(2) , ", Status: Fail");
//

/* 6. Simple Calculator  */

// var num1 = +window.prompt("Enter Number One");
// var num2 = +window.prompt("Enter Number Two");
// var operator = window.prompt("Enter operator");

// var sum = num1 + num2;
// var neg = num1 - num2;
// var div = num1 / num2;
// var total = num1 * num2;

// switch (operator) {
//   case "+":
//     console.log(num1 + "+" + num2 + "=" + sum);
//     break;
//   case "-":
//     console.log(num1 + "-" + num2 + "=" + neg);
//     break;
//   case "/":
//     console.log(num1 + "/" + num2 + "=" + div);
//     break;
//   case "*":
//     console.log(num1 + "*" + num2 + "=" + total);
//     break;
//   default:
//     console.log("The operation is incorrect.");
// }

/*7. Multiplication Table */

// var number=+window.prompt("Enter Any Number");
// for(var i =0 ; i<=10 ; i++){
//     console.log(number +"*" +i +"=" +number *`${i}`)
// }

/*8. Even Numbers Printer  */

// for(var i = 1 ; i <=10 ; i++){
//     if(i % 2===0){
//         console.log(i)
//     }
// }

/* 9. Factorial Calculator */

// var result=+window.prompt('Enter Number')
//   var factorial= 1
// for(var i = 1; i <= result ; i++){
// factorial=factorial*i
// }
//  console.log(factorial)

/*10. Smallest Integer Finder */

// var i =1
// while(i * i <= 50){
//     i++
// }
// console.log(i);

/*11. Value Swapper */

// var num1=+window.prompt("Enter First Number")
// var num2=+window.prompt("Enter Second Number")
// num1=num1 + num2
// num2=num1 - num2
// num1=num1 - num2
// console.log("First Number:", num1);
// console.log("Second Number:", num2);

/*12. Movie Access Checker */
// var age=+window.prompt('Enter Your Age')
// var  hasTicket=window.prompt('Do You Have Ticket?')
// if(age>=18 || hasTicket ==="yes"){
//     console.log("Access granted: true")
// }
// else{
//     console.log("Access granted: false")
// }

/*13. Largest Number Finder  */
// var a=+window.prompt("Enter First Number")
// var b=+window.prompt("Enter secound Number")
// var c=+window.prompt("Enter third Number")
// if(a>b){
//     if(a>c){
//         console.log('Largest number is:' + a)
//     }
//     else{
//         console.log('Largest number is:' + c)}
// }
// else if(b>c){
//      console.log('Largest number is:' + b)}
// else{
//     console.log('Largest number is:' + c)}

/*14. Salary Calculator */
// var hours = +window.prompt("Enter Hours Worked");
// var rate = +window.prompt("Enter Rate");
// var regular;
// var overtime;

// if (hours <= 40) {
//   var regular = hours * rate;
//   overtime = 0;
//   var total = regular + overtime;
//   console.log(
//     "Regular: " + "$" + regular,
//     "  Overtime: " + "$" + overtime,
//     "  Total: " + "$" + total,
//   );
// } else if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
//   var total = regular + overtime;
//   console.log(
//     "Regular: " + "$" + regular,
//     "  Overtime: " + "$" + overtime,
//     "  Total: " + "$" + total,
//   );
// } else {
//   console.log("Invalid");
// }

/*15. BMI Calculator*/
// var weight=+window.prompt('Enter Your Weight');
// var height=+window.prompt('Enter Your Height');
// var BMI=weight / (height*height)
// if(BMI<18.5){
//     console.log("BMI:", BMI.toFixed(2) , "-Underweight")

// }
// else if(BMI<=24.9){
//         console.log("BMI:", BMI.toFixed(2) , "-Normal weight")
// }
// else if(BMI<30)
//       console.log("BMI:", BMI.toFixed(2) , "-Overweight")

// else{
//   console.log("BMI:", BMI.toFixed(2) , "-Obese")
// }

/*16. Shopping Cart Total  */

// var amount=+window.prompt("Enter  Purchase Amount");
// var tax= amount * .10
// var discount=amount* .05
// var finalPrice=amount+tax-discount

// if(amount>=100){
//     var tax= amount * .10
// var discount=amount* .05
// var finalPrice=amount+tax-discount
//     console.log("Subtotal:", "$" ,amount ,  "Tax:", "$" ,tax ,"Discount:","$" ,discount , "Final:","$" ,finalPrice)
// }
// else{
//      var tax= amount * .10
// var discount=amount* 0
// var finalPrice=amount+tax-discount
//     console.log("Subtotal:", "$" ,amount ,  "Tax:", "$" ,tax ,"Discount:","$" ,discount , "Final:","$" ,finalPrice)
// }

/*17. ATM Simulator */
// var currentBalance=+window.prompt('Enter currentBalance')

// var currentBalance=+500
// var operation=+window.prompt('Enter operation')
// var amount=+window.prompt('Enter amount')

// switch(operation){
//     case 1:
//         console.log("Your balance is: $", currentBalance);
// break;

// case 2:
//             console.log("Withdrew: $", amount , "New balance: $" , (currentBalance-amount) );
// break;
// case 3 :
//       console.log("Deposited: $", amount , "New balance: $" , (currentBalance+amount) );
//       break;
// default:
//     console.log("Invalid operation");
// }

/*18. FizzBuzz  */
// for (var i = 1; i <= 100; i++) {
//   if ((i % 5 === 0 && i % 3 === 0)) {
//     console.log("FizzBuzz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else {
//     console.log(i);
//   }
// }

/*19. Star Pattern Printer */
// var rows = +window.prompt("Enter Number Of Rows");
// for(var i=1 ; i<=rows ; i++){
//     var star ="";
//     for(var a= 1 ; a<=i ; a++)
//     star = star + "*"
// console.log(star)
// }

/*20. Sum of Digits  */
// var number=window.prompt('Enter Number');
// var sum = 0
// for (var i = 0; i < number.length ; i++) {
//     sum = sum +  Number(number[i]);
// }
// console.log("Sum of digits: " , sum);