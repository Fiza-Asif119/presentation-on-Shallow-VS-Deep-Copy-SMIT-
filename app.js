//__________________________________IN VARIABLES    
// let a = 10;
// let b = a;
// b = 20;
// console.log(a);
// console.log(b); //no change in original

//__________________________________IN OBJECTS and ARRAYS
//_____________EXPLAINATION of memory reference

// let obj1 = { name: "Fiza" };
// let obj2 = obj1;
// obj2.name = "Hafsa"; 
// console.log(obj2.name);
// console.log(obj1.name);//original changed

//_____________________Shallow copy

// let obj1 = {
//   name: "Fiza",
//   marks: {
//     math: 90
//   }
// };

// let obj2 = { ...obj1 }; // shallow copy by spread operator
// let obj2 = Object.assign({}, obj1); //shallow copy by object.assign() method

// //copy of obj1

// // let obj2 = {
// //   name: "Fiza", => name: "Hafsa"
// //   marks: {
// //     math: 90
// //   }
// // };
// console.log(obj2);

// obj2.name = "Hafsa";
// // console.log(obj1); //1st level, the one which was not nested became separated and didn't change
// // console.log(obj2); // only changed in shallow copy

// // //but if we do the same thing in nested while using shallow copy then
// obj2.marks.math = 50;
// console.log(obj1); //original also changed except the one which is not nested
// console.log(obj2);


//_____________________Deep copy

// let obj1 = {
//   name: "Fiza",
//   marks: {
//     math: 90
//   }
// };
// let obj2 = JSON.parse(JSON.stringify(obj1)); // deep copy ( JSON.parse() converts object into string) => let obj1 = {
// //                                                                                                           "name": "Fiza",
// //                                                                                                           "marks": {
// //                                                                                                             "math": "90"
// //                                                                                                           }
// //                                                                                                         };
// //                                     then ( JSON.stringify(obj1) converts string into a new object in a declared variable) => let obj2 = {
// //                                                                                                           name: "Fiza",
// //                                                                                                           marks: {
// //                                                                                                             math: 90
// //                                                                                                           }
// //                                                                                                         };
// obj2.marks.math = 30;
// console.log(obj1); //original didn't change
// console.log(obj2); // only the copy changed

// FIRST CLASS FUNCTION

//assigning a function to a variable

// var a = function a(){
//     console.log("hello!");
// }
// a();

//passing a function as an argument

// function a(){
//     return 'this is function'
// }

// function main(func,name){
//     console.log(func(),name);
// }

// main(a, "fiza");

//returning a function

// function a(){
//     return function b(){
//         console.log("this is function b");
//     }
// }
// a()();

// var x = a();
// x();