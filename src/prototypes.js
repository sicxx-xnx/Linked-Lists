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
}    
}




