import { MapManager } from "../../../map";
import { Block } from "../../../block/Block";
import { Wall } from "../../../block/Wall";
import { removeElementFromArray } from "../../../helper";
import { Entity } from "../Entity";

export abstract class Live extends Entity {
  static SIZE = Block.SIZE;

  currentDirection: string | undefined = undefined;
  velocity =2;
  velocityX = 0;
  velocityY = 0;
  
  pressedKey: string | undefined = undefined;


  setVelocityXY(velocityX:number,velocityY:number){

    this.velocityX = velocityX;
    this.velocityY = velocityY;

    if (this.velocityX > 0 && velocityY===0) {
      this.currentDirection = "right";
    } else if (this.velocityX < 0 && velocityY===0) {
      this.currentDirection = "left";
    } else if (this.velocityY > 0 && velocityX===0) {
      this.currentDirection = "down";
    } else if (this.velocityY < 0 && velocityX===0) {
      this.currentDirection = "up";
    } else if(this.velocityX === 0 && this.velocityY === 0) {
      this.currentDirection = undefined;
    }
  }

  entityForCollision: Entity;

  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    imageSrc: string
  ) {
    super(x, y, width, height, imageSrc);
    this.entityForCollision = new Entity(0, 0, this.width, this.height, "");
  }

  checkAround(entity:Entity,fon: (block:Block) => void){
    
    
    for (
      let xIndex = entity.leftIndex;
      xIndex <= entity.rightIndex;
      xIndex++
    ) {
      for (
        let yIndex = entity.topIndex;
        yIndex <= entity.bottomIndex;
        yIndex++
      ) {
        fon(MapManager.blockMap[yIndex][xIndex]);
      }
    }
  }

  checkIfPossibleToMove(
    x: number,
    y: number,
    velocityX: number,
    velocityY: number
  ) {
    this.entityForCollision.x = x + velocityX;
    this.entityForCollision.y = y + velocityY;

    let isPossibleToMove = true;

    //checking if EntityForCollision intersets with wall
    for (
      let xIndex = this.entityForCollision.leftIndex;
      xIndex <= this.entityForCollision.rightIndex;
      xIndex++
    ) {
      for (
        let yIndex = this.entityForCollision.topIndex;
        yIndex <= this.entityForCollision.bottomIndex;
        yIndex++
      ) {
        if (MapManager.blockMap[yIndex][xIndex] instanceof Wall) {
          
          if (this.entityForCollision.intersects(MapManager.blockMap[yIndex][xIndex])) {
            isPossibleToMove = false;
          }
        }
      }
    }

    return isPossibleToMove;
  }
  

  action(): void {
    super.action();

    



    this.entityForCollision.x = this.x + this.velocityX;
    this.entityForCollision.y = this.y + this.velocityY;

    let isPossibleToMove = true;

    //checking if EntityForCollision intersets with wall
    this.checkAround(this.entityForCollision,block=>{
      
      if (block instanceof Wall) {
        if (this.entityForCollision.intersects(block)) {
          isPossibleToMove = false;
        }
      }
    })

    

    if (isPossibleToMove) {
      this.setXYandAddToBlock(this.x + this.velocityX, this.y + this.velocityY);
    } else {
      this.setVelocityXY(0,0)
    }
  }

  setXYandAddToBlock(x: number, y: number) {
    //Removing old positions from the blocks
    for (let x = this.leftIndex; x <= this.rightIndex; x++) {
      for (let y = this.topIndex; y <= this.bottomIndex; y++) {
        removeElementFromArray(MapManager.blockMap[y][x].rectsToHost, this);
      }
    }

    this.x = x;
    this.y = y;

    //Adding new positions to the blocks
    for (let x = this.leftIndex; x <= this.rightIndex; x++) {
      for (let y = this.topIndex; y <= this.bottomIndex; y++) {
        MapManager.blockMap[y][x].rectsToHost.push(this);
      }
    }
  }
}
