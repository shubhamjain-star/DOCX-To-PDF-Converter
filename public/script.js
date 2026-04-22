 // here first we are adding validation that if uploaded file isnot docx then display only docx supported

 // 1) we will find the html element its id is fileInput & store that in a variable named fileInput
const fileInput= document.getElementById("fileInput");

// 2) select the element where you want to show the filename
const fileName= document.getElementById("fileName");

// 3) select element where error message will be shown
const errMsg= document.getElementById("errMsg");

// now we will use addEventListener which will run when user will select the file
fileInput.addEventListener("change", function() {
    const file= fileInput.files[0]; // get the selected file from array of files ,files[0] means first file

    if(file){
        // only check if user selects a file if no file is selected then no error
        if(!file.name.toLowerCase().endsWith(".docx")){
            // it checks if filename doesn't end with docx 
            errMsg.textContent="only docx files allowed"; // display error message
            fileInput.value=""; // clears the selected file
            fileName.textContent=""; // remove any previously show file
            return;
        }
        errMsg.textContent=""; // clears errMsg if correct file is uploaded
        fileName.textContent=file.name; // display the selected file on UI
    }
    // adding progress bar note html doesn't provide in built progress bar we have to make 
    // it explicitely using javascript 
    // simulated progress bar: we will create a fake illusion that file is getting upload
   
    let percent = 0; // create a variable percent to track progress
    progressBar.style.width = "0%"; // initial progress-width is 0% 
    progressText.textContent = "Uploading...";

    const interval= setInterval(()=>{
       
        percent += 10; // inc. percent by 10
        progressBar.style.width = percent +  "%";  // inc. width by percent
        progressText.textContent = percent + "%";  // show progress no. to user

        if (percent === 100) { 
                clearInterval(interval); // when percent reaches 100 stop the loop
                
                // adding delay between 100% and uploaded successfully 
                setTimeout(() => {
                progressText.textContent = "Uploaded successfully";
                }, 800); // delay in milliseconds
        }
    } ,100);
});





