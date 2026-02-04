
// Q4. Explain the properties of argument object.
 
function exampleFunction() {
    console.log("Arguments object properties:");
    
    // 1. length property
    console.log("1. Length:", arguments.length);
    
    // 2. callee property (deprecated in strict mode)
    console.log("2. Callee:", arguments.callee.name);
    
    // 3. Indexed access
    console.log("3. Indexed Access:");
    for (let i = 0; i < arguments.length; i++) {
        console.log(`   Argument ${i}:`, arguments[i]);
    }
}

// Example usage:
exampleFunction("Hello", 42, true);
/*
Output:
Arguments object properties:
1. Length: 3
2. Callee: exampleFunction
3. Indexed Access:
   Argument 0: Hello
   Argument 1: 42
   Argument 2: true
*/

/*
    # Notes on Arguments Object Properties: 

    -- Inside every non-arrow function, JavaScript automatically provides a special object called arguments.
    Analogy: “A snapshot of all values passed to the function at runtime.”

    Important facts:
        - It exists even if you define no parameters
        - It is array-like, not a real array
        - It is created per function call

    1. Length Property: // Number of arguments passed
        - Represents the number of arguments passed to the function.
        - Example: If a function is called with three arguments, arguments.length will be 3.
        
    2. Callee Property: // Calling function itself
        - Refers to the currently executing function.
        - Note: This property is deprecated in strict mode due to security and optimization concerns.
        - Example: Inside a function, arguments.callee can be used to refer to the function itself.
    
    3. Indexed Access: // What args and at which index
        - Arguments can be accessed using numerical indices, similar to arrays.
        - Example: arguments[0] gives the first argument, arguments[1] gives the second, and so on.
*/ 

