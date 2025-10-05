//Instructions
// You are managing a library system where books and movies are stored in a 2D
// array, with each row representing a shelf, and each column representing an item
// on that shelf.
// Tasks
// Make sure to write the code for each task using only bracket notation.
// Task 1: Create a multi-dimensional array with nine books and/or movies of your
// choice.
// Task 2: Access and log all the elements in the array using bracket notation with
// numbers.
// Task 3: Access and log all the elements in the array using bracket notation with
// variables as indices. Use the variables row and item.
// Task 4: Write a loop that prints all the items on the second shelf.
//Task 1
let booksArr=[
    //shelf 1
    ["Ten Little Fingers and Ten Little Toes",
        "Baby Bear, Baby Bear, What Do You See?",
        "I Am a Bunny"],
        //shelf2
    ["Impossible Creatures", 
        "Chronicles of a Lizard Nobody", 
        "Tibetan peach pie: a true account of an imaginative life"],
        //shelf3
    ["Accountable",
        "Between the world and me",
        "Miss Peregrine's Home for Peculiar Children"]
]
console.log(booksArr);
//Task 2
//shelf 1
console.log(`Shelf 1 contains: 
    ${booksArr[0][0]}
    ${booksArr[0][1]}
    ${booksArr[0][2]}`);
//shelf 2
console.log(`Shelf 2 contains: 
    ${booksArr[1][0]}
    ${booksArr[1][1]}
    ${booksArr[1][2]}`);
//shelf 3
console.log(`Shelf 3 contains: 
    ${booksArr[2][0]}
    ${booksArr[2][1]}
    ${booksArr[2][2]}`);
//Task 3
for (let row = 0; row < booksArr.length; row++){
    for (let item = 0; item < booksArr.length; item++) {
 console.log("Book on shelf ", row, "space", item, booksArr[row][item])
    }
};
//Task 4
for (let i = 0; i < booksArr.length; i++) {
    numSpace=i;
 console.log("Books on 2nd shelf space ",numSpace, booksArr[1][i]);
}
