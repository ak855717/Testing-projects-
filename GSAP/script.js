function animationText() {
  var h1 = document.querySelector("h1");

  var h1Text = h1.textContent.split("");

  var h1HTML = "";

  h1Text.forEach(function (e) {
    h1HTML += `<span>${e}</span>`;
  });
  h1.innerHTML = h1HTML;

}

animationText();

gsap.from("h1 span", {
  duration: 1,
  opacity: 0,
  y: 50,
  stagger: 0.1
});

