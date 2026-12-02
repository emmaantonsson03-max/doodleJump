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
    if (platform.type === "breaking") {
      platform.h = 7;
    }
    //returns the platfor so it can be accesd later in the code.
    return platform;
  }

  //creates the first five evenly spaced platforms and pushes then im the aray for the start of the game.
  setup() {
    for (let i = 0; i < 6; i++) {
      this.platforms.push(this.makePlatform(i * 80));
    }
  }

  //this resets the platforms for next game with the help of main.js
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
    rect(platform.x, platform.y, platform.w, platform.h);
  }

  //filters out and removed platforms with to low Y value.
  RemoveFallenPlatform() {
    this.platforms = this.platforms.filter(function (platform) {
      return platform.y < height;
    });
  }
  //creates new platforms when < 6 and pushes in aray, make sure its in jumping distance also.
  SpawnNewPlatform() {
    while (this.platforms.length < 6) {
      let highestY = Math.min(...this.platforms.map((platform) => platform.y));

      let newY = highestY - 80;
      this.platforms.push(this.makePlatform(newY));
    }
  }

  //draws and updates everything acording to code above.
  draw() {
    this.RemoveFallenPlatform();
    this.SpawnNewPlatform();
    for (let platform of this.platforms) {
      this.UpdatePlatform(platform);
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
