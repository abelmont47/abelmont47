export default class Circle{
    constructor() {
     this.color = "pink";
     this.fill= false;
     this.stroke = "pink";
     this.radio = 10;
     this.x = 50;
     this.y = 40;
     this.speed = 1;
     this.directionX = Math.random() * 2 - 1;
     this.directionY = Math.random() * 2 - 1;
     this.alpha = 255;

    }
    resize() {
        this.radio = Math.random() * 40 + 10;
        
    }

move(p) {
  this.x += this.speed * this.directionX;
  this.y += this.speed * this.directionY;

  const radius = this.radio / 2;
  if (this.x - radius > p.width || this.y - radius > p.height) {
    this.x = radius;
    this.y = -radius;
  }
}

    draw(p) {
      this.move(p);
      if (this.fill) { p.fill(this.fill);
      } else { p.noFill(); }
      if (this.stroke) { p.stroke(this.stroke); }
      else { p.noStroke(); }
       p.strokeWeight(this.strokeWeight || 1);
       p.circle(this.x, this.y, this.radio);
      }
    
    }
