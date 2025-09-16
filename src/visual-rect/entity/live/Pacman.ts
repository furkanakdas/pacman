import { Block } from "../../../block/Block";
import { Animation } from "../../../animation";
import { Live } from "./Live";
import { Entity } from "../Entity";
import { Bait } from "../item/Bait";
import { removeElementFromArray } from "../../../helper";
import { Ghost } from "./Ghost";
import { BigBait } from "../item/BigBait";
import { buttonStartRestart } from "../../../index";

export class Pacman extends Live {
  static DEFAULT_IMAGE = "images\\pacman.png";
  imagesWhenPacmanDie = [
    "images\\pacman-die-1.png",
    "images\\pacman-die-2.png",
    "images\\pacman-die-3.png",
    "images\\pacman-die-4.png",
    "images\\pacman-die-5.png",
    "images\\pacman-die-6.png",
    "images\\pacman-die-7.png",
    "images\\pacman-die-8.png",
    "images\\pacman-die-9.png",
    "images\\pacman-die-10.png",
    "images\\pacman-die-11.png",
    "images\\pacman-die-12.png",
    

  ];
  imagesWhenPacmanGoesToRight = [
    "images\\pacman-right-1.png",
    "images\\pacman-right-2.png",
  ];
  imagesWhenPacmanGoesToLeft = [
    "images\\pacman-left-1.png",
    "images\\pacman-left-2.png",
  ];
  imagesWhenPacmanGoesToUp = [
    "images\\pacman-up-1.png",
    "images\\pacman-up-2.png",
  ];
  imagesWhenPacmanGoesToDown = [
    "images\\pacman-down-1.png",
    "images\\pacman-down-2.png",
  ];

  score = 0;
  eatenBaitNumber = 0;

  animation = new Animation();
  dying = false;

  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    imageSrc: string
  ) {
    super(x, y, width, height, imageSrc);

    this.animation.second = 0.2;
  }

  die() {
    if (!this.dying) {
      this.dying = true;
      this.animation.images = this.imagesWhenPacmanDie;
    }
  }

  action(): void {
    if (!this.dying) {
      if (this.pressedKey == "ArrowUp" && this.currentDirection != "up") {
        if (this.checkIfPossibleToMove(this.x, this.y, 0, -this.velocity)) {
          this.setVelocityXY(0, -this.velocity);
          this.animation.images = this.imagesWhenPacmanGoesToUp;
        }
      }

      if (this.pressedKey == "ArrowDown" && this.currentDirection != "down") {
        if (this.checkIfPossibleToMove(this.x, this.y, 0, this.velocity)) {
          this.setVelocityXY(0, this.velocity);
          this.animation.images = this.imagesWhenPacmanGoesToDown;
        }
      }

      if (this.pressedKey == "ArrowRight" && this.currentDirection != "right") {
        if (this.checkIfPossibleToMove(this.x, this.y, this.velocity, 0)) {
          this.setVelocityXY(this.velocity, 0);
          this.animation.images = this.imagesWhenPacmanGoesToRight;
        }
      }

      if (this.pressedKey == "ArrowLeft" && this.currentDirection != "left") {
        if (this.checkIfPossibleToMove(this.x, this.y, -this.velocity, 0)) {
          this.setVelocityXY(-this.velocity, 0);
          this.animation.images = this.imagesWhenPacmanGoesToLeft;
        }
      }

      super.action();

      //checking if intersects with bait and ghost
      this.checkAround(this, (block) => {
        block.rectsToHave.forEach((entity: Entity) => {
          if (entity instanceof Bait) {
            if (this.intersects(entity)) {
              this.score += entity.scoreToBeGiven;
              this.eatenBaitNumber++;
              block.removeHadEntity(entity);
            }

            if (entity instanceof BigBait) {
              entity.disableGhosts();
            }
          }
        });

        block.rectsToHost.forEach((entity) => {
          if (entity instanceof Ghost) {
            if (this.intersects(entity)) {
              entity.beEffectedByPacman();
            }
          }
        });
      });
    }


    if (this.currentDirection || this.dying) {
      let src = this.animation.getImage();
      this.image.src = src;
      
      if(this.dying && src === "images\\pacman-die-12.png"){
        buttonStartRestart.click();
      }
    }
  }
}
