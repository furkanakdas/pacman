
import { Rect } from "../rect";


export  class VisualRect extends Rect {
    image = new Image();

  
    constructor(
      x: number,
      y: number,
      width: number,
      height: number,
      imageSrc: string
    ) {
      super(x, y, width, height);
      this.image.src = imageSrc;
    }

    setImageSrc(imageSrc:string){
      this.image.src = imageSrc;
    }
  
    draw(ctx: CanvasRenderingContext2D) {
      super.draw(ctx);
      
      ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
      
    }
  }