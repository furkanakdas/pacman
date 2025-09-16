import {
  arraysEqual,
  getRandomNumberInRange,
  removeElementFromArray,
} from "../../../helper";
import { Live } from "./Live";
import { Animation } from "../../../animation";
import { Rect } from "../../../rect";
import { Block } from "../../../block/Block";
import { MapManager } from "../../../map";
import { AStarAlgorithm, Area } from "../../../AStarAlgorithm";
import { Hall } from "../../../block/Hall";
import { Entity } from "../Entity";
import { buttonStartRestart,buttonContinuePause } from "../../../index";

export class Ghost extends Live {
  static colorCounter = -1;
  static colors: string[] = [
    "red",
    "pink",
    "green",
    "orange"
  ];
  color: string = "";

  radar: Entity;

  animation = new Animation();
  checkIfImOk = new Animation();

  getDefaultGhostImage() {
    return `images\\ghost-${this.color}-right-1.png`;
  }

  getImagesWhenEyedGhostGoesToRight() {
    return [
      `images\\eye-right.png`,
      `images\\eye-right.png`
    ];
  }

  getImagesWhenEyedGhostGoesToLeft() {
    return [
      `images\\eye-left.png`,
      `images\\eye-left.png`,
    ];
  }

  getImagesWhenEyedGhostGoesToDown() {
    return [
      `images\\eye-down.png`,
      `images\\eye-down.png`,
    ];
  }

  getImagesWhenEyedGhostGoesToUp() {
    return [
      `images\\eye-up.png`,
      `images\\eye-up.png`,
    ];
  }

  getImagesWhenGhostDisabled() {
    return [
      `images\\ghost-disabled-gray-1.png`,
      `images\\ghost-disabled-gray-2.png`,
    ];
  }

  getImagesWhenGhostRecovering() {
    return [
      `images\\ghost-disabled-gray-1.png`,
      `images\\ghost-disabled-blue-2.png`,
    ];
  }

  getImagesWhenGhostGoesToRight(color: string) {
    return [
      `images\\ghost-${color}-right-1.png`,
      `images\\ghost-${color}-right-2.png`,
    ];
  }

  getImagesWhenGhostGoesToLeft(color: string) {
    return [
      `images\\ghost-${color}-left-1.png`,
      `images\\ghost-${color}-left-2.png`,
    ];
  }

  getImagesWhenGhostGoesToUp(color: string) {
    return [
      `images\\ghost-${color}-up-1.png`,
      `images\\ghost-${color}-up-2.png`,
    ];
  }

  getImagesWhenGhostGoesToDown(color: string) {
    return [
      `images\\ghost-${color}-down-1.png`,
      `images\\ghost-${color}-down-2.png`,
    ];
  }

  static reset(){
    this.colorCounter = -1;
  }

  static setGhostColor(ghost: Ghost) {
    this.colorCounter++;
    this.colorCounter = this.colorCounter % this.colors.length;
    ghost.color = this.colors[this.colorCounter];
  }

  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    imageSrc: string
  ) {
    super(x, y, width, height, imageSrc);
    this.radar = new Entity(0, 0, 9 * Block.SIZE, 9 * Block.SIZE, "");

    this.setRadarXY();
    this.animation.second = 0.4;
    this.radar.draw = (ctx:CanvasRenderingContext2D)=>{
      ctx.strokeRect(this.radar.x, this.radar.y, this.radar.width, this.radar.height)
    }
  }

  aStar = new AStarAlgorithm();
  nextArea: Area | undefined = undefined;
  areasToDestination: Area[] = [];
  disabled = false;
  recovering=false;
  normal = true;
  disableTime:number = 0;
  recoveringTime:number = 0;
  eyed=false;

  possibleTargets: Block[] = [];

  setRadarXY() {
    this.radar.x = this.x - 4 * Block.SIZE;
    this.radar.y = this.y - 4 * Block.SIZE;
  }

  beDisabled(){

    if(this.normal || this.disabled || this.recovering){
      this.checkIfImOk.resetCounter();
      
      this.disableTime = 4;
      this.recoveringTime = 2;
      this.velocity = 1;

      this.disabled = true;
      this.normal = false
      this.recovering = false;
    }
    
  }

  beRecovering(){

      if(this.disabled){
        this.disabled = false;
        this.recovering = true;
        this.checkIfImOk.resetCounter()
      }

  }

  beEffectedByPacman(){
    if(this.normal){
      MapManager.pacman.die();
    }else if(this.eyed){

    }else{
      this.becomeEyes();
    }
  }

  becomeEyes(){

    if(this.disabled || this.recovering){
      this.eyed = true;
      this.disabled=false;
      this.recovering=false;
      this.velocity = 0.5;

      let destinationXIndex = 10;
      let destinationYIndex = 11;
  
      this.areasToDestination = this.aStar.runAlgorithm(
        this,
        destinationXIndex,
        destinationYIndex
      );

      this.nextArea = this.areasToDestination.pop();
    }


  }

  beNormal(){

    if(!this.normal){
      this.normal = true
      this.eyed = false;
      this.recovering = false;
      this.checkIfImOk.resetCounter()
      this.velocity = 2;
    }

  }


  whenNoMoreNextArea(){
    
    let destinationXIndex;
      let destinationYIndex;

      if (this.radar.intersects(MapManager.pacman)) {
        

        if (this.disabled || this.recovering) {
          let radarLeftIndex =
            this.radar.leftIndex < 0 ? 0 : this.radar.leftIndex;
          let radarRightIndex =
            this.radar.rightIndex >= MapManager.blockMap[0].length
              ? MapManager.blockMap[0].length - 1
              : this.radar.rightIndex;
          let radarTopIndex = this.radar.topIndex < 0 ? 0 : this.radar.topIndex;
          let radarBottomIndex =
            this.radar.bottomIndex >= MapManager.blockMap.length
              ? MapManager.blockMap.length - 1
              : this.radar.bottomIndex;

          if (this.leftIndex > MapManager.pacman.rightIndex) {
              radarLeftIndex = this.leftIndex;
          } 
          
          if (this.rightIndex < MapManager.pacman.leftIndex) {
              radarRightIndex = this.rightIndex;
          }

          if (this.topIndex > MapManager.pacman.bottomIndex) {
              radarTopIndex = this.topIndex;
          } 
          
          if (this.bottomIndex < MapManager.pacman.topIndex) {
              radarBottomIndex = this.bottomIndex;
          }

          for (let x = radarLeftIndex; x <= radarRightIndex; x++) {
            for (let y = radarTopIndex; y <= radarBottomIndex; y++) {
              if (MapManager.blockMap[y][x] instanceof Hall) {
                this.possibleTargets.push(MapManager.blockMap[y][x]);
              }
            }
          }      

          if (this.possibleTargets.length === 0) {
            destinationXIndex = this.leftIndex;
            destinationYIndex = this.topIndex;
          } else {
            let randomTarget =
              this.possibleTargets[
                getRandomNumberInRange(0, this.possibleTargets.length - 1)
              ];

            destinationXIndex = Block.calcIndexX(randomTarget.x);
            destinationYIndex = Block.calcIndexY(randomTarget.y);
          }

          this.possibleTargets.length = 0;

        } else {
          if (MapManager.pacman.leftIndex < this.radar.leftIndex) {
            destinationXIndex = MapManager.pacman.rightIndex;
          } else {
            destinationXIndex = MapManager.pacman.leftIndex;
          }

          if (MapManager.pacman.topIndex < this.radar.topIndex) {
            destinationYIndex = MapManager.pacman.bottomIndex;
          } else {
            destinationYIndex = MapManager.pacman.topIndex;
          }
        }
        
          
        
        this.areasToDestination = this.aStar.runAlgorithm(
          this,
          destinationXIndex,
          destinationYIndex
        );

        
      } else {
        

        let radarLeftIndex =
          this.radar.leftIndex < 0 ? 0 : this.radar.leftIndex;
        let radarRightIndex =
          this.radar.rightIndex >= MapManager.blockMap[0].length
            ? MapManager.blockMap[0].length - 1
            : this.radar.rightIndex;
        let radarTopIndex = this.radar.topIndex < 0 ? 0 : this.radar.topIndex;
        let radarBottomIndex =
          this.radar.bottomIndex >= MapManager.blockMap.length
            ? MapManager.blockMap.length - 1
            : this.radar.bottomIndex;

        for (let x = radarLeftIndex; x <= radarRightIndex; x++) {
          for (let y = radarTopIndex; y <= radarBottomIndex; y++) {
            if (MapManager.blockMap[y][x] instanceof Hall) {
              this.possibleTargets.push(MapManager.blockMap[y][x]);
            }
          }
        }

        if (this.possibleTargets.length === 0) {
          destinationXIndex = this.leftIndex;
          destinationYIndex = this.topIndex;
        } else {
          let randomTarget =
            this.possibleTargets[
              getRandomNumberInRange(0, this.possibleTargets.length - 1)
            ];

          destinationXIndex = Block.calcIndexX(randomTarget.x);
          destinationYIndex = Block.calcIndexY(randomTarget.y);
        }

        this.possibleTargets.length = 0;

        this.areasToDestination = this.aStar.runAlgorithm(
          this,
          destinationXIndex,
          destinationYIndex
        );

        
      }
      
      this.nextArea = this.areasToDestination.pop();
  }

  action(): void {


    if(this.disabled){

      this.checkIfImOk.callMe(()=>{

        this.beRecovering();

      },this.disableTime)
      
    }else if(this.recovering){
      this.checkIfImOk.callMe(()=>{

        this.beNormal()
        
      },this.recoveringTime)
    }

    

    //setting velocityXY according to the nextArea
    if (this.nextArea) {
      let xEqual = false,
        yEqual = false;

      if (this.x === this.nextArea.x * Block.SIZE) {
        xEqual = true;
      }

      if (this.y === this.nextArea.y * Block.SIZE) {
        yEqual = true;
      }

      if (!xEqual && yEqual) {

        let velocityXtoSet;

        if(this.velocity > Math.abs(this.x - this.nextArea.x * Block.SIZE)){
          velocityXtoSet = Math.abs(this.x - this.nextArea.x * Block.SIZE);
        }else{
          velocityXtoSet=this.velocity;
        }

        if (this.x < this.nextArea.x * Block.SIZE) {
          this.setVelocityXY(velocityXtoSet, 0);
        } else if (this.x > this.nextArea.x * Block.SIZE) {
          this.setVelocityXY(-velocityXtoSet, 0);
        }
      }

      if (xEqual && !yEqual) {
        let velocityYtoSet;
        if(this.velocity > Math.abs(this.y - this.nextArea.y * Block.SIZE)){
          velocityYtoSet = Math.abs(this.y - this.nextArea.y * Block.SIZE);
        }else{
          velocityYtoSet = this.velocity
        } 

      
        if (this.y < this.nextArea.y * Block.SIZE) {
          this.setVelocityXY(0, velocityYtoSet);
        } else if (this.y > this.nextArea.y * Block.SIZE) {
          this.setVelocityXY(0, -velocityYtoSet);
        }
      }


      if(!xEqual && !yEqual){
        let velocityXtoSet;

        

        if(this.velocity > Math.abs(this.x - this.nextArea.x)){
          velocityXtoSet = Math.abs(this.x - this.nextArea.x);
        }else{
          velocityXtoSet=this.velocity;
        }

        if (this.x < this.nextArea.x * Block.SIZE) {
          this.setVelocityXY(velocityXtoSet, 0);
        } else if (this.x > this.nextArea.x * Block.SIZE) {
          this.setVelocityXY(-velocityXtoSet, 0);
        }
      }

      if (xEqual && yEqual) {

        this.setVelocityXY(0, 0);

         if(this.radar.intersects(MapManager.pacman) && !this.eyed){
          this.whenNoMoreNextArea();
        }else{
          this.nextArea = this.areasToDestination.pop();

        }
        

        }
    } else {
      this.setVelocityXY(0, 0);

      if(this.eyed && this.leftIndex===10 && this.topIndex === 11){
        this.beNormal()
      }

      if(!this.nextArea){
        this.whenNoMoreNextArea();
      }

    }

    //setting animation images
    if(this.disabled){
      this.animation.images =  this.getImagesWhenGhostDisabled()
    }else if(this.recovering){
      this.animation.images =  this.getImagesWhenGhostRecovering()
    }else if(this.eyed){

      if(this.currentDirection === "right"){
        this.animation.images =  this.getImagesWhenEyedGhostGoesToRight();
      }else if(this.currentDirection === "left"){
        this.animation.images =  this.getImagesWhenEyedGhostGoesToLeft();
      }else if(this.currentDirection === "up"){
        this.animation.images =  this.getImagesWhenEyedGhostGoesToUp();
      }else if(this.currentDirection === "down"){
        this.animation.images =  this.getImagesWhenEyedGhostGoesToDown();
      }

    }else{
      if(this.currentDirection === "right"){
        this.animation.images =  this.getImagesWhenGhostGoesToRight(this.color);
      }else if(this.currentDirection === "left"){
        this.animation.images = this.getImagesWhenGhostGoesToLeft(this.color)
      }else if(this.currentDirection === "up"){
        this.animation.images = this.getImagesWhenGhostGoesToUp(this.color);
      }else if(this.currentDirection === "down"){
        this.animation.images = this.getImagesWhenGhostGoesToDown(this.color);
      }else{
        
      }
    }

    super.action();


    //setting image source
    if (this.currentDirection) {
      this.image.src = this.animation.getImage();
    }

  }

  setXYandAddToBlock(x: number, y: number): void {
    super.setXYandAddToBlock(x, y);

    this.setRadarXY();
  }

  draw(ctx: CanvasRenderingContext2D): void {
    super.draw(ctx);
    // this.radar.draw(ctx)
  }
  
}
