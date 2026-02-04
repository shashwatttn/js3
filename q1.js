
// Q1. Create a hierarchy of person, employee and developers. 

function Person(name, age) {
    this.name = name;
    this.age = age;
}

Person.prototype.getDetails = function() {
    return `Name: ${this.name}, Age: ${this.age}`;
};

function Employee(name, age, empId) {
    Person.bind(this, name, age);
    this.empId = empId;
}

Employee.prototype = new Person();
 
Employee.prototype.getEmployeeDetails = function() {
    return `${this.getDetails()}, Employee ID: ${this.empId}`;
}

function Developer(name, age, empId, programmingLanguage) {
    Employee.bind(this, name, age, empId);
    this.programmingLanguage = programmingLanguage;
}

Developer.prototype = new Employee();

Developer.prototype.getDeveloperDetails = function() {
    return `${this.getEmployeeDetails()}, Programming Language: ${this.programmingLanguage}`;
}

// Example usage:
const dev = new Developer("Shashwt Singh", 22, "E101", "JavaScript");
console.log(dev.getDeveloperDetails());

