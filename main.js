'use strict'

document.querySelector("body").addEventListener("mousemove", eyeball)

function eyeball(event) {
    const eyes = document.querySelectorAll(".eyes")

    eyes.forEach(function (eye) {
        const rect = eye.getBoundingClientRect()

        let x = rect.left + (rect.width / 2)
        let y = rect.top + (rect.height / 2)

        let radian = Math.atan2(y - event.pageY, x - event.pageX)
        let rotation = (radian * (180 / Math.PI))

        eye.style.transform = `rotate(${rotation}deg)`
    })
}