import exp from "express";
import multer from "multer";

const app = exp();

app.use(exp.json())  // this will convert the json to its respective object

app.listen(3000, ()=>{
      console.log("server running on 3000");
})

export default app;