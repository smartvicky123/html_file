const buttonE1 = document.getElementById("roll-button");
const diceE1 = document.getElementById("dice")
const rollHistory = document.getElementById("roll-history")

const diceFace = ["	&#9856;", "	&#9857;","&#9858;", "&#9859;", "&#9860;", "&#9861;" ];

buttonE1.addEventListener("click", ()=>{
    const randomIndex = Math.floor(Math.random()*6) ;
    const currentFace = diceFace[randomIndex];
    const diceNumber = randomIndex + 1  ;
    diceE1.innerHTML = currentFace;

    // re-trigger animation 
    diceE1.classList.remove("roll-animation");
    void diceE1.offsetWidth;
    diceE1.classList.add("roll-animation")


    // add the history with actula dice number
    const listItem = document.createElement("li");
    listItem.innerHTML =`Rolled ${diceNumber}  ${currentFace}`;
    rollHistory.prepend(listItem)



}

)

  