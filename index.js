//calculator program

const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        isplay.value = eval(dislpay.value);
    }
    catch(error){
        display.value = "Error";
    }
}