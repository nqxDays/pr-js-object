let rect = {
    x: 0,
    y: 0,
    width: 10,
    height: 5
};


function printRectInfo(rect) {
    console.log(`Ліва верхня: (${rect.x}, ${rect.y})`);
    console.log(`Права верхня: (${rect.x + rect.width}, ${rect.y})`);
    console.log(`Ліва нижня: (${rect.x}, ${rect.y + rect.height})`);
    console.log(`Права нижня: (${rect.x + rect.width}, ${rect.y + rect.height})`);
    console.log("---------------");
}


function getWidth(rect) {
    return rect.width;
}


function getHeight(rect) {
    return rect.height;
}


function getArea(rect) {
    return rect.width * rect.height;
}


function getPerimeter(rect) {
    return 2 * (rect.width + rect.height);
}


function changeWidth(rect, delta) {
    rect.width += delta;
}


function changeHeight(rect, delta) {
    rect.height += delta;
}



function changeSize(rect, deltaW, deltaH) {
    rect.width += deltaW;
    rect.height += deltaH;
}



function moveX(rect, deltaX) {
    rect.x += deltaX;
}



function moveY(rect, deltaY) {
    rect.y += deltaY;
}

printRectInfo(rect);

console.log("Ширина:", getWidth(rect));
console.log("Висота:", getHeight(rect));
console.log("Площа:", getArea(rect));
console.log("Периметр:", getPerimeter(rect));

changeWidth(rect, 5);
changeHeight(rect, -2);
changeSize(rect, 3, 3);

moveX(rect, 10);
moveY(rect, 7);

printRectInfo(rect);
