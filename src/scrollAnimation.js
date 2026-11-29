export function initScrollAnimation() {
  if (typeof IntersectionObserver === "undefined") return;

  const elements = document.querySelectorAll(
    "#about > div, #skills > div, #projects > div, #contact > div"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("scroll-show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  elements.forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("scroll-hidden");
    observer.observe(element);
  });

  return () => {
    observer.disconnect();
    elements.forEach((element) => element.classList.remove("scroll-hidden", "scroll-show"));
  };
}
