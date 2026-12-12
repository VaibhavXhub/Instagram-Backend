import app from "./src/app.js";
import ConnectToDB from "./src/config/db.js";

await ConnectToDB();



app.listen(3000,()=>{
console.log("Server is listening on http://localhost:3000")
})