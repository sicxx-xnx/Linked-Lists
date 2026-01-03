import { buildLinkListProto } from "./prototypes"

export function buildLinkList(name){
let list = Object.create(buildLinkListProto);
list.name = name    
list.head = null
return list   
}

export function buildNodes(name,price){
return {
name,
price,
next:null    
}        
}