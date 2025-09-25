let penBTN = document.getElementById('pen')
let eraserBTN = document.getElementById('rubber')
let currentTool = ""
let isDrawing = false

document.addEventListener('mousedown', () => isDrawing = true)
document.addEventListener('mouseup', () => isDrawing = false)

function changeCursor(){
        penBTN.addEventListener('click', function(){
        document.body.style.cursor = "url('pen2.png') 0 0, auto"
        currentTool = "Pencil"

        console.log(currentTool) // working
    })

    eraserBTN.addEventListener('click', function(){
        document.body.style.cursor = "url('eraser2.png') 0 0, auto"
        currentTool = "Rubber"
        console.log(currentTool) // working
    })
}

function draw(){

    let units = document.querySelectorAll('#unit')

    units.forEach(unit => {
        unit.addEventListener('mouseover', () => {
            if(isDrawing){
                unit.style.backgroundColor = currentTool === "Pencil" ? "black" : "#F6F6F6"
            }
        })
    })

}

changeCursor()
draw()
