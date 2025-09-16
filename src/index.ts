import { MapManager } from "./map";
import { Block } from "./block/Block";
import { Wall } from "./block/Wall";
import { BigBait } from "./visual-rect/entity/item/BigBait";
import { AStarAlgorithm } from "./AStarAlgorithm";
import { getRandomNumberInRange } from "./helper";
import { Ghost } from "./visual-rect/entity/live/Ghost";



const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
export const buttonContinuePause = document.getElementById("button-continue-pause") as HTMLElement;
export const buttonStartRestart = document.getElementById("button-start-restart") as HTMLElement;
const score = document.getElementById("score") as HTMLElement;

const mapData = MapManager.blockMapData;
canvas.height = (mapData ? mapData.length : 0) * Block.SIZE
canvas.width = (mapData[0] ? mapData[0].length : 0) * Block.SIZE

let gameStarted = false;
let gameContinued:boolean|undefined = false;
let gameRuns = false;

//game features
export const fps = 60;
const interval = 1000 / fps;

function drawBlocks(){

    //Drawing Walls
    for(let y=0;y<MapManager.blockMap.length;y++){
        for(let x=0;x<MapManager.blockMap[y].length;x++){
            const wall =MapManager.blockMap[y][x];
            wall.draw(ctx)
        }
    }
}
let pressedKey: string | undefined = undefined;

 function restartGame(){

    gameStarted=false;
    gameContinued=undefined;

    pressedKey = undefined;

    manageImageOfButtonStartRestart(gameStarted);
    manageImageOfButtonContinuePause(gameContinued);

    

    Ghost.reset();
    MapManager.createAndPlaceAllRects();

    score.innerText = "score: " + MapManager.pacman.score;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    setTimeout(()=>{
        drawBlocks();
        Wall.clearBordersBetweenWalls(ctx)

        MapManager.pacman.draw(ctx)
        MapManager.ghosts.forEach(ghost=>{
            ghost.draw(ctx)
        })



    },100)

}

restartGame();

function manageImageOfButtonStartRestart(gameStarted:boolean){
    if(gameStarted){
        buttonStartRestart.style.display = "block"
        buttonStartRestart.style.backgroundImage = "url('./images/restart.png')";
    }else{
        buttonStartRestart.style.display = "block"
        buttonStartRestart.style.backgroundImage = "url('./images/start.png')";
    }
}

function manageImageOfButtonContinuePause(gameContinue:boolean|undefined){
    if(gameContinue===true){
        buttonContinuePause.style.display = "block"
        buttonContinuePause.style.backgroundImage = "url('./images/pause.png')";
    }else if(gameContinue === false){
        buttonContinuePause.style.display = "block"
        buttonContinuePause.style.backgroundImage = "url('./images/continue.png')";
    }else{
        buttonContinuePause.style.display = "none"
        buttonContinuePause.style.backgroundImage = "url('')";
    }
}

window.addEventListener("keydown", (event: KeyboardEvent)=> {
    if(gameRuns){
        if (event.key == "ArrowUp") {
            pressedKey = "ArrowUp";
          } else if (event.key == "ArrowDown") {
            pressedKey = "ArrowDown";
          } else if (event.key == "ArrowLeft") {
            pressedKey = "ArrowLeft";
          } else if (event.key == "ArrowRight") {
            pressedKey = "ArrowRight";
          }
    }
  });

let intervalId:NodeJS.Timeout|undefined = undefined





buttonContinuePause.addEventListener("click",(e)=>{

    if(gameContinued===true){
        gameContinued=false;
        manageImageOfButtonContinuePause(gameContinued);
        stopInterval();

    }else if(gameContinued===false){
        gameContinued=true;
        manageImageOfButtonContinuePause(gameContinued);
        startInterval();
    }

})

buttonStartRestart.addEventListener("click",(e)=>{

    if(!gameStarted){

        gameStarted = true;
        gameContinued=true;
        startInterval();

        manageImageOfButtonStartRestart(gameStarted)
        manageImageOfButtonContinuePause(gameContinued);

    }else{
        stopInterval();

        restartGame();
    }

})

function startInterval(){
    intervalId = setInterval(()=>{
        action();
        setTimeout(()=>{
            draw();

            if(MapManager.totalBaitNumber === MapManager.pacman.eatenBaitNumber){
                alert("You Won")
                restartGame();
                stopInterval();
            }
        },2)

        

    },interval);
    gameRuns = true;
}

 function stopInterval(){
    clearInterval(intervalId)
    gameRuns = false;
}

function draw(){
    score.innerText = "score: " + MapManager.pacman.score
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBlocks();
    MapManager.ghosts.forEach(ghost =>{
        ghost.draw(ctx);
    })
    MapManager.pacman.draw(ctx);

    Wall.clearBordersBetweenWalls(ctx);
}

function action(){
    MapManager.pacman.pressedKey = pressedKey;
    MapManager.pacman.action();
    MapManager.ghosts.forEach(ghost =>{
        ghost.action();
    })

    //Wrong implement!!!
    MapManager.bigBaits.forEach((bait:BigBait)=>{
        bait.action();

    })

}



