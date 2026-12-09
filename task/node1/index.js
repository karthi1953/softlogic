import http from "http"
import { sum } from "./controller/sum.js"
import { oddeven } from "./controller/oddeven.js"


const app = http.createServer()
console.log(sum(4,5))
console.log(oddeven(6))
app.listen(5000,()=>{
    
})