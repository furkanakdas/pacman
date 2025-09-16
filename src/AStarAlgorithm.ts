import { Block } from "./block/Block";
import { Hall } from "./block/Hall";
import {  getRandomNumberInRange, removeElementFromArray } from "./helper";
import { MapManager } from "./map";
import { Entity } from "./visual-rect/entity/Entity";

export  class  AStarAlgorithm {

    areaManager = new AreaManager();

  constructor(){
    for (
        let i = 0;
        i < 450;
        i++
      ) {
        this.areaManager.units.push(new Area(-1, -1));
      }
  }

   runAlgorithm(
    entity:Entity,
    finishXIndex: number,
    finishYIndex: number
  ) {
    this.areaManager.frontiers.length = 0;
    this.areaManager.choosenLowestFrontiers.length = 0;
    this.areaManager.exploredBlocks.length = 0;
    this.areaManager.result.length = 0;

    this.areaManager.releaseAllUnits();

    let startBlock = this.areaManager.borrowUnit(entity.leftIndex, entity.topIndex, 0, null);

    let finishBlock: Area | null = null;

    let frontiers = this.areaManager.frontiers;
    let choosenLowestFrontiers = this.areaManager.choosenLowestFrontiers;
    let exploredBlocks = this.areaManager.exploredBlocks;
    let result = this.areaManager.result;

    let exploringBlock: Area = startBlock;

    do {
      if (
        finishXIndex === exploringBlock.x &&
        finishYIndex === exploringBlock.y
      ) {
        finishBlock = this.areaManager.borrowUnit(
          exploringBlock.x,
          exploringBlock.y,
          exploringBlock.cost,
          exploringBlock.prev
        );
        break;
      } else {
        //add frontiers of exploring block to the frontiers
        //check right
        if (
          exploringBlock.x + 1 < MapManager.blockMap[0].length &&
          MapManager.blockMap[exploringBlock.y][exploringBlock.x + 1] instanceof
            Hall
        ) {
          let newFrontier = this.areaManager.borrowUnit(
            exploringBlock.x + 1,
            exploringBlock.y,
            exploringBlock.cost + 1,
            exploringBlock
          );

          let index = exploredBlocks.findIndex(
            (blok) => blok.x === newFrontier.x && blok.y === newFrontier.y
          );

          if (index === -1) {
            frontiers.push(newFrontier);
          }
        }
        //check left
        if (
          exploringBlock.x - 1 > -1 &&
          MapManager.blockMap[exploringBlock.y][exploringBlock.x - 1] instanceof
            Hall
        ) {
          let newFrontier = this.areaManager.borrowUnit(
            exploringBlock.x - 1,
            exploringBlock.y,
            exploringBlock.cost + 1,
            exploringBlock
          );

          let index = exploredBlocks.findIndex(
            (blok) => blok.x === newFrontier.x && blok.y === newFrontier.y
          );

          if (index === -1) {
            frontiers.push(newFrontier);
          }
        }
        //check bottom

        if (
          exploringBlock.y + 1 < MapManager.blockMap.length &&
          MapManager.blockMap[exploringBlock.y + 1][exploringBlock.x] instanceof
            Hall
        ) {
          let newFrontier = this.areaManager.borrowUnit(
            exploringBlock.x,
            exploringBlock.y + 1,
            exploringBlock.cost + 1,
            exploringBlock
          );

          let index = exploredBlocks.findIndex(
            (blok) => blok.x === newFrontier.x && blok.y === newFrontier.y
          );

          if (index === -1) {
            frontiers.push(newFrontier);
          }
        }

        //check top
        if (
          exploringBlock.y - 1 > -1 &&
          MapManager.blockMap[exploringBlock.y - 1][exploringBlock.x] instanceof
            Hall
        ) {
          let newFrontier = this.areaManager.borrowUnit(
            exploringBlock.x,
            exploringBlock.y - 1,
            exploringBlock.cost + 1,
            exploringBlock
          );

          let index = exploredBlocks.findIndex(
            (blok) => blok.x === newFrontier.x && blok.y === newFrontier.y
          );

          if (index === -1) {
            frontiers.push(newFrontier);
          }
        }
      }

      exploredBlocks.push(exploringBlock);

      //choose one frontier from frontiers
      this.findLowestFrontiers(
        finishXIndex,
        finishYIndex,
        frontiers,
        choosenLowestFrontiers
      );

      //you can add check(if blockToBeExplored is explored before dont add blockToBeExplored to frontiers)
      let blockToBeExplored =
        choosenLowestFrontiers[getRandomNumberInRange(0,choosenLowestFrontiers.length-1)];


      removeElementFromArray(frontiers, blockToBeExplored);

      exploringBlock = blockToBeExplored;
    } while (exploringBlock);

    if (!finishBlock) {
      throw Error("Destination Couldn't Found");
    }

    //not including starting point
    let curr: Area | null = finishBlock;
    while (curr) {

      if(!curr.prev){
        if(curr.x*Block.SIZE !== entity.x || curr.y*Block.SIZE !== entity.y){
          result.push(curr);
        }
      }else{
        result.push(curr);
      }
      curr = curr.prev;

    }

    // result.reverse();

    return result;
  }

  private findLowestFrontiers(
    finishXIndex: number,
    finishYIndex: number,
    frontiers: Area[],
    choosenLowestFrontiers: Area[]
  ) {
    choosenLowestFrontiers.length = 0;
    let lowest =
      MapManager.blockMap.length * MapManager.blockMap.length +
      2 * MapManager.blockMap.length +
      1;

    frontiers.forEach((frontier) => {
      let cost: number;

      if (frontier.cost) cost = frontier.cost;
      else throw Error("cost undefined");

      let manhattanPlusCost =
        cost +
        Math.abs(frontier.x - finishXIndex) +
        Math.abs(frontier.y - finishYIndex);

      if (manhattanPlusCost < lowest) {
        choosenLowestFrontiers.length = 0;
        choosenLowestFrontiers.push(frontier);
        lowest = manhattanPlusCost;
      } else if (manhattanPlusCost === lowest) {
        choosenLowestFrontiers.push(frontier);
      }
    });

    return choosenLowestFrontiers;
  }
}

export class Area {
  cost: number = 0;
  prev: Area | null = null;

  x: number = -1;
  y: number = -1;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

class AreaManager {
   units: Area[] = [];
   frontiers: Area[] = [];
   choosenLowestFrontiers: Area[] = [];
   exploredBlocks: Area[] = [];
   result: Area[] = [];
   counter = 0;

   borrowUnit(x: number, y: number, cost: number, prev: Area | null) {
    let unit = this.units[this.counter];
    this.counter++;
    if (unit) {
      unit.x = x;
      unit.y = y;
      unit.cost = cost;
      unit.prev = prev;
      return unit;
    } else throw Error("No more unit");
  }

   releaseAllUnits() {
    this.counter = 0;
  }
}
