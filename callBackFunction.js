let browser = "chrome"; //Declare a global variable

function checkBrowserVersion(cb){ //Create a function that accepts a callback
    setTimeout(()=>{cb(browser);},2000);  // delay of 2 seconds
}

function displayBrowserVersion(version){ //Create a callback function
    console.log("Browser Version using callback:",version);
}

checkBrowserVersion(displayBrowserVersion); //Call the function and pass the callback