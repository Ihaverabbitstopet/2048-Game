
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
        gridList.push(i+1);
        const box = {};
        let boxNumber = i + 1;
        box["box" + boxNumber] = document.querySelector('.grid :nth-child(' + boxNumber + ')');
    }
    return gridList;
    console.log(gridList);
    console.log(box)
}



const boxList = addListValue(boxCount);
console.log("reachme00");
console.log(boxList);