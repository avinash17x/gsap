// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

function landingPageAnimation() {
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".wrapper",
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true
    },
  })
  tl.to(".image-container img, .intro", {
    scale: 1.4,
    z: 250,
    transformOrigin: "center center"
  })
  tl.from(".intro", {
    opacity: 0,
  })
  tl.to(".section.hero-section", {
    scale: 1.6,
    boxShadow: `10000px 0 0 0 rgba(0,0,0,0.5) inset`,
    transformOrigin: "center center",
  }, "<")
  tl.to(".image-container", {
    autoAlpha: 0,
  })
  tl.to([".section.hero-section", ".intro"], {
    height: 400,
  })
}
landingPageAnimation()

function section1Animation() {
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".section1 nav",
      start: "top 50%",
      scrub: true,
    },
  })
  tl.from("nav h1", {
    opacity: 0,
    stagger: 0.2
  })
  tl.from("nav h4", {
    opacity: 0,
    stagger: 0.2
  })
  tl.from("nav button", {
    opacity: 0,
    stagger: 0.2
  })
  tl.from(".center", {
    opacity: 0,
    duration:2,
    x:-100
  })
  
}
section1Animation()

function marqueeAnimation(){
gsap.to(".marquee-track", {
  x: "-50%",
  duration:2,
  ease: "none",
  scrollTrigger: {
    trigger: ".section1-bottom",
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  }
})
}
marqueeAnimation()

function section2Animation(){
  var tl = gsap.timeline({
    scrollTrigger:{
      target:".services",
      start:"top 20%",
      scrub:2
    },
  })
  tl.from(".services",{
    opacity:0,
    x:-300
  })

  var tl2 = gsap.timeline({
    scrollTrigger:{
      target:".container",
      start:"top 0",
      scrub:2
    },
  })
  tl2.from(".container .elem",{
    opacity:0,
    duration:0.2,
    x:-300,
  })
  
}
section2Animation()

