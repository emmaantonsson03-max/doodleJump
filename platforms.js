export default class Platforms {
  constructor() {
    //the array that stores the platforms in use :)
    this.platforms = [];
  }

  makePlatform(y) {
    // create and returns a platform with random x position and fixed other
    let platform = {
      x: random(0, 220),
      y: y,
      w: 80,
      h: 15,
      // assigns a platform its role at random
      type: random(["normal", "moving", "breaking"]),
    };

    // sets the moving platform speed to 1
    if (platform.type === "moving") {
      platform.speed = 1;
      // sets the breaking platform height to 7 (make it thiner)
    }
    // sets so that breaking latforms are thiner
    if (platform.type === "breaking") {
      platform.h = 7;
    }
    //returns the platfor so it can be accesd later in the code.
    return platform;
  }

  //creates the first six evenly spaced platforms and pushes then in the aray for the start of the game.
  setup() {
    for (let i = 0; i < 6; i++) {
      this.platforms.push(this.makePlatform(i * 80));
    }
  }

  //this resets the platforms for next game with the help of main.js and calls for six new platforms to be made.
  reset() {
    this.platforms = [];
    this.setup();
  }

  //this is the tells the platforms how to update and what to do when updated.
  UpdatePlatform(platform) {
    if (platform.type === "moving") {
      platform.x += platform.speed;

      if (platform.x < 0 || platform.x > width - platform.w) {
        platform.speed *= -1;
      }
    }
    if (platform.Broken) {
      platform.y += 8;
    }
  }

  //this draws the platforms with given dimentions.
  DrawPlatform(platform) {
    push();
    noStroke();

    let x = platform.x;
    let y = platform.y;
    let w = platform.w;
    let h = platform.h;

    if (platform.type === "normal") {
      // dirt with a grass top
      fill(150, 100, 60);
      rect(x, y, w, h, 4);
      fill(90, 180, 70);
      rect(x, y, w, 5, 4, 4, 0, 0);
    } else if (platform.type === "moving") {
      // blue with arrows at both ends
      fill(70, 130, 220);
      rect(x, y, w, h, 4);
      fill(255);
      triangle(x + 8, y + h / 2, x + 15, y + 3, x + 15, y + h - 3);
      triangle(x + w - 8, y + h / 2, x + w - 15, y + 3, x + w - 15, y + h - 3);
    } else if (platform.type === "breaking") {
      // sandy and cracked
      fill(200, 160, 110);
      rect(x, y, w, h, 2);
      stroke(120, 80, 40);
      strokeWeight(1.5);
      line(x + 25, y, x + 30, y + h / 2);
      line(x + 30, y + h / 2, x + 26, y + h);
      line(x + 55, y, x + 50, y + h / 2);
      line(x + 50, y + h / 2, x + 54, y + h);
    }

    pop();
  }

  //filters out and removed pplatforms with y < 500, creates new aray, replacing the old one.
  RemoveFallenPlatform() {
    this.platforms = this.platforms.filter(function (platform) {
      return platform.y < height;
    });
  }
  //creates new platforms when < 6, finds smales y platform and creates a new one 80 pixels above it.
  SpawnNewPlatform() {
    while (this.platforms.length < 6) {
      let highestY = Math.min(...this.platforms.map((platform) => platform.y));

      let newY = highestY - 80;
      this.platforms.push(this.makePlatform(newY));
    }
  }

  //draws and updates everything acording to code above.
  update() {
    this.RemoveFallenPlatform();
    this.SpawnNewPlatform();
    for (let platform of this.platforms) {
      this.UpdatePlatform(platform);
    }
  }

  draw() {
    for (let platform of this.platforms) {
      this.DrawPlatform(platform);
    }
  }

  //this is the together with main.js creates the "camera folow" effect, it lowers the platforms at the same pace caracter moves up.
  movePlatforms(amount) {
    for (let platform of this.platforms) {
      platform.y += amount;
    }
  }
}
