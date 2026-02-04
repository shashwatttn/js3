
// Q5. Create a function which returns number of invocations and number of instances of a function.

function countInvocationsAndInstances(originalFunction) {

  let invocationCount = 0;
  let instanceCount = 0;

  function wrappedFunction(...someArgs) {
    invocationCount++;

    if (new.target) {
      instanceCount++;
      return new originalFunction(...someArgs);
    }

    return originalFunction(...someArgs);
  }

  wrappedFunction.getInvocationCount = function () {
    return invocationCount;
  };

  wrappedFunction.getInstanceCount = function () {
    return instanceCount;
  };

  return wrappedFunction;
}


function ExampleFunction(name) {
  console.log("Hello", name);
}

const trackedFunction = countInvocationsAndInstances(ExampleFunction);

trackedFunction("A");
trackedFunction("B");

new trackedFunction("C");
new trackedFunction("D");

console.log("Invocations:", trackedFunction.getInvocationCount());
console.log("Instances:", trackedFunction.getInstanceCount());