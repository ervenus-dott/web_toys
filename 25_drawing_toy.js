const canvas = document.getElementById('draw-zone');
const context = canvas.getContext('2d');
const tau = Math.PI * 2;

const drawCircle = (x, y, radius, color) => {
    context.beginPath();
    context.arc(x, y, radius, 0, tau);
    context.fillStyle = color;
    context.fill();
};

const RectangularClear = (transparency, color) => {
    context.beginPath(); // Start a new path
    context.rect(0, 0, 500, 500); // Add a rectangle to the current path
    context.fillStyle = `rgba(${color[0]} ${color[1]} ${color[2]} / ${transparency}%)`;
    context.fill(); // Render the path};
}

var angleMove = function (angle, startX, startY, travelLength) {
    var startX = startX + Math.cos(Math.PI * angle / 180) * travelLength;
    var startY = startY + Math.sin(Math.PI * angle / 180) * travelLength;
};

let circlePosition = [250, 250];
let distanceTraveled = [1];
let color = [2, 2, 2];
let transparency = 10;
const loop = () => {
    const moveAmountX = (Math.random() * 8) - 4;
    const moveAmountY = (Math.random() * 8) - 4;
    requestAnimationFrame(loop);
    context.save();
    drawCircle(circlePosition[0], circlePosition[1], 10, 'blue');
    RectangularClear(transparency, color)    
    if (circlePosition[0] < 0) {circlePosition = Math.random * 500}
    if (circlePosition[1] < 0) {circlePosition = Math.random * 500}
    circlePosition[0] = (circlePosition[0] + moveAmountX) % 500;
    circlePosition[1] = (circlePosition[1] + moveAmountY) % 500;
    context.restore();
};
requestAnimationFrame(loop);
