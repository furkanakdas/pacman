import { fps } from "./index";

export class Animation {
  private _images: string[] = [];
  public get images(): string[] {
    return this._images;
  }
  public set images(value: string[]) {
    // if (this.images.length > 0) {

       
        
    //   console.log((Math.ceil(this.frameCounter / (fps * this.second)) /
    //   this.images.length) *
    // (fps * value.length * this.second));

    
    // } else {
    //   this.frameCounter = -1;
    // }
    // this.frameCounter=-1
    
    this._images = value;
  }
  second = 1;
  private frameCounter = -1;

  getImage() {
    this.frameCounter++;

    let choosenImage =
      this.images[Math.floor(this.frameCounter / (fps * this.second))];

    if (this.frameCounter === fps * this.images.length * this.second - 1) {
      this.frameCounter = -1;
    }

    return choosenImage;
  }

  callMe(fon: () => void, second: number) {
    this.frameCounter++;

    if (this.frameCounter === fps * second - 1) {
      this.frameCounter = -1;
      fon();
    }
  }

  resetCounter() {
    this.frameCounter = -1;
  }
}
