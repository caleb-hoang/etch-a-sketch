const container = document.querySelector("#container")


let size = 10000 // Space taken up by all squares; default is 10000x10000px.
let numBoxes = 16 // Number of boxes per row/column; default is 16.

function generateBoxes() {
    console.log("Generating boxes!")
    for (let i = 0; i < numBoxes; i++) {
        // create row of boxes
        const row = document.createElement('div')
        row.classList.add('row')
        for (let j = 0; j < numBoxes; j++) {
            const box = document.createElement('div')
            box.classList.add('sketchBox')
            box.addEventListener("mouseenter", (event) => {
                box.style.backgroundColor="black"})
            row.appendChild(box)
        }
        container.appendChild(row)
    }
}
generateBoxes()