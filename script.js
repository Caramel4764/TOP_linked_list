function Node(value=null, nextNode=null) {
  //this.value = value;
  //this.nextNode = nextNode;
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
    let next;
    head = new Node(val, temp);
    while (temp.nextNode!=null) {
      next = temp;
      temp = temp.nextNode;
    }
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
  function contains() {

  }
  function find() {

  }
  
  return {append, prepend, size, at, pop, toString, getHead, getTail}
}
let list = new LinkedList();
list.append("1")
list.append("2")
list.append("3")

let ans3 = list.prepend("4")
console.log(list.size())
console.log(list.pop())
//let test = new Node('te');


console.log("")
//console.log(list.toString())
console.log(list.toString())
