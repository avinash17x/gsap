// Initialize Lenis
const lenis = new Lenis({
    duration: 2.2
});

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

var main = document.querySelector("#main")
var cursor = document.querySelector("#cursor")
var imageDiv = document.querySelector("#image")
var navIcon = document.querySelector("#nav i")
var fullIcon = document.querySelector("#full i")

gsap.to("#page2 h1", {
    transform: "translateX(-130%)",
    scrollTrigger: {
        trigger: "#page2",
        scroller: "body",
        start: "top 0%",
        end: "top -150%",
        scrub: 2,
        pin: true,
    }
})

main.addEventListener("mousemove", function (dets) {
    gsap.to(cursor, {
        x: dets.x,
        y: dets.y,
        duration: 0.5,
        ease: "back.out",
        backgroundColor: "#ffffff8a",

    })
})

imageDiv.addEventListener("mouseenter", function () {
    cursor.innerHTML = "View"
    gsap.to(cursor, {
        scale: 4,
    })
})

imageDiv.addEventListener("mouseleave", function () {
    cursor.innerHTML = ""
    gsap.to(cursor, {
        scale: 1,
    })
})

var tl = gsap.timeline()
tl.to("#full", {
    right: 0,
    duration: 0.5,
})
tl.from("#full h3", {
    x: 150,
    duration: 0.5,
    stagger: 0.1,
    opacity: 0,
})
tl.from("#full h4", {
    x: 150,
    duration: 0.5,
    stagger: 0.2,
    opacity: 0,
})
tl.from("#full i", {
    opacity: 0,
})
tl.pause()

navIcon.addEventListener("click", function () {
    tl.play()
})
fullIcon.addEventListener("click", function () {
    tl.reverse()
})

function splittingText() {
    var h3 = document.querySelector("#page3 h3")
    var h3Text = h3.textContent

    var splittedText = h3Text.split(" ")
    var halfValue = splittedText.length/2

    var clutter = ""

    splittedText.forEach(function (elem,idx) {
        if(idx < halfValue){
            clutter += `<span class='a'>${elem}</span>` + " "
        }
        else{
            clutter += `<span class='b'>${elem}</span>` + " "
        }
    })
    h3.innerHTML = clutter
    
}
splittingText()

gsap.from(".a", {
    y: 80,
    duration: 0.6,
    opacity: 0,
    stagger: 0.15,
    scrollTrigger:{
        trigger: "#page3",
        scroller: "body",
        start: "top 80%",
        end: "top 20%",
        scrub: 2
    }
})
gsap.from(".b", {
    y: 80,
    duration: 0.6,
    opacity: 0,
    stagger: -0.15,
    scrollTrigger:{
        trigger: "#page3",
        scroller: "body",
        start: "top 80%",
        end: "top 20%",
        scrub: 2
    }
})