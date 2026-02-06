#!/usr/bin/node

import { Node, HashMap, KeyNode, HashSet } from './hashmap.js';

const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')


// test change values
test.set('apple', 'green');
test.set('dog', 'black');
test.set('hat', 'fedora');

//check that capacity is 16
console.log(test.capacity);

//add node to go over load factor
test.set('moon', 'silver');

//check that capacity has doubled to 32
console.log(test.capacity);
console.log(test.capacityThreshold);

//check overwrite values again
test.set('grape', 'green');
test.set('hat', 'green');
test.set('lion', 'small');
// console.log(test.buckets);


//test other functions
console.log(test.get('elephant'));
console.log(test.get('bob'));

console.log(test.has('lion'));
console.log(test.has('mary'));

test.remove('apple');
console.log(test.has('apple'));

console.log(test.length());

// test.clear();
// console.log(test.length());
// console.log(test.buckets);

console.log(test.keys());
console.log(test.values());
console.log(test.entries());


// test HashSet
const test2 = new HashSet();

test2.set('apple', 'red')
test2.set('banana', 'yellow')
test2.set('carrot', 'orange')
test2.set('dog', 'brown')
test2.set('elephant', 'gray')
test2.set('frog', 'green')
test2.set('grape', 'purple')
test2.set('hat', 'black')
test2.set('ice cream', 'white')
test2.set('jacket', 'blue')
test2.set('kite', 'pink')
test2.set('lion', 'golden')


// test change values
test2.set('apple', 'green');
test2.set('dog', 'black');
test2.set('hat', 'fedora');

//check that capacity is 16
console.log(test2.capacity);

//add node to go over load factor
test2.set('moon', 'silver');

//check that capacity has doubled to 32
console.log(test2.capacity);
console.log(test2.capacityThreshold);

//check overwrite values again
test2.set('grape', 'green');
test2.set('hat', 'green');
test2.set('lion', 'small');
// console.log(test.buckets);


//test other functions
console.log(test2.has('lion'));
console.log(test2.has('mary'));

test2.remove('apple');
console.log(test2.has('apple'));

console.log(test2.length());

// test2.clear();
// console.log(test2.length());
// console.log(test2.buckets);

console.log(test2.keys());

