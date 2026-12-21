// function add(x, y) {
//     const ans = x + y;
//     return ans;
// }

// function mul(x, y) {
//     const ans = x * y;
//     return ans;
// }

// function calculate(a, b, cb) {
//     if (a>0 && b>0) {
//         const res = cb(a, b);
//         console.log(res);
//     } else {
//         console.log("Error....")
//     }
// }

// const m = 10;
// const n = 20;

// calculate(m, n, add);
// calculate(m, n, mul);

// console.log("End")


//?≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠

// console.log("Start")

// function show(){
//     console.log("hi")
// }

// setTimeout(show,5000)

// console.log("End")

//?≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠


// function helper(){
//     const timeElement = document.getElementById("time");

//     const oldValue = timeElement.innerText;

//     const newValue = Number(oldValue) + 1;

//     timeElement.innerText = newValue;
// }

// function handleStart(){
//     setInterval(helper , 1000)
// }

//?≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠


// let seconds = 1;
// let id = null;

// function displayTime(){
//     const timeElement = document.getElementById("time");
//     timeElement.innerText = seconds;
//     seconds += 1;
// }

// function handleStart(){
//     //! displayTime(seconds);
//     id = setInterval(displayTime , 1000); 
// }

// function handleStop(){
//     clearInterval(id);
// }

//?≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠


// function show(txt){
//     console.log("––––––" , txt);
// }

// setTimeout(function temp(){
//     show("hello");
// } , 10000)

//?≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠≠


