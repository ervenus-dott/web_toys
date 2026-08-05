const canvas = document.getElementById('draw-zone');
const context = canvas.getContext('2d');
const tau = Math.PI * 2;
const size = 500;

const drawCircle = (x, y, radius, color) => {
    context.beginPath();
    context.arc(x, y, radius, 0, tau);
    context.fillStyle = color;
    context.fill();
};

const RectangularClear = (transparency, color) => {
    context.beginPath(); // Start a new path
    context.rect(0, 0, size, size); // Add a rectangle to the current path
    context.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${transparency})`;
    context.fill(); // Render the path};
}

var angleMove = function (angle, startX, startY, travelLength) {
    var startX = startX + Math.cos(Math.PI * angle / 180) * travelLength;
    var startY = startY + Math.sin(Math.PI * angle / 180) * travelLength;
};
let circlePosition = [size/2, size/2];
let distanceTraveled = [1];
let color = [2, 2, 2];
let transparency = 0.01;
const moveAmountX = 2;
let moveAmountY = (Math.random() * 8) - 4;
const ballColors = '#FA7921,#FE9920,#B9A44C,#566E3D,#0C4767,#845ec2,#d65db1,#ff6f91,#ff9671,#ffc75f,#f9f871'.split(',')
const getRandomColorIndex = () => Math.floor(ballColors.length * Math.random()) 
let colorIndex = getRandomColorIndex();
const loop = () => {
    requestAnimationFrame(loop);
    context.save();
    drawCircle(circlePosition[0], circlePosition[1], 10, ballColors[colorIndex]);
    // RectangularClear(transparency, color)    
    if (circlePosition[0] > size) {
        circlePosition[0] = 0;
        moveAmountY = (Math.random() * 8) - 4;
        console.log('new value for moveAmountY is this', moveAmountY);
        colorIndex = getRandomColorIndex();
    }
    if (circlePosition[0] < 0) {
        circlePosition[0] = size
        colorIndex = getRandomColorIndex();
    }
    if (circlePosition[1] > size) {
        circlePosition[1] = 0
        colorIndex = getRandomColorIndex();
    }
    if (circlePosition[1] < 0) {
        circlePosition[1] = size
        colorIndex = getRandomColorIndex();
    }
    circlePosition[0] += moveAmountX;
    circlePosition[1] += moveAmountY;
    context.restore();
};
requestAnimationFrame(loop);
