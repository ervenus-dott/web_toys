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
const loop = () => {
    requestAnimationFrame(loop);
    context.save();
    drawCircle(circlePosition[0], circlePosition[1], 10, 'blue');
    RectangularClear(transparency, color)    
    if (circlePosition[0] > size) {
        circlePosition[0] = 0;
        moveAmountY = (Math.random() * 8) - 4;
    }
    if (circlePosition[0] < 0) {circlePosition[0] = size}
    if (circlePosition[1] > size) {circlePosition[1] = 0}
    if (circlePosition[1] < 0) {circlePosition[1] = size}
    circlePosition[0] = (circlePosition[0] + moveAmountX) % size;
    circlePosition[1] = (circlePosition[1] + moveAmountY) % size;
    context.restore();
};
requestAnimationFrame(loop);
