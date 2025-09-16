import { Entity } from "../visual-rect/entity/Entity";
import { Rect } from "../rect";
import { removeElementFromArray } from "../helper";


export abstract class Block extends Rect {
  static SIZE = 24;
  cost:number = 0;
  prev:Block|null=null;

  rectsToHost:Entity[] = [];
  rectsToHave:Entity[] = [];

  placeIt(entity: Entity) {
    entity.setXYandAddToBlock(this.x + (Block.SIZE - entity.width) / 2,this.y + (Block.SIZE - entity.height) / 2)
    // entity.x = this.x + (Block.SIZE - entity.width) / 2;
    // entity.y = this.y + (Block.SIZE - entity.height) / 2;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    this.rectsToHave.forEach((entity:Entity)=>{
      entity.draw(ctx);
    })
  }

  action(): void {
    this.rectsToHave.forEach((entity:Entity)=>{
      entity.action();
    })
  }

  removeHadEntity(entity:Entity){
    removeElementFromArray(this.rectsToHave,entity)
  }

  
  static calcIndexX(x:number){
    return Math.floor(x/Block.SIZE)
  }

  static calcIndexY(y:number){
    return Math.floor(y/Block.SIZE)
  }

  

}