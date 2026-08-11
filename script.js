let parent = document.querySelector(".parent");
let child = document.querySelectorAll(".images");

child.forEach((element,index) => {
    let x= index%4;
    let y= Math.floor(index/4);

    element.style.backgroundPosition=`${-x * 100}px ${-y * 150}px`
});

parent.addEventListener("mouseenter", () => {
  child.forEach((elem) => {

    let rotate = Math.floor(Math.random() * 101) - 50;
    let x = Math.floor(Math.random() * 81) - 10;
    let y = Math.floor(Math.random() * 81) - 40;

    elem.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg)`;
  });
});
parent.addEventListener("mouseleave", () => {
  child.forEach((elem) => {
    elem.style.rotate = "";
    elem.style.transform = "";
  });
});
