console.log("test")

import { buildLinkList } from "./link-list-constructor"

const products = buildLinkList("products")
products.append("shoes",25.99)
products.append("hats",19.95)
products.prepend("socks",10.65)
console.log(products)
console.log(products.at(2))
console.log(products)
console.log(products.contain("shoes"))
console.log(products.contain("shirts"))
console.log(products.toString())