import express from "express"
import Productrouter from "./routes/product_route.js"
import db_connect from "./config/db.js"
import ora from "ora"
import cors from "cors"
import dotenv from "dotenv"

// using servers

const app = express()
dotenv.config()
db_connect()

// middlewares

app.use(cors())
app.use(express.json())
app.use("/api/productsof" , Productrouter)

// designing the terminal using ora

const design = ora({
    spinner : "aesthetic",
    color : "red",
    hideCursor : true,
    indent : 4
})

const PORT = process.env.PORT 

app.listen(PORT, ()=>{
   console.log("..!");
   design.start()
   
})


