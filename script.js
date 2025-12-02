const container = document.querySelector("#container")


let pixels = 1000 // Space taken up by all squares; default is 10000x10000px.
let numBoxes = 1 // Number of boxes per row/column; default is 16.

function generateBoxes(boxCount, pixelCount) {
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

generateBoxes(numBoxes, pixels) // Generate default 16 x 16 grid