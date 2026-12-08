import Circle from "./js/componets/Circle.js";

const CIRCLE = new Circle();
CIRCLE.stroke = "purple";
CIRCLE.radio = 10; 
CIRCLE.speed = Math.random() * 3 + 4;
CIRCLE.directionX = 1;
CIRCLE.directionY = 1;

const CIRCLE_2 = new Circle();
CIRCLE_2.radio = 20;
CIRCLE_2.speed = Math.random() * 3 + 4;
CIRCLE_2.directionX = 1;
CIRCLE_2.directionY = 1;

 new p5((p) => {
    p.setup = () => {
        p.createCanvas(p.windowWidth, p.windowHeight);
        CIRCLE.x = CIRCLE.radio / 2;
        CIRCLE.y = CIRCLE.radio / 2 - Math.random() * 100;
        CIRCLE_2.x = CIRCLE_2.radio / 2;
        CIRCLE_2.y = CIRCLE_2.radio / 2 - 250 - Math.random() * 100;
    };
    p.draw = () => {
        p.background(0);
        CIRCLE.draw(p);
        CIRCLE_2.draw(p);
    };
});
