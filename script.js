


const boxCount = createBoxList();
let loopTrue = true;

//Function that finds the amount of boxes in grid
function createBoxList() {
    const grid = document.querySelector('grid');
    const boxCount = grid.children.length;
    console.log(boxCount);
    return boxCount;
};

//function that creates a list based off # of children
function addListValue(value) {
    const gridList = [];
    const grid = document.querySelector('grid');
    for (let i = 0; i < value; i++) {
        gridList.push((i+1));
        // grid.children[i].textContent = (i+1);
        // console.log(grid.children[i]);
    }
    return gridList;
    console.log(gridList);
    console.log(box)
};

const boxList = addListValue(boxCount);


function createValueGridList(boxList, boxCount) {
    const grid = document.querySelector('grid');
    const gridList = boxList;
    let valueGridList = [];
    console.log(gridList);
    for (let i = 0; i < boxCount; i++) {
        valueGridList.push(0);
    }
    
    return valueGridList;
};

let zeroValueGridList = createValueGridList(boxList, boxCount); 

// Looks for empty box and adds a value of 2 to it.
function addValueTwo(valueGridList, arrowKey) {
    const grid = document.querySelector('grid');
    valueGridList = valueGridList;

    while (loopTrue == true) {
        randomValue1 = Math.floor(Math.random() * (boxCount)) + 1;
        console.log("randomValue1 = " + randomValue1);
        valueGridList[randomValue1 - 1] = 2;
        // if (valueGridList[randomValue1 - 1] === 0) {
        //     console.log("valueGridList[randomValue1 - 1] = " + valueGridList[randomValue1 - 1]);
        //     loopTrue = false;
        //     break;
        for (let i = 0; i < valueGridList.length; i++) {
            if (valueGridList[i] === 0) {
                loopTrue = true;
                break;
            } else {
                loopTrue = false;
            }
        }
        break;

        
    };
         

    

    console.log(valueGridList);
    grid.children[randomValue1 - 1].textContent = "2";

    return valueGridList;

    if (arrowKey === 'ArrowUp' || arrowKey === "w") {
        
        
    }
};

let valueGridList = addValueTwo(zeroValueGridList, 'ArrowUp');


function handleKeyPress(event, valueGridList) {
    if (event.key === 'ArrowUp' || event.key === 'w') {
        console.log('Up arrow or W key pressed');
        valueGridList = addValueTwo(valueGridList, 'ArrowUp');
       
    } else if (event.key === 'ArrowDown' || event.key === 's') {
        console.log('Down arrow or S key pressed');
        valueGridList = addValueTwo(valueGridList, 'ArrowDown');
      
    } else if (event.key === 'ArrowLeft' || event.key === 'a') {
        console.log('Left arrow or A key pressed');
        valueGridList = addValueTwo(valueGridList, 'ArrowLeft');
       
    } else if (event.key === 'ArrowRight' || event.key === 'd') {
        console.log('Right arrow or D key pressed');
        valueGridList = addValueTwo(valueGridList, 'ArrowRight');
       
    }
}

document.addEventListener('keydown', (event) => {
    handleKeyPress(event, valueGridList);
});