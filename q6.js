

// Q6. Create a counter using closures.


const createCounter = () => {
    let count = 0;
    return () => {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
