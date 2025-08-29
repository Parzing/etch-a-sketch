const DEFAULT_GRID_SIDE = 16;
const container = document.getElementById("container");
var containerSize = DEFAULT_CONTAINER_SIZE;
var gridArray = new Array();

var clearButton = document.getElementById("clear");
clearButton.onclick = clearGrid;

var toggleGrid = document.getElementById("grid-lines");
toggleGrid.onclick = toggleOutline;

generateContainer();
reloadGrid();

function reloadGrid() {

}

function toggleOutline () {
    for (element in gridArray) {
        element.style.width = (DEFAULT_SQUARE_SIZE-1) + 'px';
        element.style.height = (DEFAULT_SQUARE_SIZE-1) + 'px';
        
        element.style.borderBottom = "1px solid #0f172a";
        element.style.borderRight = "1px solid #0f172a";
    }
}

function clearGrid () {
    gridArray.forEach(square => {square.style.backgroundColor = "white"});
}

// Generates the grid inside the container.
function generateGrid() {
    for(let i = 0; i < DEFAULT_GRID_WIDTH; i++) {
        for(let j = 0; j < DEFAULT_GRID_HEIGHT; j++){
            generateSquareInContainer();
        }
    }
}

// Helper function for generateGrid
function generateSquareInContainer() {
    let square = document.createElement("div");
    styleSquare(square);

    square.onclick = function() {squareFunction(square)};
    gridArray.push(square);
    container.appendChild(square);
}

function squareFunction(square) {
    square.style.backgroundColor = "blue";
}