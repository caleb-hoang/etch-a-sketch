const container = document.querySelector("#container")
const btn = document.querySelector("button")

let pixels = 500 // Space taken up by all squares; default is 10000x10000px.
let numBoxes = 16 // Number of boxes per row/column; default is 16.

function generateBoxes() {
    console.log("Generating boxes!")

    // Calculate box size
    pxcount = pixels / numBoxes
    console.log("pixel count = " + pxcount)
    // Create boxes
    for (let i = 0; i < numBoxes; i++) {
        // create row of boxes
        const row = document.createElement('div')
        row.classList.add('row')
        for (let j = 0; j < numBoxes; j++) {
            const box = document.createElement('div')
            box.classList.add('sketchBox')
            box.addEventListener("mouseenter", (event) => {box.style.backgroundColor="black"})
            box.style.height = "" + pxcount + "px"
            box.style.width = "" + pxcount + "px"
            row.appendChild(box)
        }
        container.appendChild(row)
    }
}

btn.addEventListener("click", resize)

function resize(event) {
    let newVal = prompt("Pick new box dimensions")
    let newCount = parseInt(newVal)
    if(isNaN(newCount) || newCount < 1) {
        return;
    }
    numBoxes = Math.min(newCount, 100)

    // clear container, then redraw
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    generateBoxes()
}

generateBoxes() // Generate default 16 x 16 grid