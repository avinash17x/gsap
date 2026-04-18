// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

document.addEventListener("DOMContentLoaded",(event)=>{
    gsap.registerPlugin(scrollTrigger)

    
})

// gsap.to(".box",{

//     scrollTrigger:{
//         trigger:".view",
//         scroller:"body",
//         markers:true,
//         start: "top 30%",
//         ease:"Power1.easeInOut",
//         scrub:2,
//         toggleActions:"play pause resume reset",

        
//     },
//     x:500,
//     duration:2,
// })

let tl = gsap.timeline({
    paused:true,
    defaults:{
        ease:"Power1.easeInOut",
    },
    scrollTrigger:{
        trigger:".box",
        start:"top center",
        end:"bottom top",
        toggleActions:"play pause resume reset",
        markers:true,      
        scrub:true,
        pin:true
    },
})

tl.to(".box",{
    rotation:90,
    x:300,
    duration:2
})
tl.to(".box",{
    rotation:180,
    y:100,
    duration:1
})
tl.to(".box",{
    rotation:90,
    x:0,
    duration:2
})
tl.to(".box",{
    rotate:0,
    y:0,
    duration:1
})