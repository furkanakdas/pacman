import { Block } from "../../block/Block";
import { VisualRect } from "../VisualRect";

export  class Entity extends VisualRect {
  leftIndex = 0;
  rightIndex = 0;
  topIndex = 0;
  bottomIndex = 0;

   get x() {
    return super.x;
  }

  public set x(value: number) {
    
    super.x = value;

    this.leftIndex = Math.floor(this.left / Block.SIZE);
    this.rightIndex = Math.floor(this.right / Block.SIZE);

    if (this.right % Block.SIZE == 0) {
      this.rightIndex -= 1;
    }
  }

  public get y() {
    return super.y;
  }

  public set y(value: number) {
    super.y = value;

    this.topIndex = Math.floor(this.top / Block.SIZE);
    this.bottomIndex = Math.floor(this.bottom / Block.SIZE);

    if (this.bottom % Block.SIZE == 0) {
      this.bottomIndex -= 1;
    }
  }

   setXYandAddToBlock(x: number, y: number){

   };
}



























// setCoordinate(x: number, y: number) {
//     const prevLeftIndex = this.leftIndex;
//     const prevRightIndex = this.rightIndex;
//     const prevTopIndex = this.topIndex;
//     const prevBottomIndex = this.bottomIndex;

//     this.x = x;
//     this.y = y;

//     //Adding new positions to the radar

//     //check right border
//     if (prevRightIndex !== this.rightIndex) {
//       for (let i = this.topIndex; i <= this.bottomIndex; i++) {
//         blockMap[i][this.rightIndex].rectsToHost.push(this);
//       }
//     }

//     //check left border
//     if (prevLeftIndex !== this.leftIndex) {
//       for (let i = this.topIndex; i <= this.bottomIndex; i++) {
//         blockMap[i][this.leftIndex].rectsToHost.push(this);
//       }
//     } 

//     //check top  border
//     if (prevTopIndex !== this.topIndex) {
//       for (let i = this.leftIndex; i <= this.rightIndex; i++) {
//         blockMap[this.topIndex][i].rectsToHost.push(this);
//       }
//     }

//     //check bottom  border
//     if (prevBottomIndex !== this.bottomIndex) {
//       for (let i = this.leftIndex; i <= this.rightIndex; i++) {
//         blockMap[this.bottomIndex][i].rectsToHost.push(this);
//       }
//     }
//   }