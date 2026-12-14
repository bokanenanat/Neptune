

class features {
  constructor(context) {
    this.context = context;
    this.ctx = this.context.getContext('2d');
    
    this.size = Math.random()*2.8;
    this.x = Math.random()*this.context.width;
    this.y = Math.random()*this.context.height;
    this.speedX = Math.random()/3;
    this.speedY = Math.random()/3;
    this.opacity = Math.random();
  }
  draw() {
    this.ctx.beginPath();

    this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

    this.ctx.fillStyle = "#8822fa";
    this.ctx.fill();
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x > this.context.width || this.x < 0) {
      this.speedX *= -1;
    }
    if(this.y > this.context.height || this.y < 0) {
      this.speedY *= -1;
    }
  }
}
class Building {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = window.innerWidth;
this.canvas.height = window.innerHeight;
    this.atoms = [];
    for (let i = 0; i < 100; i++) {
    this.atoms.push(new features(this.canvas));
    }
    this.animate();
  }
  animate() {
  this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

  this.atoms.forEach((atom) => {
    atom.update();
    atom.draw();
  });
  requestAnimationFrame(()=>this.animate());
}
}

export default Building;
