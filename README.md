✅ 1. Interface আর Type এর মধ্যে পার্থক্য

Interface এবং Type দুটোই TypeScript-এ object structure define করতে ব্যবহৃত হয়, কিন্তু কিছু পার্থক্য আছে:

মূল পার্থক্য:

Interface extend করা সহজ
Example:
interface Person {
  name: string;
}
interface Student extends Person {
  roll: number;
}


Type দিয়ে union, intersection করা যায়
Example:
type ID = string | number;


Interface আবার declare করা যায় (merge হয়)
কিন্তু Type দুইবার declare করা যায় না।
Example:
interface A { x: number }
interface A { y: number } // merge হবে

Interface → object designing এর জন্য ভালো।
Type → flexible (union, intersection), সব কিছুর type define করা যায়।



✅ 2. keyof keyword কী কাজে লাগে?

keyof কোনো object type থেকে তার সব key-র নামকে একটি union হিসেবে বের করে দেয়।

Example:
type Person = {
  name: string;
  age: number;
}

type Keys = keyof Person; 
// "name" | "age"

Example:
function getValue(obj: Person, key: keyof Person) {
  return obj[key];
}
getValue({name: "Repon", age: 22}, "name"); // OK


✅ 3. any, unknown, never — পার্থক্য
any → সব কিছু হতে পারে (no type checking)
let a: any = 10;
a = "hello"; // OK
a = true;    // OK

unknown → সব কিছু হতে পারে, কিন্তু ব্যবহার করার আগে check করতে হয়
Example:
let x: unknown = "Hello";
if (typeof x === "string") {
  console.log(x.toUpperCase());
}

never → এমন কিছু যেটা কখনো ঘটে না (no value)

যেমন: infinite loop, error throw।

Example:
function error(msg: string): never {
  throw new Error(msg);
}

✅ 4. Enums এর ব্যবহার (numeric & string enum)

Enum মানে fixed মানের একটি গ্রুপ  অথবা  constants(unchangeable variables)
Numeric Enum
enum Direction {
  Up = 1,
  Down,
  Left,
  Right
}

String Enum
enum Status {
  Success = "SUCCESS",
  Error = "ERROR",
}


ব্যবহার:

let state: Status = Status.Success;

✅ 5. Union এবং Intersection এর Example
Example:
Union Type → একাধিক type এর মধ্যে যেকোনো একটি
type ID = string | number;

let userId: ID = 10;
userId = "A123"; 

Intersection Type → একাধিক type একসাথে combine করা
 Example:
type Person = { name: string }
type Employee = { salary: number }

type Staff = Person & Employee;

const s: Staff = {
  name: "Repon",
  salary: 30000
};
