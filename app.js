
let minutes = 0
let seconds = 0
let miliseconds = 0

let min = document.getElementById("min")
let sec = document.getElementById("sec")
let mili = document.getElementById("mili")

let renderTime = ()=>{
    min.innerHTML = minutes
    sec.innerHTML = seconds
    mili.innerHTML = miliseconds
}

renderTime()

let timer = ()=>{
    miliseconds++
    if(miliseconds === 100){
        miliseconds = 0
        seconds++
        if(seconds === 60){
            seconds = 0
            minutes++
        }
    }
    renderTime()
}

let interval;

let start = ()=>{
    interval = setInterval(()=>{
        timer()
    },10)
}

let pause = ()=>{
    clearInterval(interval)
}

let reset = ()=>{
    minutes = 0
    seconds = 0
    miliseconds = 0
    pause()
    renderTime()
}