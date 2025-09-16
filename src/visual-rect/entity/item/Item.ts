import { MapManager } from "../../../map";
import { Entity } from "../Entity";

export class Item extends Entity {
  setXYandAddToBlock(x: number, y: number) {
    this.x = x;
    this.y = y;

    //Adding new positions to the radar
    for (let x = this.leftIndex; x <= this.rightIndex; x++) {
      for (let y = this.topIndex; y <= this.bottomIndex; y++) {
        
        MapManager.blockMap[y][x].rectsToHave.push(this);
      }
    }
  }
}
