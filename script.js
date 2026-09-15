
//Function that finds the amount of boxes in grid
function createBoxList() {
    const grid = document.querySelector('grid');
    const boxCount = grid.children.length;
    console.log(boxCount);
    return boxCount;
};

const boxCount = createBoxList();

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
console.log(boxList);

function addValueTwo(boxList, boxCount) {
    const grid = document.querySelector('grid');
    const gridList = boxList;
    const valueGridList = [];
    console.log(gridList);
    for (let i = 0; i < boxCount; i++) {
        valueGridList.push(0);
    }
    console.log(valueGridList);

    randomValue1 = Math.floor(Math.random() * (boxCount+1));
    console.log(randomValue1);
    randomValue2 = Math.floor(Math.random() * (boxCount+1));
    console.log(randomValue2);

    valueGridList[randomValue1 - 1] = 2; 
    valueGridList[randomValue2 - 1] = 2;
    console.log(valueGridList);

    grid.children[randomValue1 - 1].textContent = 2;
    grid.children[randomValue2 - 1].textContent = 2;

    return valueGridList;
};

const valueGridList = addValueTwo(boxList, boxCount);


document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowUp' || event.key === "w") {
        console.log('Up arrow pressed');
        
        const valueGridList = addValueTwo(boxList, boxCount);
    }
});