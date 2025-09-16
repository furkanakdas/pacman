import { MapManager } from "../map";
import { Block } from "./Block";

export class Wall extends Block {
    static BORDER_OFFSET = 4;
    static BORDER_COLOR = "#342DCA";
  
    draw(ctx: CanvasRenderingContext2D) {
      super.draw(ctx);
  
      ctx.strokeStyle = Wall.BORDER_COLOR;     
      ctx.lineWidth = Wall.BORDER_OFFSET;
  
      ctx.strokeRect(
        this.x + Wall.BORDER_OFFSET / 2,
        this.y + Wall.BORDER_OFFSET / 2,
        Wall.SIZE - Wall.BORDER_OFFSET,
        Wall.SIZE - Wall.BORDER_OFFSET
      );
    }
  
    static clearBordersBetweenWalls(
      ctx: CanvasRenderingContext2D
) {
      //clearing borders between walls
      for (let y = 0; y < MapManager.blockMap.length; y++) {
        for (let x = 0; x < MapManager.blockMap[y].length; x++) {
          if (MapManager.blockMap[y][x] instanceof Wall) {
            const wall = MapManager.blockMap[y][x] as Wall;
  
            //check left
            if (checkLeftIfWall(x, y)) {
              ctx.clearRect(
                wall.x,
                wall.y + Wall.BORDER_OFFSET,
                Wall.BORDER_OFFSET,
                Block.SIZE - Wall.BORDER_OFFSET * 2
              );
            }
  
            //check right
            if (checkRightIfWall(x, y)) {
              ctx.clearRect(
                wall.x + Block.SIZE - Wall.BORDER_OFFSET,
                wall.y + Wall.BORDER_OFFSET,
                Wall.BORDER_OFFSET,
                Block.SIZE - Wall.BORDER_OFFSET * 2
              );
            }
  
            //check top
            if (checkTopIfWall(x, y)) {
              ctx.clearRect(
                wall.x + Wall.BORDER_OFFSET,
                wall.y,
                Block.SIZE - Wall.BORDER_OFFSET * 2,
                Wall.BORDER_OFFSET
              );
            }
  
            //check bottom
            if (checkBottomIfWall(x, y)) {
              ctx.clearRect(
                wall.x + Wall.BORDER_OFFSET,
                wall.y + Block.SIZE - Wall.BORDER_OFFSET,
                Block.SIZE - Wall.BORDER_OFFSET * 2,
                Wall.BORDER_OFFSET
              );
            }
          }
        }
  
        function checkRightIfWall(x: number, y: number) {
          if (x + 1 > MapManager.blockMap[y].length - 1) {
            return false;
          } else if (!(MapManager.blockMap[y][x + 1] instanceof Wall)) {
            return false;
          } else {
            return true;
          }
        }
  
        function checkLeftIfWall(x: number, y: number) {
          if (x - 1 < 0) {
            return false;
          } else if (!(MapManager.blockMap[y][x - 1] instanceof Wall)) {
            return false;
          } else {
            return true;
          }
        }
  
        function checkTopIfWall(x: number, y: number) {
          if (y - 1 < 0) {
            return false;
          } else if (!(MapManager.blockMap[y - 1][x] instanceof Wall)) {
            return false;
          } else {
            return true;
          }
        }
  
        function checkBottomIfWall(x: number, y: number) {
          if (y + 1 > MapManager.blockMap.length - 1) {
            return false;
          } else if (!(MapManager.blockMap[y + 1][x] instanceof Wall)) {
            return false;
          } else {
            return true;
          }
        }
      }
    }

  }