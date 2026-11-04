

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
    return boxCount;
};


//function that creates a list based off # of children
function addListValue(value) {
    const gridList = [];
    const grid = document.querySelector('grid');
    for (let i = 0; i < value; i++) {
        gridList.push((i + 1));
    }
    return gridList;
};


function createValueGridList(boxList, boxCount) {
    const grid = document.querySelector('grid');
    const gridList = boxList;
    let valueGridList = [];
    for (let i = 0; i < boxCount; i++) {
        valueGridList.push(0);
    }

    return valueGridList;
};


// Looks for empty box and adds a value of 2 to it.
function addNewNode(valueGridList) {
    const grid = document.querySelector('grid');
        randomValue1 = Math.floor(Math.random() * (boxCount)) + 1;
        console.log("Adding New Value box: " + (randomValue1));
        while (valueGridList[randomValue1 - 1] !== 0) {
            randomValue1 = Math.floor(Math.random() * (boxCount)) + 1;
        };
        valueGridList[randomValue1 - 1] = 2;
        console.log('New Value box: ' + (randomValue1));
        for (let i = 0; i < valueGridList.length; i++) {
        
    };
    return valueGridList;
};

function checkValuesUp(i, filledNodes) {
    if ((filledNodes[i] > 3 && filledNodes[i] < boxCount) && valueGridList[filledNodes[i] - 4] === 0) {
        valueGridList[filledNodes[i] - 4] = valueGridList[filledNodes[i]];
        valueGridList[filledNodes[i]] = 0;
        filledNodes[i] = filledNodes[i] - 4;
    }
};

function combineValuesUp(filledNodeValue, i, filledNodes) {
    if (valueGridList[filledNodeValue] === valueGridList[filledNodeValue - 4]) {
        valueGridList[filledNodeValue - 4] = valueGridList[filledNodeValue] * 2;
        valueGridList[filledNodeValue] = 0;
        for (let j = 0; j < 4; j++) {
            checkValuesUp(i, filledNodes);
        }
    }
}

function shiftValuesUp() {
    const currentValueGridList = [...valueGridList];
    let { emptyNodes, filledNodes } = getNodes(valueGridList);
    console.log("Filled Nodes: " + filledNodes);
    for (let i = 0; (i < filledNodes.length); i++) {
        for (let j = 0; j < 4; j++) {
            checkValuesUp(i, filledNodes);
        }
        combineValuesUp(filledNodes[i], i, filledNodes);

    }
    if (JSON.stringify(currentValueGridList) !== JSON.stringify(valueGridList)) {
        addNewNode(valueGridList);
    }
    displayValues(valueGridList);

};

function checkValuesDown(i, filledNodes) {
    if ((filledNodes[filledNodes.length - (15-i+1)] < 12 && valueGridList[filledNodes[filledNodes.length - (15-i+1)] + 4] === 0)) {
        valueGridList[filledNodes[filledNodes.length - (15-i+1)] + 4] = valueGridList[filledNodes[filledNodes.length - (15-i+1)]];
        valueGridList[filledNodes[filledNodes.length - (15-i+1)]] = 0;
        filledNodes[filledNodes.length - (15-i+1)] = filledNodes[filledNodes.length - (15-i+1)] + 4;
    }
};

function combineValuesDown(filledNodeValue, i, filledNodes) {
    if (valueGridList[filledNodeValue] === valueGridList[filledNodeValue + 4]) {
        valueGridList[filledNodeValue + 4] = valueGridList[filledNodeValue] * 2;
        valueGridList[filledNodeValue] = 0;
        for (let j = 0; j < 4; j++) {
            checkValuesDown(i, filledNodes);
        }
    }
};

function shiftValuesDown() {
    const currentValueGridList = [...valueGridList];
    let { emptyNodes, filledNodes } = getNodes(valueGridList);
    for (let i = boxCount - 1; (15 - i < filledNodes.length); i--) {
        for (let j = 0; j < 4; j++) {
            checkValuesDown(i, filledNodes);
        }
        combineValuesDown(filledNodes[filledNodes.length - (15 - i + 1)], i, filledNodes);

    }
    if (JSON.stringify(currentValueGridList) !== JSON.stringify(valueGridList)) {
        addNewNode(valueGridList);
    }
    displayValues(valueGridList);
};

function checkValuesRight(i, filledNodes) {
    if ((((filledNodes[filledNodes.length - (15 - i + 1)] !== 3 && filledNodes[filledNodes.length - (15 - i + 1)] !== 7) && filledNodes[filledNodes.length - (15 - i + 1)] !== 11) && filledNodes[filledNodes.length - (15 - i + 1)] !== 15) && valueGridList[filledNodes[filledNodes.length - (15 - i + 1)] + 1] === 0) {
        valueGridList[filledNodes[filledNodes.length - (15 - i + 1)] + 1] = valueGridList[filledNodes[filledNodes.length - (15 - i + 1)]];
        valueGridList[filledNodes[filledNodes.length - (15 - i + 1)]] = 0;
        filledNodes[filledNodes.length - (15 - i + 1)] = filledNodes[filledNodes.length - (15 - i + 1)] + 1;
    }
};

function combineValuesRight(filledNodeValue, i, filledNodes) {
    if (valueGridList[filledNodeValue] === valueGridList[filledNodeValue + 1]) {
        valueGridList[filledNodeValue + 1] = valueGridList[filledNodeValue] * 2;
        valueGridList[filledNodeValue] = 0;
        for (let j = 0; j < 4; j++) {
            checkValuesRight(i, filledNodes)
        }
    }
}

function shiftValuesRight() {
    const currentValueGridList = [...valueGridList];
    let { emptyNodes, filledNodes } = getNodes(valueGridList);
    for (let i = boxCount - 1; (15 - i < filledNodes.length); i--) {

        for (let j = 0; j < 4; j++) {
            checkValuesRight(i, filledNodes);
        }

        combineValuesRight(filledNodes[filledNodes.length - (15 - i + 1)], i, filledNodes);

    }
    if (JSON.stringify(currentValueGridList) !== JSON.stringify(valueGridList)) {
        addNewNode(valueGridList);
    }
    displayValues(valueGridList);
};

function checkValuesLeft(i, filledNodes) {
    if ((((filledNodes[i] !== 0 && filledNodes[i] !== 4) && filledNodes[i] !== 8) && filledNodes[i] !== 12) && valueGridList[filledNodes[i] - 1] === 0) {
        valueGridList[filledNodes[i] - 1] = valueGridList[filledNodes[i]];
        valueGridList[filledNodes[i]] = 0;
        filledNodes[i] = filledNodes[i] - 1;
    }
};

function combineValuesLeft(filledNodeValue, i, filledNodes) {
    if (valueGridList[filledNodeValue] === valueGridList[filledNodeValue - 1]) {
        valueGridList[filledNodeValue - 1] = valueGridList[filledNodeValue] * 2;
        valueGridList[filledNodeValue] = 0;
        for (let j = 0; j < 4; j++) {
            checkValuesLeft(i, filledNodes);
        }
    }
}

function shiftValuesLeft() {
    const currentValueGridList = [...valueGridList];
    let { emptyNodes, filledNodes } = getNodes(valueGridList);
    for (let i = 0; i < (filledNodes.length + 1); i++) {

        for (let j = 0; j < 4; j++) {
            checkValuesLeft(i, filledNodes);
        }


        combineValuesLeft(filledNodes[i], i, filledNodes);
    }

    if (JSON.stringify(currentValueGridList) !== JSON.stringify(valueGridList)) {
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
        shiftValuesUp();
        addWidget(valueGridList);   


    } else if (event.key === 'ArrowDown' || event.key === 's') {
        shiftValuesDown();
        addWidget(valueGridList);

    } else if (event.key === 'ArrowLeft' || event.key === 'a') {
        shiftValuesLeft(); 
        addWidget(valueGridList);

    } else if (event.key === 'ArrowRight' || event.key === 'd') {
        shiftValuesRight();
        addWidget(valueGridList);
    } else if (event.key === 't') {
        console.log(valueGridList);


    };
};

document.addEventListener('keydown', (event) => {
    handleKeyPress(event, valueGridList);
});

// the STYLing stuff to make it look good

function addWidget(valueGridList) {
    const body = document.querySelector('body');
    const grid = document.querySelector('grid');
    
    let {emptyNodes, filledNodes} = getNodes(valueGridList);
    console.log(filledNodes);
    for (let i = 0; i < filledNodes.length; i++) {
        const widget = document.createElement('widget');
        newWidgetLocation = filledNodes[i];
        console.log("New Widget Location: " + newWidgetLocation);
        const rect = grid.children[newWidgetLocation].getBoundingClientRect();
        widget.style.left = `${rect.left}px`;
        widget.style.top = `${rect.top}px`;
        widget.textContent = valueGridList[newWidgetLocation];
        widget.style.display = 'grid';
        widget.style.placeItems = 'center';
        widget.className = 'widget-style';
        body.appendChild(widget);
        for (let j = 1; j <= (body.children.length); j++){
            if (body.children[j].className === 'widget-style'){
                body.children[j].textContent = valueGridList[newWidgetLocation];
                console.log("Widget Text Content: " + body.children[j].textContent);
            }
        }
    }
    previousWidgetLocation = newWidgetLocation;
    console.log("Previous Widget Location: " + previousWidgetLocation);

}


addWidget(valueGridList);