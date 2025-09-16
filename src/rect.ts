import { Block } from "./block/Block";

export  class Rect{

    

    private _x = 0;

    public get x() {
        return this._x;
    }
    public set x(value) {
        
        this._x = value;
        this.left = value;
        this.right = value + this.width;
    }

    private _y = 0;
    public get y() {
        return this._y;
    }
    public set y(value:number) {
        this._y = value;
        this.top = value;
        this.bottom = value + this.height
    }

    

    width=0;
    height=0;
    left=0;
    right =0;
    top=0;
    bottom=0;

    


    constructor(x:number,y:number,width:number,height:number){
        this.x=x;
        this.y=y;
        this.width=width;
        this.height = height;
        this.left = x;
        this.right = x + width;
        this.top = y;
        this.bottom = y + height;
    }

    
    // İki dikdörtgenin kesişip kesişmediğini kontrol eden metod
    intersects(other: Rect,reverse=false): boolean {



        if(this.left<other.right && this.left > other.left && this.top>other.top && this.top <other.bottom){
            return true
        }else if(this.left<other.right && this.left > other.left && this.bottom>other.top && this.bottom <other.bottom){
            return true
        }else if(this.right<other.right && this.right > other.left && this.top>other.top && this.top <other.bottom){
            return true
        }else if(this.right<other.right && this.right > other.left && this.bottom>other.top && this.bottom <other.bottom){
            return true
        }else if(this.left<other.right && this.left > other.left && this.top===other.top && this.bottom===other.bottom){
            return true
        }else if(this.right<other.right && this.right > other.left && this.top===other.top && this.bottom===other.bottom){
            return true
        }else if(this.bottom>other.top && this.bottom <other.bottom && this.left===other.left && this.right===this.right){
            return true
        }else if(this.top>other.top && this.top <other.bottom && this.left===other.left && this.right===this.right){
            return true
        }
        else{
            if(!reverse)
                return other.intersects(this,true);
            else
                return false
        }


    }

    draw(ctx:CanvasRenderingContext2D){

    };
    action(){

    };

   


}

