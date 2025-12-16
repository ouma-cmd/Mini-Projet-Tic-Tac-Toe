const btn = document.querySelectorAll(".btn");
const resetBtn = document.querySelector(".reset");

let p1 = []; // o , 1 , 2
let p2 = [];

const arr = [
  [0, 1, 2],
  [0, 4, 8],
  [0, 3, 6],
  [3, 4, 5],
  [6, 7, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
];

function reset() {
  btn.forEach((el) => {
    el.textContent = "";

    el.disabled = false;

    btn.disabled=false;

    el.classList.remove("green");
    el.classList.remove("red");
    el.classList.remove("green2");
    el.classList.remove("red2");

    p1 = [];
    p2 = [];
  });
}

document.querySelector(".start").addEventListener("click", () => {
  btn.forEach((el) => (el.textContent = ""));
  document.querySelector(".brr").style.display = "none";

  reset();
  document.querySelector(".start").textContent = "recommancer";
   
});

let tourn = true;

btn.forEach((element, ndx) =>
  element.addEventListener("click", () => {
    if (tourn) {
      element.textContent = "X";
      //   tourn = !tourn;
      element.classList.remove("red2");
      element.classList.remove("green2");
      element.classList.add("red");
      element.disabled = true;
      p1.push(ndx);
      if (checkWinner(p1)) {
        alert("player one won");
        btn.forEach((el)=>el.disabled=true)
        
        return;
      }
    } else {
      element.textContent = "O";
      //   tourn = !tourn;
      element.classList.remove("red2");
      element.classList.remove("green2");
      element.classList.add("green");
      element.disabled = true;
      p2.push(ndx);
      if (checkWinner(p2)) {
        alert("player two won");
        btn.forEach((el)=>el.disabled=true)
        return;
      }
    }
    tourn = !tourn;

    if (p1.length + p2.length === 9) {
      alert("ta3adol 🤜🤛");
    }
  })
);

function checkWinner(p) {
  console.log(p1);
  console.log(p2);
  return arr.some((el) => el.every((index) => p.includes(index)));
}















// const numbers = [3, 3, 3];

// console.log(numbers.every((el) => el == 3));

// some ---> wach at least one element li kaysawi dak condition ;
// every ---> wach ga3 elements kaytwfer fehom dak conditions
