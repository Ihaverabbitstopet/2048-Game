

// Global Variables
const boxCount = createBoxList();
const boxList = addListValue(boxCount);
let loopTrue = true;
let zeroValueGridList = createValueGridList(boxList, boxCount);
let valueGridList = addNewNode(zeroValueGridList);
displayValues(valueGridList);


//Function that finds the amount of boxes in grid
function createBoxList() {
    const grid = document.querySelector('grid');
    const boxCount = grid.children.length;
    // console.log(boxCount);
    return boxCount;
};


//function that creates a list based off # of children
function addListValue(value) {
    const gridList = [];
    const grid = document.querySelector('grid');
    for (let i = 0; i < value; i++) {
        gridList.push((i + 1));
        // grid.children[i].textContent = (i+1);
        // console.log(grid.children[i]);
    }
    return gridList;
    // console.log(gridList);
    // console.log(box)
};


function createValueGridList(boxList, boxCount) {
    const grid = document.querySelector('grid');
    const gridList = boxList;
    let valueGridList = [];
    // console.log(gridList);
    for (let i = 0; i < boxCount; i++) {
        valueGridList.push(0);
    }

    return valueGridList;
};


// Looks for empty box and adds a value of 2 to it.
function addNewNode(valueGridList) {
    const grid = document.querySelector('grid');
    // valueGridList = valueGridList;

    while (loopTrue == true) {
        randomValue1 = Math.floor(Math.random() * (boxCount)) + 1;

        while (valueGridList[randomValue1 - 1] !== 0) {
            randomValue1 = Math.floor(Math.random() * (boxCount)) + 1;
        };

        // console.log("randomValue1 = " + randomValue1);
        valueGridList[randomValue1 - 1] = 2;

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



    return valueGridList;

    // if (arrowKey === 'ArrowUp' || arrowKey === "w") {  
    //     shiftValuesUp();
    // }

};

function checkValuesUp(i, filledNodes) {
    if ((filledNodes[i] > 3 && filledNodes[i] < boxCount) && valueGridList[filledNodes[i] - 4] === 0) {
        valueGridList[filledNodes[i] - 4] = valueGridList[filledNodes[i]];
        valueGridList[filledNodes[i]] = 0;
        // console.log("gridList after: " + valueGridList);
        // console.log("filledNodes before: " + filledNodes[i])
        filledNodes[i] = filledNodes[i] - 4;
        // console.log("filledNodes after: " + filledNodes[i])
    }
};

function combineValues(filledNodeValue) {
    if (valueGridList[filledNodeValue] === valueGridList[filledNodeValue - 4]) {
        valueGridList[filledNodeValue - 4] = valueGridList[filledNodeValue] * 2;
        valueGridList[filledNodeValue] = 0;
    }
}

function shiftValuesUp() {
    const currentValueGridList = [...valueGridList];
    // console.log("currentValueGridList: " + valueGridList);
    let { emptyNodes, filledNodes } = getNodes(valueGridList);
    // console.log("emptyNodes: " + emptyNodes);
    // console.log("filledNodes: " + filledNodes);
    // console.log("filledNodes Length: " + filledNodes.length);
    // console.log("gridList before: " + valueGridList);

    for (let i = 0; i < filledNodes.length; i++) {

        for (let j = 0; j < 4; j++) {
            checkValuesUp(i, filledNodes)
            combineValues(filledNodes[i]);
        }


    }
    console.log("currentValueGridList: " + currentValueGridList);
    console.log("NewValueGridList: " + valueGridList);

    if (JSON.stringify(currentValueGridList) !== JSON.stringify(valueGridList)) {
        console.log("reachme 00")
        addNewNode(valueGridList);
    }
    displayValues(valueGridList);
    

};

function getNodes(valueGridList) {
    let emptyNodes = [];
    let filledNodes = [];


    for (let i = 0; i < boxCount; i++) {
        if (valueGridList[i] === 0) {
            emptyNodes.push(i);
        } else {
            filledNodes.push(i);
        };
    };


    return { emptyNodes, filledNodes };
}

function displayValues(valueGridList) {
    const grid = document.querySelector('grid');
    for (let i = 0; i < boxCount; i++) {
        grid.children[i].textContent = valueGridList[i];
        if (valueGridList[i] === 0) {
            grid.children[i].textContent = "";
        }
    }

};


function handleKeyPress(event, valueGridList) {
    if (event.key === 'ArrowUp' || event.key === 'w') {
        // console.log('Up arrow or W key pressed');
        // valueGridList = addNewNode(valueGridList);
        shiftValuesUp();


        // } else if (event.key === 'ArrowDown' || event.key === 's') {
        //     // console.log('Down arrow or S key pressed');
        //     valueGridList = addNewNode(valueGridList, 'ArrowDown');
        //     displayValues(valueGridList);

        // } else if (event.key === 'ArrowLeft' || event.key === 'a') {
        //     // console.log('Left arrow or A key pressed');
        //     valueGridList = addNewNode(valueGridList, 'ArrowLeft');
        //     displayValues(valueGridList);

        // } else if (event.key === 'ArrowRight' || event.key === 'd') {
        //     // console.log('Right arrow or D key pressed');
        //     valueGridList = addNewNode(valueGridList, 'ArrowRight');
        //     displayValues(valueGridList);

    }
}

document.addEventListener('keydown', (event) => {
    handleKeyPress(event, valueGridList);
});