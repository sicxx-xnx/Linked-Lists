import { buildLinkList,buildNodes } from "./link-list-constructor";
 
export const buildLinkListProto = {
append(value,price) {
if (this.head == null) {
this.head = buildNodes(value,price) 
return    
};
let currentNode = this.head ;
while (currentNode.next !== null ) {
currentNode = currentNode.next    
}   
currentNode.next = buildNodes(value,price) 
},

prepend(value,price){
let currentNode;    
if (this.head !== null) {
currentNode = this.head
this.head = buildNodes(value,price)
this.head.next = currentNode
} else {
this.head = buildNodes(value,price)    
}
},

size(){
let counter; 
let currentNode;   
if (this.head){
counter = 1
currentNode = this.head
} else  {return console.log(0)} 
while (currentNode.next !== null ) {
currentNode = currentNode.next
counter++    
}
console.log(counter)   
},
gethead(){
if (!this.head) {
return undefined    
}
console.log(this.head)    
},
tail(){
if (!this.head) {
return undefined    
}
let currentNode = this.head;
while (currentNode.next !== null ) {
currentNode = currentNode.next  
}
return currentNode    
},

}




