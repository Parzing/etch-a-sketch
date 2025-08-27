const CONTAINER_EDGE_MARGIN = 60;
const DEFAULT_GRID_WIDTH = 20;
const DEFAULT_GRID_HEIGHT = 16;
const DEFAULT_SQUARE_SIZE = 20;
const DEFAULT_CONTAINER_WIDTH = DEFAULT_GRID_WIDTH * DEFAULT_SQUARE_SIZE;
const DEFAULT_CONTAINER_HEIGHT = DEFAULT_GRID_HEIGHT * DEFAULT_SQUARE_SIZE;

var container = document.getElementById("container");
var containerEdge = document.getElementById("container-edge");
var gridHeight = DEFAULT_GRID_HEIGHT;
var gridWidth = DEFAULT_GRID_WIDTH;
var containerHeight = DEFAULT_CONTAINER_HEIGHT;
var containerWidth = DEFAULT_CONTAINER_WIDTH;
var gridArray = new Array();

generateContainer();
generateGrid();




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
    square.style.width = (DEFAULT_SQUARE_SIZE-1) + 'px';
    square.style.height = (DEFAULT_SQUARE_SIZE-1) + 'px';
    
    square.style.borderBottom = "1px solid #0f172a";
    square.style.borderRight = "1px solid #0f172a";
    
    square.onclick = function() {squareFunction(square)};
    gridArray.push(square);
    container.appendChild(square);
}

function squareFunction(square) {
    square.style.backgroundColor = "blue";
}

// Generates the container with appropriate sizing
function generateContainer() {
    container.style.height = containerHeight + 'px';
    container.style.width  = containerWidth  + 'px';
    containerEdge.style.height = (containerHeight + CONTAINER_EDGE_MARGIN) + 'px';
    containerEdge.style.width = (containerWidth + CONTAINER_EDGE_MARGIN) + 'px';
}
