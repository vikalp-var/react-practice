// ============================================
// POLYFILLS in JavaScript (Simple Version)
// ============================================

/*
Polyfill = Purane browser mein naye feature ka apna implementation likhna.
Interview mein mostly: map, filter, reduce, bind, call, apply poochte hain.
*/

// ============================================
// 1. map() — har element pe callback chalao, naya array return karo
// =====
// 
// 
// 


Array.prototype.myArray= function(cb){
var arr=[]
for(let i=0 ;i<this.length;i++){
arr.push(cb(this[i],i,this))
}
return arr

}


Array.prototype.myFilter=function(cb){
    var arr=[]
    for(let i=0;i<this.length;i++){
        if(cb(this[i],i,this)){
            arr.push(this[i])
        }
    }
    return arr
}


Array.prototype.myreduce= function(cb,intialValue){
    let acc= intialValue
    let i=0

  for(let i=0;i<this.length;i++){
    acc = cb(acc,this[i],i,this)
  }
  return acc

}

console.log([1, 2, 3, 4].myreduce((acc, val) => acc + val, 0)); // 10

console.log([1,2,4,5,6].myFilter((x)=>x>2))



















=======================================

Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

console.log([1, 2, 3].myMap((x) => x * 2)); // [2, 4, 6]

// ============================================
// 2. filter() — condition true ho toh element rakho
// ============================================

Array.prototype.myFilter = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

console.log([1, 2, 3, 4, 5].myFilter((x) => x > 3)); // [4, 5]

// ============================================
// 3. reduce() — sab elements ko ek value mein reduce karo
// ============================================

Array.prototype.myReduce = function (cb, initialValue) {
  let acc = initialValue;
  let i = 0;

  if (acc === undefined) {
    acc = this[0]; // pehla element hi accumulator ban gaya
    i = 1; // doosre se start karo
  }

  for (; i < this.length; i++) {
    acc = cb(acc, this[i], i, this);
  }
  return acc;
};

console.log([1, 2, 3, 4].myReduce((acc, val) => acc + val, 0)); // 10

// ============================================
// 4. forEach() — har element pe callback chalao, kuch return nahi
// ============================================

Array.prototype.myForEach = function (cb) {
  for (let i = 0; i < this.length; i++) {
    cb(this[i], i, this);
  }
};

[1, 2, 3].myForEach((x) => console.log(x)); // 1, 2, 3

// ============================================
// 5. bind() — context fix karo, naya function return karo
// ============================================

Function.prototype.myBind = function (context, ...args) {
  const fn = this; // original function save kiya
  return function (...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

function greet(greeting, name) {
  return `${greeting}, ${name}! I am ${this.role}`;
}
const boundGreet = greet.myBind({ role: "Admin" }, "Hello");
console.log(boundGreet("Rahul")); // "Hello, Rahul! I am Admin"

// ============================================
// 6. call() — function ko turant call karo given context ke saath
// ============================================

Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;
  context._fn = this; // function ko object mein daal diya temporarily
  const result = context._fn(...args);
  delete context._fn; // cleanup
  return result;
};

function sayHi(msg) {
  return `${msg}, ${this.name}`;
}
console.log(sayHi.myCall({ name: "Rahul" }, "Hello")); // "Hello, Rahul"

// ============================================
// 7. apply() — call jaisa hi, bas args array mein aate hain
// ============================================

Function.prototype.myApply = function (context, args = []) {
  context = context || globalThis;
  context._fn = this;
  const result = context._fn(...args);
  delete context._fn;
  return result;
};

console.log(sayHi.myApply({ name: "Priya" }, ["Hi"])); // "Hi, Priya"

// ============================================
// 8. flat() — nested array ko flatten karo
// ============================================

Array.prototype.myFlat = function (depth = 1) {
  const result = [];

  function flatten(arr, d) {
    for (const item of arr) {
      if (Array.isArray(item) && d > 0) {
        flatten(item, d - 1); // andar jao
      } else {
        result.push(item); // add karo
      }
    }
  }

  flatten(this, depth);
  return result;
};

console.log([1, [2, [3, [4]]]].myFlat(2)); // [1, 2, 3, [4]]
console.log([1, [2, [3, [4]]]].myFlat(Infinity)); // [1, 2, 3, 4]

// ============================================
// 9. Object.create() — ek object banao jiska prototype given ho
// ============================================

Object.myCreate = function (proto) {
  function F() {} // empty constructor
  F.prototype = proto; // prototype set kiya
  return new F(); // naya object return kiya
};

const parent = {
  greet() {
    return "Hello";
  },
};
const child = Object.myCreate(parent);
console.log(child.greet()); // "Hello"

// ============================================
// 10. Promise.all() — sab promises resolve ho toh result do
// ============================================

Promise.myAll = function (promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let count = 0;

    if (promises.length === 0) return resolve([]);

    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then((val) => {
          results[i] = val;
          count++;
          if (count === promises.length) resolve(results);
        })
        .catch(reject); // ek bhi fail = sab fail
    });
  });
};

// ============================================
// INTERVIEW TIP:
// - map/filter/reduce — loop + callback, result array
// - bind — closure mein fn + context save, apply se call
// - call/apply — object mein fn dalo, call karo, delete karo
// - call vs apply — call(context, a, b) vs apply(context, [a, b])
// ============================================
