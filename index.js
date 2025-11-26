import express from  "express"
import cors from "cors"
const app = express();
app.use(cors())
app.use(express.json())

app.get("/" , (req, res) => {
    res.send("Hello sampanna")
})

let products = [];
let count = 1;

app.post("/product" , (req, res) => {
const {name , price} = req.body;
let product = {
    id:count++,
    name , 
    price
}
products.push(product)
res.status(200).json({
    message:"success" ,
    product
})
})

app.get("/product" ,(req ,res) => [
    res.send(products)
])

app.get("/product/:id" , (req ,res ) => {
 let product = products.find(t => t.id = parseInt(req.params.id))
 if(!product) return res.send("product not found")
    res.send(product)
})


app.put("/product/:id", (req ,res) => {
  const id = parseInt(req.params.id)
  let product = products.find(p => p.id === id)
  const {name , price} = req.body;

  product.name = name;
  product.price = price
  res.send(product)
})

app.delete("product/:id" , (req , res) => {
      let index = products.findIndex(p => p.id === parseInt(req.params.id))
      products.splice(index , 1)
      res.send("deleted")
})

app.listen(3000 , () =>[
    console.log("server is running in port 3000")
])
