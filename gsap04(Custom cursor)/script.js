var main = document.querySelector("#main")
var cursor = document.querySelector("#cursor")
var imageDiv = document.querySelector("#image")

gsap.to("#page2 h1", {
    transform: "translateX(-130%)",
    scrollTrigger: {
        trigger:"#page2",
        scroller: "body",
        start:"top 0%",
        end:"top -150%",
        scrub:2,
        pin:true,
    }
})

main.addEventListener("mousemove", function(dets){
    gsap.to(cursor, {
        x: dets.x,
        y: dets.y,
        duration: 0.5,
        ease: "back.out",
        backgroundColor: "#ffffff8a",
    
    })
})

imageDiv.addEventListener("mouseenter", function(){
    cursor.innerHTML = "View"
    gsap.to(cursor, {
        scale: 4,
    })
})

imageDiv.addEventListener("mouseleave", function(){
    cursor.innerHTML = ""
    gsap.to(cursor, {
        scale: 1,
    })
})
