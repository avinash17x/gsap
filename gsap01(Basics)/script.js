gsap.to("#box1",{ // to : Initial to final posotion
    x: 1000, // move 1000 pixels to the right
    duration: 2, // animation duration in seconds
    delay: 1, // delay before the animation starts in seconds
    rotate: 360,
    backgroundColor: "yellow",
    borderRadius: "50%",
    scale: 1.5,
})
// gsap.from("#box2",{ // from : final to Initial position
//     x: 500,
//     y: 500,
//     duration: 2,
//     delay: 1,
//     rotate: 360,
//     backgroundColor: "pink",
//     borderRadius: "50%",
// })

gsap.to("#box2",{
    x:1000,
    duration: 2,
    delay: 1,
    rotate: 360,
    repeat: -1, // repeat the animation indefinitely
    yoyo: true, // reverse the animation on every alternate repeat
})

// gsap.from("h1",{
//     opacity: 0,
//     duration: 1,
//     y:30,
//     delay: 1,
//     stagger:0.3, // delay between each element animation
// })

var tl = gsap.timeline() // timeline : to create a sequence of animations

tl.to("#box3", {
    x: 1000,
    duration: 2,
    delay: 1,
    rotate: 360,
})
tl.to("#box4", {
    x: 1000,
    duration: 2,
    delay: 1,
    rotate: 360,
})
tl.to("#box5", {
    x: 1000,
    duration: 2,
    delay: 1,
    rotate: 360,
})

var tl2 = gsap.timeline()

tl2.from("h2",{
    opacity: 0,
    duration: 1,
    y:-20,
    delay: 1,
})
tl2.from("h4", {
    opacity: 0,
    duration: 1,
    y:-20,
    stagger: 0.2,
})
tl2.from("#content h1", {
    opacity: 0,
    duration: 1,
    y:-20,
    scale: 0.2,
})

