const numbre1In = document.querySelector("#number1")
const numbre2In = document.querySelector("#number2")
const operatorInput = document.querySelector("#chooseOperator")
const calculyatorBtn = document.querySelector("#calculator")
const resetInput = document.querySelector("#reset")
const resultOutput = document.querySelector("#result")


calculyatorBtn.addEventListener("click", function (e){
    const num1 = parseFloat(numbre1In.value)
    const num2 = parseFloat(numbre2In.value)
    const operator = operatorInput.value

    let result = 0
    if(operator == "add"){
        result = num1 + num2

    }else if(operator == "minus"){
        result = num1 - num2
         
    }else if(operator == "multipy") {
        result = num1 * num2
        
    }
    else if(operator == "divide"){
        result = num1 / num2
    
    }else {
        resultOutput.textContent = "OPeratorni tanlang"
    }
    resultOutput.textContent = result
})

resetInput.addEventListener("click", function (e) {
    numbre1In.value = ""
    numbre2In.value = ""
    operatorInput.value = ""
    resultOutput.textContent = 0
})
