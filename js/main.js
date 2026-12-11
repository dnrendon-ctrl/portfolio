const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(pointer: fine)").matches;

const greets = [...document.querySelectorAll(".greet")];
if (greets.length && !reduce) {
  let index = 0;
  const stage = document.querySelector(".greets");
  let timer = setInterval(cycle, 1700);
  function cycle() {
    greets[index].classList.remove("is-on");
    index = (index + 1) % greets.length;
    greets[index].classList.add("is-on");
  }
  if (stage) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!timer) timer = setInterval(cycle, 1700);
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }, { threshold: 0.2 });
    observer.observe(stage);
  }
} else if (greets.length && reduce) {
  greets.forEach((el) => el.classList.remove("is-on"));
  greets[greets.length - 1].classList.add("is-on");
}

if (document.body.classList.contains("home")) {
  const onScroll = () => {
    document.body.classList.toggle("scrolled", window.scrollY > window.innerHeight * 0.72);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

if (fine && !reduce) {
  const dot = document.querySelector(".cursor");
  if (dot) {
    document.body.classList.add("has-cursor");
    let x = -40;
    let y = -40;
    let scale = 1;
    const draw = () => {
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
    };
    window.addEventListener("pointermove", (event) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target.closest("a, button");
      scale = target ? 2.1 : 1;
      draw();
    });
    window.addEventListener("pointerleave", () => {
      x = -40;
      y = -40;
      draw();
    });
    draw();
  }
}
