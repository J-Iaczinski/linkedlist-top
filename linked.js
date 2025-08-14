class LinkedList {
   constructor() {
      this.headNode = null;
   }

   append(value) {
      const newNode = new Node(value);
      if (!this.headNode) {
         this.headNode = newNode;
         return;
      }

      let current = this.headNode;
      while (current.nextNode) {
         current = current.nextNode;
      }

      current.nextNode = newNode;
   }

   prepend(value) {
      const newNode = new Node(value, this.headNode);
      this.headNode = newNode;
   }

   size() {
      let count = 0;
      let current = this.headNode;
      while (current) {
         current = current.nextNode;
         count++;
      }
      return count;
   }

   head() {
      return this.headNode;
   }

   tail() {
      if (!this.headNode) return null;
      let current = this.headNode;
      while (current) {
         current = current.nextNode;
      }
      return current;
   }

   at(index) {
      let count = 0;
      let current = this.headNode;
      while (current && count !== index) {
         current = current.nextNode;
         count++;
      }

      return current || null;
   }

   pop() {
      if (!this.headNode) return;
      if (!this.headNode.nextNode) {
         this.headNode = null;
         return;
      }

      let current = this.headNode;
      while (current.nextNode.nextNode) {
         current = current.nextNode;
      }
      current.nextNode = null;
   }

   contains(value) {
      let current = this.headNode;
      while (current) {
         if (current.value === value) return true;
         current = current.nextNode;
      }
      return false;
   }

   find(value) {
      let count = 0;
      let current = this.headNode;
      while (current) {
         if (current.value === value) return count;
         current = current.nextNode;
         count++;
      }
      return null;
   }

   toString() {
      let current = this.headNode;
      let output = `head -> `;
      while (current) {
         output += `( ${current.value} ) -> `;
         current = current.nextNode;
      }
      return output + 'null';
   }

   insertAt(value, index) {
      const newNode = new Node(value);
      if (index === 0) {
         newNode.nextNode = this.headNode;
         this.headNode = newNode;
         return;
      }

      let count = 0;

      let current = this.headNode;

      while (current && count < index - 1) {
         current = current.nextNode;
         count++;
      }

      if (!current) return null;

      newNode.nextNode = current.nextNode;
      current.nextNode = newNode;
   }

   removeAt(index) {
      if (index === 0) {
         this.headNode = this.headNode ? this.headNode.nextNode : null;
         return;
      }

      const prev = this.at(index - 1);
      if (!prev || !prev.nextNode) return;

      prev.nextNode = prev.nextNode.nextNode;
   }
}

class Node {
   constructor(value = null, nextNode = null) {
      this.value = value;
      this.nextNode = nextNode;
   }
}

const list = new LinkedList();

list.append('dog');
list.append('cat');
list.append('parrot');

console.log(list.size());
console.log(list.find('cat'));
console.log(list.toString());
console.log(list.contains('parrot'));
list.removeAt(2);
console.log(list.toString());
console.log(list.contains('parrot'));
