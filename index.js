const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const p = document.querySelector('p');
const Mousemove = document.querySelector(".mousemove");


if (!btn1 || !btn2 || !p) {
  console.error('Ein benötigtes Element fehlt im HTML!');
} else {
  function setActiveAnswer(activeClass, inactiveClass) {
    p.classList.add(activeClass);
    p.classList.remove(inactiveClass);
  }

  btn1.addEventListener('click', () => setActiveAnswer('antwort', 'antwort2'));
  btn2.addEventListener('click', () => setActiveAnswer('antwort2', 'antwort'));
}
window.addEventListener("mousemove", (e) => {
    Mousemove.style.left = e.pageX + "px";
    Mousemove.style.top = e.pageY + "px";

});