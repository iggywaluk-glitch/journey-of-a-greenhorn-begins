let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Please. Stay a while, ${storedName}.`;
}

const myImage = document.querySelector("img");

myButton.addEventListener("click", () => {
  setUserName();
});

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/for-first-website-test.png") {
    myImage.setAttribute("src", "images/Elmo-my-king.png");
  } else {
    myImage.setAttribute("src", "images/for-first-website-test.png");
  }
});
