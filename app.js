 const express= require("express"); // import express package
 
 const path= require("path"); // path is built in nodejs module used to handle paths safely 
 // as diff. OS uses diff. slashes / or \ so path handles them automatically.

 const app= express(); // creates express applictaion, app is our main server object

 app.use(express.static("public")); // app.use() is middleware function 
 // express.static("public") tells express serve all files inside public folder 

// sending request to home route
// whenever user sents request to / then index.html is send 
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html")); 
})

 // starting server
 app.listen(8080,()=>{ 
    console.log("server is listening to port 8080"); 
 })
