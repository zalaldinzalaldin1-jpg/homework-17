const minus = document.querySelector("#minus");
const reset = document.querySelector("#reset");
const plus = document.querySelector("#plus");
const chiqar = document.querySelector("#counter");
let son = 0;

chiqar.textContent = son;

minus.addEventListener("click", (e) => {
    e.preventDefault();
    son -= 1;
    chiqar.textContent = son;
});

reset.addEventListener("click", (e) => {
    e.preventDefault();
    son = 0;
    chiqar.textContent = son;
});

plus.addEventListener("click", (e) => {
    e.preventDefault();
    son += 1;
    chiqar.textContent = son;
});

