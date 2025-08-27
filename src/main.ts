import "./style.css";
import { getData } from "./request";
import { updateMainUI } from "./updateUI";

const form = document.querySelector("form")!;
const input = document.querySelector("input")!;

getData("https://api.github.com/users/javohirboyturgunboyev")
  .then((data) => {
    if (data) updateMainUI(data);
  })
  .catch((error) => {
    console.log(error);
  });

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = input.value.trim();

  if (username === "") {
    console.log("Inputga Isim kiriting!!!");
    return;
  }

  const data = await getData(`https://api.github.com/users/${username}`);
  if (data) {
    updateMainUI(data);
  } else {
    console.log("Hech Kim Topilmadi :(");
  }

  input.value = "";
});


const toggleBtn = document.querySelector(".theme-toggle") as HTMLButtonElement;
const toggleText = toggleBtn.querySelector("span") as HTMLSpanElement;
const toggleIcon = toggleBtn.querySelector("img") as HTMLImageElement;
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    toggleText.textContent = "Light☀️";
    toggleIcon.src =  "./sun.svg" ; 
  } else {
    toggleText.textContent = "Dark🌕";
    toggleIcon.src = "./moon.svg"; 
  }
});
