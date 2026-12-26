//JavaScript Arrays
//Example
const cars = ["Saab", "Volvo", "BMW"];
//---------------------------------------------------------------------------------------
//An Array is an object type designed for storing data collections.

//Key characteristics of JavaScript arrays are:

//Elements: An array is a list of values, known as elements.

//Ordered: Array elements are ordered based on their index.

//Zero indexed: The first element is at index 0, the second at index 1, and so on.

//Dynamic size: Arrays can grow or shrink as elements are added or removed.

//Heterogeneous: Arrays can store elements of different data types (numbers, strings, objects and other arrays).
//-----------------------------------------------------------------------------------------------
//Why Use Arrays?
//If you have a list of items (a list of car names, for example), storing the names in single variables could look like this:

let car1 = "Saab";
let car2 = "Volvo";
let car3 = "BMW";
//The solution is an array!

//An array can hold many values under a single name, and you can access the values by referring to an index number.

//It is a common practice to declare arrays with the const keyword.
//----------------------------------------------------
//Spaces and line breaks are not important. A declaration can span multiple lines:
const cars1 = [
  "Saab",
  "Volvo",
  "BMW"
];
//--------------------------------------------------------------------------
//Using the JavaScript Keyword new
//The following example also creates an Array, and assigns values to it:

//Example
const cars3 = new Array("Saab", "Volvo", "BMW");
//------------------------------------------------------------------------------
//Accessing Array Elements
//You access an array element by referring to the index number:

const cars4 = ["Saab", "Volvo", "BMW"];
let car4 = cars[0];

