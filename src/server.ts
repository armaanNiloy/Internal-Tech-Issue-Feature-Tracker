import { createServer, IncomingMessage, Server, ServerResponse } from "node:http";
import app from './app';
import { initDB } from "./db";


// const server : Server = createServer((req : IncomingMessage,res : ServerResponse)=>{
//     if(req.url === "/" && req.method ===  "GET"){
//         res.writeHead
//     }
// })

// server.listen(5000, ()=>{
//     console.log("Server is running on the port 5000");
// })

const main = () => {
  
  initDB();
  app.listen(5000, () => {
    console.log(`Example app listening on port 5000`)
  })
}
main();