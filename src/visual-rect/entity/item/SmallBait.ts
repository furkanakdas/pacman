import { Bait } from "./Bait";



export class SmallBait extends Bait{


    static IMAGE = "images\\bait-small.png";
    static SIZE = 5;

    constructor(
        x: number,
        y: number,
        width: number,
        height: number,
        imageSrc: string,
      ) {
        super(x, y, width, height, imageSrc);
        this.scoreToBeGiven = 1;
      }

}