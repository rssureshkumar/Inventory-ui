
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
const app=express();
app.use(cors()); app.use(express.json()); app.use(express.static("public"));
const BACKEND=process.env.BACKEND_URL||"http://spring-boot:8080";
app.get("/api/products",async(req,res)=>{const r=await fetch(BACKEND+"/api/products");res.json(await r.json());});
app.post("/api/products",async(req,res)=>{
 const r=await fetch(BACKEND+"/api/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(req.body)});
 res.json(await r.json());
});
app.put("/api/products/:id",async(req,res)=>{
 const r=await fetch(BACKEND+"/api/products/"+req.params.id,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(req.body)});
 res.json(await r.json());
});
app.delete("/api/products/:id",async(req,res)=>{
 await fetch(BACKEND+"/api/products/"+req.params.id,{method:"DELETE"});res.json({status:"ok"});
});
app.listen(3000);
