export default class Character {
  constructor() {
    // Character properties
    this.x = 100;
    this.y = 250;
    this.width = 30;
    this.height = 30;

    this.speed = 15;
    this.velocityY = -10;
    this.gravity = 0.4;
    // 1 = looking right, -1 = looking left, player always starts looking right
    this.facing = 1;
  }

  moveCharacter() {
    // Gravity, falling down
    this.velocityY = this.velocityY + this.gravity;
    this.y = this.y + this.velocityY;

    // Move left
    if (keyIsDown(LEFT_ARROW)) {
      this.x = this.x - this.speed;
      this.facing = -1;
    }

    // Move right
    if (keyIsDown(RIGHT_ARROW)) {
      this.x = this.x + this.speed;
      this.facing = 1;
    }

    // Stay inside canvas
    this.x = constrain(this.x, 0, 270);
  }

  drawCharacter() {
    push(); // keeps these colors from affecting anything drawn afterwards
    noStroke();

    let f = this.facing;
    let cx = this.x + this.width / 2;

    // legs
    fill(70, 130, 40);
    rect(this.x + 6, this.y + 25, 7, 5, 2);
    rect(this.x + 17, this.y + 25, 7, 5, 2);

    // body
    fill(130, 200, 60);
    rect(this.x, this.y, this.width, 27, 10);

    // lighter belly
    fill(165, 225, 100);
    ellipse(cx, this.y + 20, 18, 9);

    // eyes
    fill(255);
    ellipse(cx - 6 + f * 2, this.y + 9, 10, 11);
    ellipse(cx + 6 + f * 2, this.y + 9, 10, 11);

    // pupils, shifted in the direction it is looking
    fill(0);
    ellipse(cx - 6 + f * 4, this.y + 10, 4, 5);
    ellipse(cx + 6 + f * 4, this.y + 10, 4, 5);

    // snout
    fill(95, 160, 45);
    ellipse(cx + f * 9, this.y + 17, 11, 7);

    pop();
  }

  restartCharacter() {
    this.x = 135;
    this.y = 350;
    this.velocityY = -10;
    this.facing = 1;
  }
  checkCollision(platformmanager) {
    // Check all platforms
    for (let platform of platformmanager.platforms) {
      if (
        !platform.Broken &&
        this.velocityY > 0 &&
        this.y + this.height >= platform.y &&
        this.y + this.height <= platform.y + platform.h + this.velocityY &&
        this.x + this.width > platform.x &&
        this.x < platform.x + platform.w
      ) {
        this.y = platform.y - this.height;

        //add if statment here.
        if (platform.type === "breaking") {
          platform.Broken = true;
          this.velocityY = -12;
        } else {
          this.velocityY = -10;
        }
      }
    }
  }
}
