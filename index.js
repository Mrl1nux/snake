//codigo de snake
const juego = document.querySelector("#juego");
const ctx = juego.getContext("2d");
const puntuaciontexto = document.querySelector("#puntuacionValue");
const reinicio = document.querySelector("#reiniciar");
const juegoancho = juego.width;
const juegoalto = juego.height;
const tablerofondo = "white";
const serpientecolor = "blue";
const serpienteborde = "black";
const comidaColor = "red";
const comidaBorde = "darkred";
const bombaColor = "black";
const unidad = 25;
let corriendo = false;
let xvelocidad = unidad;
let yvelocidad = 0;
let comidaX;
let comidaY;
let bombaX;
let bombaY;
let temporizador;

let puntuacion = 0;
let serpiente = [
   {x:unidad * 4, y:0},
   {x:unidad * 3, y:0},
   {x:unidad * 2, y:0},
   {x:unidad, y:0},
   {x:0, y:0}


];

window.addEventListener("keydown", cambiarDireccion);
reinicio.addEventListener("click", reiniciarjuego);

juegoInicio();


function juegoInicio(){
  corriendo = true;
   puntuaciontexto.textContent = puntuacion;
   crearComida();
   crearBomba();
   dibujarComida();
   dibujarBomba();
   siguientePartida();
};


function siguientePartida(){
   if(corriendo){
      temporizador = setTimeout(() => {
         clearboard();
         dibujarComida();
         dibujarBomba();
         moverSerpiente();
         dibujarSerpiente();
         revisargameover();
         siguientePartida();
      }, 75);
    }
    else{
        mostrargameover();
    }
};

function clearboard(){
    ctx.fillStyle = tablerofondo;
    ctx.fillRect(0, 0, juegoancho, juegoalto);
};


function crearComida(){
function comidarandom(min, max){
    const randNum = Math.round((Math.random() * (max - min) + min) / unidad) * unidad;
    return randNum;
}
  do{
    comidaX = comidarandom(0, juegoancho - unidad) ;
    comidaY = comidarandom(0, juegoalto - unidad) ;
  } while(comidaX === bombaX && comidaY === bombaY); //evito que la comida aparezca encima de la bomba
 
};
function crearBomba(){
function bombarandom(min, max){
    const randNum = Math.round((Math.random() * (max - min) + min) / unidad) * unidad;
    return randNum;
}
  do{
    bombaX = bombarandom(0, juegoancho - unidad) ;
    bombaY = bombarandom(0, juegoalto - unidad) ;
  } while(bombaX === comidaX && bombaY === comidaY); //evito que la bomba aparezca encima de la comida

};
function dibujarBomba(){

ctx.fillStyle = bombaColor;
ctx.fillRect(bombaX + unidad / 4, bombaY + unidad / 4, unidad / 2, unidad / 2); //cuadro negro pequeño en el centro de la casilla
};
function dibujarComida(){

ctx.fillStyle = comidaColor;
ctx.fillRect(comidaX, comidaY, unidad, unidad);
};
function moverSerpiente(){


    const cabeza = {x: serpiente[0].x + xvelocidad,
        y: serpiente[0].y + yvelocidad};   //creo la cabeza de la serpiente y le sumo la velocidad en x y en y


        serpiente.unshift(cabeza);
        if(serpiente[0].x === comidaX && serpiente[0].y === comidaY){
            puntuacion += 1;
            puntuaciontexto.textContent = puntuacion;
            crearComida();      //verifico si la serpiente comio la comida y creo otra comida
        }
        else if(serpiente[0].x === bombaX && serpiente[0].y === bombaY){
            serpiente.pop();
            if(serpiente.length > 1){
                serpiente.pop();    //si comio la bomba le quito una parte extra, asi se reduce en 1 el tamaño
            }
            crearBomba();
        }
        else{
            serpiente.pop();
        }
};


function dibujarSerpiente(){
ctx.fillStyle = serpientecolor;
ctx.strokeStyle = serpienteborde;
serpiente.forEach(snakepart => {
    ctx.fillRect(snakepart.x, snakepart.y, unidad, unidad);
    ctx.strokeRect(snakepart.x, snakepart.y, unidad, unidad);
});


};
function cambiarDireccion(event){

const keyPressed = event.keyCode;
const LEFT = 37;
const UP = 38;
const RIGHT = 39;
const DOWN = 40;


const vaArriba = yvelocidad === -unidad;
const vaAbajo = yvelocidad === unidad;
const vaDerecha = xvelocidad === unidad;
const vaIzquierda = xvelocidad === -unidad;


   switch(true){
    case(keyPressed === LEFT && !vaDerecha):
        xvelocidad = -unidad;
        yvelocidad = 0;
        break;
    case(keyPressed === UP && !vaAbajo):
            xvelocidad = 0;
            yvelocidad = -unidad;
            break;
    case (keyPressed === RIGHT && !vaIzquierda):
        xvelocidad = unidad;
        yvelocidad = 0;
        break;
    case (keyPressed === DOWN && !vaArriba):
            xvelocidad = 0;
            yvelocidad = unidad;
            break;
   }
};



function revisargameover(){

switch(true){
    case(serpiente[0].x < 0):
    case(serpiente[0].x >= juegoancho):
    case(serpiente[0].y < 0):
    case(serpiente[0].y >= juegoalto):
        corriendo = false;
        break;
}
for(let i = 1; i < serpiente.length; i += 1){
    if(serpiente[i].x === serpiente[0].x && serpiente[i].y === serpiente[0].y){
        corriendo = false;
    }  //aqui verifico si la cabeza de la serpiente choca con alguna parte de su cuerpo
    //como lo hago? recorro el array de la serpiente y verifico si alguna parte del cuerpo tiene las mismas coordenadas que la cabeza
}

};
function mostrargameover(){
    ctx.font = "50px MV Boli";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER!", juegoancho / 2, juegoalto / 2);
};
function reiniciarjuego(){
   clearTimeout(temporizador);
   puntuacion = 0;
   xvelocidad = unidad;
   yvelocidad = 0;
   serpiente = [
    {x:unidad * 4, y:0},
    {x:unidad * 3, y:0},
    {x:unidad * 2, y:0},
    {x:unidad, y:0},
    {x:0, y:0}
];
   juegoInicio();


};
