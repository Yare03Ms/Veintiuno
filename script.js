let mazo=[]

let figuras=["C","D","H","S"]

let alfabeticos=["A","J","Q","K"]

let cartas_jugador=[]
let cartas_pc=[]

let puntucion_jugador=0
let puntucion_pc=0

const boton_iniciar_juego=
document.getElementById("boton_juego_nuevo")

const boton_pedir=
document.getElementById("boton_pedir_carta")

const boton_parar=
document.getElementById("boton_parar")

const mesa_jugador=
document.getElementById("cartas_jugador")

const mesa_pc=
document.getElementById("cartas_pc")

const puntos_jugador=
document.getElementById("puntos_jugador")

const puntos_pc=
document.getElementById("puntos_pc")

const resultado=
document.getElementById("resultado")


const suma=(cartas)=>{

let total=0
let ases=0

cartas.map((carta)=>{

let valor=parseInt(carta)

if(valor){

total+=valor

}

else{

if(carta[0]=="A"){

total+=11
ases++

}

else{

total+=10

}

}

})

while(total>21&&ases>0){

total-=10
ases--

}

return total

}


const crear_mazo=()=>{

mazo=[]

for(let figura of figuras){

for(let valor=2;valor<=10;valor++){

mazo.push(`${valor}${figura}`)

}

}

for(let figura of figuras){

for(let letra of alfabeticos){

mazo.push(`${letra}${figura}`)

}

}

mazo=_.shuffle(mazo)

reiniciar()

}


const dibujar=(carta,mesa)=>{

const carta_img=
document.createElement("img")

carta_img.src=
`assets/cartas/${carta}.png`

carta_img.classList.add(
"carta"
)

mesa.append(
carta_img
)

}


const pedir_jugador=()=>{

let carta=mazo.pop()

cartas_jugador.push(
carta
)

dibujar(
carta,
mesa_jugador
)

puntucion_jugador=
suma(
cartas_jugador
)

puntos_jugador.innerText=
puntucion_jugador

if(
puntucion_jugador>21
){

terminar()

}

}


const turno_pc=()=>{

while(

puntucion_pc<17
&&
puntucion_jugador<=21

){

let carta=
mazo.pop()

cartas_pc.push(
carta
)

dibujar(
carta,
mesa_pc
)

puntucion_pc=
suma(
cartas_pc
)

puntos_pc.innerText=
puntucion_pc

}

}


const terminar=()=>{

boton_pedir.disabled=true

boton_parar.disabled=true

turno_pc()

if(

puntucion_jugador>21

){

resultado.innerText=
"Gana PC"

}

else if(

puntucion_pc>21

||

puntucion_jugador>
puntucion_pc

){

resultado.innerText=
"Gana Jugador"

}

else if(

puntucion_pc>
puntucion_jugador

){

resultado.innerText=
"Gana PC"

}

else{

resultado.innerText=
"Empate"

}

}


const reiniciar=()=>{

mesa_jugador.innerHTML=""

mesa_pc.innerHTML=""

cartas_jugador=[]

cartas_pc=[]

puntucion_jugador=0

puntucion_pc=0

puntos_jugador.innerText=0

puntos_pc.innerText=0

resultado.innerText=""

boton_pedir.disabled=false

boton_parar.disabled=false

}


boton_iniciar_juego
.addEventListener(
"click",
crear_mazo
)

boton_pedir
.addEventListener(
"click",
pedir_jugador
)

boton_parar
.addEventListener(
"click",
terminar
)

crear_mazo()

