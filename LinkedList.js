function Node(value=null, nextNode=null) {
  return {value, nextNode};
}

function LinkedList() {
  let head = null;
  function append(val) {
    if (!head) {
      return head = new Node(val);
    }
    let curr = head;
    while(curr.nextNode != null) {
      curr=curr.nextNode;
    }
    return curr.nextNode = new Node(val);
  }
  function prepend(val) {
    let temp = head;
    head = new Node(val, temp);
  }
  function toString() {
    let curr = head;
    let ans="";
    while(curr.nextNode){
      ans+= `( ${curr.value} ) => `;
      curr=curr.nextNode;
    }
    ans+= `( ${curr.value} ) => `;
    curr=curr.nextNode;
    ans+="null";
    return ans;
  }
  function size() {
    let count = 0;
    let curr = head
    while (curr.nextNode) {
      curr = curr.nextNode
      count++;
    }
    count++;
    return count;
  }
  function getHead(){
    return head;
  }
  function getTail(){
    let curr = head;
    while(curr.nextNode!=null) {
      curr = curr.nextNode;
    }
    return curr;
  }
  function at(index) {
    let curr = head;
    for (let i = 0; i<index; i++) {
      curr = curr.nextNode
    }
    return curr;
  }
  function pop() {
    let curr = head;
    let temp;
    for (let i = 0; i < this.size(); i++) {
      if (i == this.size()-2) {
        temp = curr;
        temp.nextNode = null;
      }
      curr = curr.nextNode
    }
  }
  function contains(val) {
    for (let i = 0; i < this.size(); i++) {
      if (this.at(i).value == val) {
        return true;
      }
    }
    return false;
  }
  function find(val) {
    for (let i = 0; i < this.size(); i++) {
      if (this.at(i).value == val) {
        return i;
      }
    }
    return null;
  }
  //bruh, this took longer than it should have. So long that curr became current :/
  function insertAt(val, index) {
    let current = head;
    let count = 0;
    let beforeInsert;
    let newNode;
    while (current.nextNode != null) {
      beforeInsert=current;
      if (count==index-1) {
        newNode = new Node(val, current.nextNode);
        current.nextNode=newNode;
        current = current.nextNode;
      } else {
        current = current.nextNode;
      }
      count++;
    }
  }
  function removeAt(index) {
    let curr = head;
    let count = 0;
    while (curr != null) {
      if (count==index-1) {
        curr.nextNode=curr.nextNode.nextNode;
        return;
      } else {
        curr = curr.nextNode;
      }
      count++;
    }
  }
  return {append, prepend, removeAt, size, at, pop, toString, getHead, contains, find, getTail, insertAt}
}

export default LinkedList;