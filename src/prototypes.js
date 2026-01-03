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

at(index){
if (!this.head){
return undefined   
}
let currentNode = this.head;
let counter = 0
while (currentNode !== null ) {
if (counter === index) {
return currentNode        
}    
currentNode = currentNode.next
counter++
}
return undefined
},

pop(){
if (!this.head){
return undefined   
}
const removedNode = this.head
this.head = removedNode.next
return removedNode  
},

contain(value){
if (!this.head){
return false   
}
let currentNode = this.head;
while (currentNode !== null ) {
if (currentNode.name === value) {
return true    
}    
currentNode = currentNode.next  
}
return false
},

findIndex(value){
if (!this.head){
return -1   
}
let currentNode = this.head;
let counter = 0
while (currentNode !== null ) {
if (currentNode.name === value) {
return counter        
} 
currentNode = currentNode.next
counter++ 
}
return -1    
},
toString(){
if (!this.head){
return "no object"    
}
let string = ""
let currentNode = this.head 
while (currentNode !== null) {
string += "(" + currentNode.name + " "+":"+" "+ currentNode.price + ")" + "->" 
currentNode = currentNode.next   
}
string += " "+"null"
return string
}
}




