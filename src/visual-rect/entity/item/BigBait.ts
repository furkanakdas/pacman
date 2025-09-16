import { MapManager } from "../../../map";
import { Animation } from "../../../animation";
import { Bait } from "./Bait";

export class BigBait extends Bait{


    static IMAGE = "images\\heart-purple.png";

    imagesForAnimation = [
        BigBait.IMAGE,
        "",
    ];

    constructor(
        x: number,
        y: number,
        width: number,
        height: number,
        imageSrc: string,
      ) {
        super(x, y, width, height, imageSrc);
        this.scoreToBeGiven = 10;
        this.animation.second = 0.2;
        this.animation.images = this.imagesForAnimation;
      }

    static SIZE = 18;

    animation = new Animation();
    
    action(): void {
        super.action();

        this.image.src = this.animation.getImage();
    }

    disableGhosts(){
      MapManager.ghosts.forEach(ghost=>{
        ghost.beDisabled()
      })
    }





}