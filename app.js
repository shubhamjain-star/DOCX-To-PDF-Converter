// import or require modules
const express= require("express"); // import express package
const multer=require("multer"); // import multer package
const fs=require("fs");  // import read-write files
const libre=require("libreoffice-convert"); //import libreoffice package

const path= require("path"); // path is built in nodejs module used to handle paths safely 
// as diff. OS uses diff. slashes / or \ so path handles them automatically.

const app= express(); // creates express applictaion, app is our main server object

app.use(express.static("public")); // app.use() is middleware function 
// express.static("public") tells express serve all files inside public folder 

const upload=multer({dest:'uploads/'}); // Configure multer (store uploaded files in 'uploads' folder)

// sending request to home route
// whenever user sents request to / then index.html is send 
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html")); 
});


// handling file upload + conversion (/upload route)
// note here that name="file" we have used in form present in index.html is used here in 
// upload.single("file")
app.post("/upload",upload.single("file"), (req,res)=>{
 try{
    // check if file exists
    if(!req.file){
        return res.status(400).send("no file uploaded");
    }
    // validate file that only docx format is present
     if ( req.file.mimetype !==
         "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
            return res.status(400).send("Only .docx files allowed");
    }
    const filePath=req.file.path; // get uploaded file path
    
    const docxBuffer = fs.readFileSync(filePath); // Read file into buffer
    // convert DOCX to PDF
    libre.convert(docxBuffer, ".pdf",undefined, (err, done)=>{
        if(err){
            console.error("conversion error:",err);
            return res.status(500).send("error converting this file");
        }
       
        const outputPath=filePath+".pdf";  // output PDF path
        fs.writeFileSync(outputPath, done); //save pdf file
        // send files to user for download
        res.download(outputPath,"converted.pdf",(err)=>{
            if(err){
                console.error("Download error",err);
            }
            // delete temp files after sending
            fs.unlinkSync(filePath); //deleted uploaded file
            fs.unlinkSync(outputPath); //delete pdf file
        });
    });
   } catch(error){
     console.error(error);
     res.status(500).send("server error");
   }
});

 // starting server
 app.listen(8080,()=>{ 
    console.log("server is listening to port 8080"); 
 });
