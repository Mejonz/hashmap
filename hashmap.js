#!/usr/bin/node

class Node {
    constructor(key, value = null, nextNode = null) {
        this.key = key;
        this.value = value;
        this.nextNode = nextNode;
    }
}

class HashMap {
    constructor(capacity = 16) {
        this.loadFactor = 0.75;
        this.capacity = capacity;
        this.buckets = new Array(this.capacity).fill(null);
        this.capacityThreshold = this.loadFactor * this.capacity;
    }

    hash(key) {
        let hashCode = 0;

        if (typeof key !== "string") {
            return new Error("key must be a string!"); 
        }

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % 16;
        }

        return hashCode;
    }

    set(key, value) {
        let newSet = new Node(key, value);
        let bucketIndex = this.hash(key);
        // let capacityThreshold = this.loadFactor * this.capacity;

        
        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
        }
        if (this.buckets[bucketIndex] === null) {
            this.buckets[bucketIndex] = newSet;
            return;
        }
        
        if (this.buckets[bucketIndex].key === newSet.key) {
            this.buckets[bucketIndex].value = newSet.value;
            return;
        }

        let current = this.buckets[bucketIndex];
        while (current.nextNode) {
            current = current.nextNode;
            if (current.key === newSet.key) {
                current.value = newSet.value;
                return;
            }
        }
        current.nextNode = newSet;
        let count = this.length();

        if (count > this.capacityThreshold) {
            const x = this.capacity;
            this.capacity = this.capacity * 2;
            this.buckets.length = this.capacity;
            this.buckets.fill(null, x);
            this.capacityThreshold = this.loadFactor * this.capacity;
            // console.log("threshold is " + capacityThreshold);
        }
        // console.log(capacityThreshold);
        // console.log(count);
    }

    get(key) {
        let bucketIndex = this.hash(key);
        let current = this.buckets[bucketIndex];

        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
        }
        if (current === null) return null;
        if (key === current.key) return current.value;
        while (current.nextNode) {
            current = current.nextNode;
            if (key === current.key) return current.value;
        }
        return null;
    }

    has(key) {
        let bucketIndex = this.hash(key);
        let current = this.buckets[bucketIndex];

        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
        }
        if (current === null) return false;
        if (key === current.key) return true;
        while (current.nextNode) {
            current = current.nextNode;
            if (key === current.key) return true;
        }
        return false;
    }

    remove(key) {
        let bucketIndex = this.hash(key);
        let current = this.buckets[bucketIndex];

        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (current === null) return false;
        if (key === current.key) {
            this.buckets[bucketIndex] = current.nextNode;
            return true;
        }
        while (current.nextNode) {
            let nodeToJoinFrom = current;
            current = current.nextNode;
            if (key === current.key) {
                nodeToJoinFrom.nextNode = current.nextNode;
                return true;
            }
        }
        return false;
    }

    length() {
        let count = 0;
        for (let i = 0; i < this.buckets.length; i++) {
            let current = this.buckets[i];
            if (current !== null) {
                count++;
                while (current.nextNode) {
                    current = current.nextNode;
                    count++
                }
            }
        }
        return count;
    }

    clear() {
        this.buckets.fill(null);
    }

    keys() {
        let keysArray = [];
        for (let i = 0; i < this.buckets.length; i++) {
            let current = this.buckets[i];
            if (current !== null) {
                keysArray.push(current.key);
                while (current.nextNode) {
                    current = current.nextNode;
                    keysArray.push(current.key);
                }
            }
        }
        return keysArray;
    }

    values() {
        let valuesArray = [];
        for (let i = 0; i < this.buckets.length; i++) {
            let current = this.buckets[i];
            if (current !== null) {
                valuesArray.push(current.value);
                while (current.nextNode) {
                    current = current.nextNode;
                    valuesArray.push(current.value);
                }
            }
        }
        return valuesArray;
    }

    entries() {
        let entriesArray = [];
        for (let i = 0; i < this.buckets.length; i++) {
            let current = this.buckets[i];
            if (current !== null) {
                entriesArray.push([current.key, current.value]);
                while(current.nextNode) {
                    current = current.nextNode;
                    entriesArray.push([current.key, current.value]);
                }
            }
        }
        return entriesArray;
    }
}

class KeyNode {
    constructor(key, nextNode = null) {
        this.key = key;
        this.nextNode = null;
    }
}

class HashSet {
    constructor(capacity = 16) {
        this.loadFactor = 0.75;
        this.capacity = capacity;
        this.buckets = new Array(this.capacity).fill(null);
        this.capacityThreshold = this.loadFactor * this.capacity;
    }

    hash(key) {
        let hashCode = 0;

        if (typeof key !== "string") {
            return new Error("key must be a string!"); 
        }

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % 16;
        }

        return hashCode;
    }

    set(key) {
        let newSet = new KeyNode(key);
        let bucketIndex = this.hash(key);
        // const capacityThreshold = this.loadFactor * this.capacity;

        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
        }

        if (this.buckets[bucketIndex] === null) {
            this.buckets[bucketIndex] = newSet;
            return;
        }
        
        if (this.buckets[bucketIndex].key === newSet.key) {
            this.buckets[bucketIndex].value = newSet.value;
            return;
        }

        let current = this.buckets[bucketIndex];
        while (current.nextNode) {
            current = current.nextNode;
            if (current.key === newSet.key) {
                current.value = newSet.value;
                return;
            }
        }
        current.nextNode = newSet;
        let count = this.length();

        if (count > this.capacityThreshold) {
            const x = this.capacity;
            this.capacity = this.capacity * 2;
            this.buckets.length = this.capacity;
            this.buckets.fill(null, x);
            this.capacityThreshold = this.loadFactor * this.capacity;
        }
    }

    has(key) {
        let bucketIndex = this.hash(key);
        let current = this.buckets[bucketIndex];

        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
        }
        if (current === null) return false;
        if (key === current.key) return true;
        while (current.nextNode) {
            current = current.nextNode;
            if (key === current.key) return true;
        }
        return false;
    }

    remove(key) {
        let bucketIndex = this.hash(key);
        let current = this.buckets[bucketIndex];

        if (bucketIndex < 0 || bucketIndex >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (current === null) return false;
        if (key === current.key) {
            this.buckets[bucketIndex] = current.nextNode;
            return true;
        }
        while (current.nextNode) {
            let nodeToJoinFrom = current;
            current = current.nextNode;
            if (key === current.key) {
                nodeToJoinFrom.nextNode = current.nextNode;
                return true;
            }
        }
        return false;
    }

    length() {
        let count = 0;
        for (let i = 0; i < this.buckets.length; i++) {
            let current = this.buckets[i];
            if (current !== null) {
                count++;
                while (current.nextNode) {
                    current = current.nextNode;
                    count++
                }
            }
        }
        return count;
    }

    clear() {
        this.buckets.fill(null);
    }

    keys() {
        let keysArray = [];
        for (let i = 0; i < this.buckets.length; i++) {
            let current = this.buckets[i];
            if (current !== null) {
                keysArray.push(current.key);
                while (current.nextNode) {
                    current = current.nextNode;
                    keysArray.push(current.key);
                }
            }
        }
        return keysArray;
    }
}

export { Node, HashMap, KeyNode, HashSet }

// const a = new HashSet();
// console.log(a.buckets);
// a.set('apple')
// a.set('banana')
// a.set('carrot')
// a.set('dog')
// a.set('elephant')
// a.set('frog')
// a.set('grape')
// a.set('hat')
// a.set('ice cream')
// a.set('jacket')
// a.set('kite')
// a.set('lion')
// a.set('moon')
// console.log(a.buckets);
// console.log(a.buckets.length);
// console.log(a.has('mamama'));
// a.remove('ice cream');
// console.log(a.has('ice cream'));
// console.log(a.length());
// a.clear();
// console.log(a.buckets);
// console.log(a.keys());

// const test = new HashMap();
// console.log(test.buckets);
// console.log(test.hash('Carlos'));
// test.set('Rama', 'hello');
// test.set('Sita', 'bye');
// test.set('Charlie', 'good');
// test.set('Bob', 'day');
// console.log(test.buckets[3]);
// console.log(test.get('bob'));
// console.log(test.has('BLuey'));
// console.log(test.remove("Sita"));
// console.log(test.buckets[3]);
// console.log(test.length());
// console.log(test.buckets);
// test.clear();
// console.log(test.buckets);
// console.log(test.keys());
// console.log(test.values());
// console.log(test.entries());

// test.set('apple', 'red')
// test.set('banana', 'yellow')
// test.set('carrot', 'orange')
// test.set('dog', 'brown')
// test.set('elephant', 'gray')
// test.set('frog', 'green')
// test.set('grape', 'purple')
// test.set('hat', 'black')
// test.set('ice cream', 'white')
// test.set('jacket', 'blue')
// test.set('kite', 'pink')
// test.set('lion', 'golden')
// test.set('moon','silver')
// console.log(test.buckets);
// console.log(test.buckets.length);
