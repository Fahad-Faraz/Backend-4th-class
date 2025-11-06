import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

 app.post("/product", (req,res) =>{
     res.json({body:req.body});
 })

app.get("/user/:id", (req, res) => {
 
  console.log(req.params.id);
  res.json({ message : "hello"})
});


 app.get("/user", (req, res) => {
   res.json({ query: req.query });
 });

app.listen(PORT, () => {
    console.log("server is runing");
});