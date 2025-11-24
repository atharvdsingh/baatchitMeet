import {WebSocketServer,WebSocket} from "ws"

const wss=new WebSocketServer({port:8080});

let senderSocket : null | WebSocket =null;
let receiverSocket: null | WebSocket=null;    

wss.on("connection", function connection(ws){
    ws.on("error",console.error)
    ws.on("message",function message(data:any){
        const msg=JSON.parse(data)
        console.log(msg)

        if(msg.type==="identify-as-sender"){
            senderSocket=ws
        }
        if(msg.type==="identify-as-receiver"){
            receiverSocket=ws
        }
        else if(msg.type==="create-offers"){
            receiverSocket?.send(JSON.stringify({type:"offer",offfer:msg.offer}))
        }


    })
    
ws.send("something")
}
)