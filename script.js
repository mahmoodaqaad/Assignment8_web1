let screen = document.getElementById("screen");

let firstNumber = 0;
let operator = "";
let newNumber = false;
  

// اضافة الرقم ع الشاشة

function addNumber(num){

    if(newNumber || screen.textContent === "Error"){
        screen.textContent = "0";
        newNumber = false;
    }

    // عشان ما يضيف اكثر من فاصلة

    if(num === "." && screen.textContent.includes(".")){
        return;
    }

    if(screen.textContent === "0" && num !== "."){
        screen.textContent = num;
    }else{
        screen.textContent += num;
    }
}


// تخزين الرقم الاول ونوع العملية

function chooseOperator(op){

    if(screen.textContent === "Error"){
        return;
    }

    if(operator !== "" && !newNumber){
        calculate();
    }

    if(screen.textContent === "Error"){
        return;
    }

    firstNumber = Number(screen.textContent);
    operator = op;
    newNumber = true;
}


// حساب النتيجة حسب العملية

function calculate(){

    if(operator === ""){
        return;
    }

    let secondNumber = Number(screen.textContent);
    let result;

    switch(operator){

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if(secondNumber === 0){
                result = "Error";
            }else{
                result = firstNumber / secondNumber;
            }
            break;
    }

    screen.textContent = result;
    operator = "";
    newNumber = true;
}


// مسح كل شي

function clearScreen(){
    screen.textContent = "0";
    firstNumber = 0;
    operator = "";
    newNumber = false;
}


// حذف اخر رقم

function deleteNumber(){

    if(screen.textContent === "Error"){
        clearScreen();
        return;
    }

    screen.textContent = screen.textContent.slice(0,-1);

    if(screen.textContent === "" || screen.textContent === "-"){
        screen.textContent = "0";
    }

    newNumber = false;
}


// حساب النسبة المئوية

function percent(){

    if(screen.textContent !== "Error"){
        screen.textContent = Number(screen.textContent) / 100;
        newNumber = false;
    }
}


// التحكم بالارقام من الكيبورد

document.addEventListener("keydown", function(event){

    let key = event.key;

    if("0123456789".includes(key) && key.length === 1){
        addNumber(key);
    }

    else if(key === "."){
        addNumber(".");
    }

    else if(["+","-","*","/"].includes(key)){
        chooseOperator(key);
    }

    else if(key === "Enter" || key === "="){
        event.preventDefault();
        calculate();
    }

    else if(key === "Escape"){
        clearScreen();
    }

    else if(key === "Backspace"){
        event.preventDefault();
        deleteNumber();
    }

});
