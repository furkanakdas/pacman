
import { Item } from "./Item";

export abstract class Bait extends Item {
    
    scoreToBeGiven = 0;
  
    constructor(
      x: number,
      y: number,
      width: number,
      height: number,
      imageSrc: string,
    ) {
      super(x, y, width, height, imageSrc);
    }

   
  }

 