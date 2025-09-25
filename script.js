const display = document.querySelector(".display")
const buttons = document.querySelectorAll(".button")
const title = document.querySelector("title")

function startTimer(seconds) {
    let TimeLeft = seconds
    const intervalId = setInterval(() => {
        title.textContent = TimeLeft
        TimeLeft++
    }, 1000)
}

startTimer(0)

function handleButton(button) {
    const value = button.target.textContent;
    if (value === '=') {
        if (display.textContent.includes('%')){
            const numbers = display.textContent.split("%")
            const res = (eval(numbers[0].replaceAll("−", "-")) / 100) * numbers[1]
            display.textContent = res
        } else {
            display.textContent = eval(display.textContent.replaceAll("−", "-").replaceAll("÷", "/").replaceAll("×", "*"))
        }
    } else if (value === 'AC') {
        display.textContent = 0
    } else if (value === '+/-') {
        display.textContent *= -1
    } else {
        if (display.textContent != 0 || value === ".") {
            display.textContent += value
        } else if (display.textContent.includes(".")) {
            display.textContent += value
        } else{
            display.textContent = value
        }
    }
}
// Vsem priet//
buttons.forEach(button => {
    button.addEventListener('click', handleButton)
})