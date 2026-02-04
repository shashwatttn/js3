// Q3. Explain difference between Bind and Call (example).

function greet(message, punctuation) {
    return `${message}, ${this.name}${punctuation}`;
}

function Person(name) {
    this.name = name;
}

const person1 = new Person("Shashwat Singh");

// Using Call
const greetingWithCall = greet.call(person1, "Hello", "!");
console.log(greetingWithCall); // Output: Hello, Shashwat Singh!
// Call invokes the function immediately with the provided context and arguments.


// Using Bind
const greetPerson = greet.bind(person1);
const greetingWithBind = greetPerson("Hi", ".");
console.log(greetingWithBind); // Output: Hi, Shashwat Singh.
// Bind returns a new function with the provided context, which can be invoked later with arguments.

const person2 = new Person("Manashwi Dixit");
const greetPerson2 = greet.bind(person2, "Welcome");
const greetingWithBind2 = greetPerson2("!!!");
console.log(greetingWithBind2); // Output: Welcome, Manashwi Dixit!!!
// In this case, "Welcome" is pre-set as the first argument using Bind.

console.log(greetingWithBind2(person1)); // Error: greetingWithBind2 is not a function
// This shows that Bind creates a new function, while Call executes the function immediately.