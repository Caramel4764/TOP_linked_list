import LinkedList from "./LinkedList.js";

let list = new LinkedList();
list.append("1")
list.append("2")
list.append("3")
list.prepend("4")
console.log(list.size())
console.log(`contain: ${list.contains("2")}`)
console.log(`find: ${list.find("2")}`)
list.insertAt("5", 1)
list.removeAt(1)


console.log("---------")
console.log(`List: ${list.toString()}`)
