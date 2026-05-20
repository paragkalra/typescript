let userName: string = "John";

let zip: number = 12345;

let isActive: boolean = true;

let something: any = "anything";

let nothing: null = null;

let undefinedVar: undefined = undefined;

let somethingElse: string | number = "anything";

let users: (string | number)[];

let possibleResults: [number, number]
possibleResults = [10, 20]

let user: {
    name: string,
    age: number | string,
    hobbies: string[],
    role: {
        description: string,
        id: number
    }
} = {
    name: "John",
    age: 30,
    hobbies: ["reading", "coding"],
    role: {
        description: "Admin",
        id: 1
    }
}

let val: {} = "It takes any non-null and undefined value."

type Role = 'admin' | 'user' | 'guest' | 'reader';

type User = {
    name: string,
    age: number,
    hobbies: string[],
    role: Role
}

let userRole: Role = 'admin';

console.log(userName);
console.log(zip);
console.log(isActive);
console.log(something);
console.log(nothing);
console.log(undefinedVar);
console.log(somethingElse);
console.log(possibleResults);
console.log(user);
console.log(val);
