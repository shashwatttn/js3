
// Q2. Given an array, say [1,2,3,4,5]. Print each element of an array after 3 secs.

const printEachAfter3Secs = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        setTimeout(() => {
            console.log(arr[i]);
        }, 3000 * (i + 1)); // or we could use 3000 * i , to execute first element after 0 secs
    }
};

/*
    Execution Approach
    JavaScript internally behaves as if it does this:

    {
    let i = 0;
    setTimeout(() => console.log(arr[i]), 3000);
    }

    {
    let i = 1;
    setTimeout(() => console.log(arr[i]), 6000);
    }

    {
    let i = 2;
    setTimeout(() => console.log(arr[i]), 9000);
    }
    ...
*/
/*
    Notes:
    3000 * (i + 1)
    This expression is evaluated immediately, during the loop.

    So:
        delay is calculated instantly

        callback execution is delayed

        variable binding already exists

*/ 
printEachAfter3Secs([1, 2, 3, 4, 5]);
