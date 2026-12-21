"use strict"
let input1 = 0;
let input2 = 0;
let op = "+";
function handleInput1(e){
    input1 = e.target.value;
}

function handleInput2(e){
    input2 = e.target.value;
}

function handleOperatorChange(e){
    op = e.target.value;
}

function handleResult(){
    if(op == "+"){
        document.getElementById("answer").innerText = input1 - -input2;
    }
    else if (op == "-"){
        document.getElementById("answer").innerText = input1 - input2;
    }
    else if (op == "÷"){
        document.getElementById("answer").innerText = input1 / input2;
    }
    else if (op == "x"){
        document.getElementById("answer").innerText = input1 * input2;
    }
}


//change background color according to the input given
