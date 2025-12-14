import cheeseburger from "./imgs/cheeseburger.jpg"
import { displayBurger } from "./burgers";
import { displaySide } from "./sides";
import { displayBeverage } from "./beverages";

const cheeseburgerImg = document.createElement(`img`);
cheeseburgerImg.src = cheeseburger;
const beverageBtn = document.createElement(`button`);
beverageBtn.innerHTML = 'Beverages';
const burgerBtn = document.createElement(`button`);
burgerBtn.innerHTML = 'Burgers';
const sideBtn = document.createElement(`button`);
sideBtn.innerHTML = 'Sides';
const btnArray = [burgerBtn, sideBtn, beverageBtn];

let tmpPointer=burgerBtn;
let contentContainer = document.querySelector(`#content`);

function assignBtnClass(btn) {
  btn.classList.add('foodBtn');
}
function menuOption(e) {

  
  //
  let content=document.querySelector(".menuItemContainer");
  
  if(content!=null){
    content.innerHTML="";
    contentContainer.removeChild(contentContainer.lastChild);
  }
  

  //make selected option red
  tmpPointer.classList.remove(`selectedOption`);
  e.target.classList.add('selectedOption');
  tmpPointer = e.target;

  if (e.target.innerHTML == `Burgers`) {
    displayBurger();
  }
  else if(e.target.innerHTML==`Sides`){
    displaySide();
  }
  else if(e.target.innerHTML==`Beverages`){
    displayBeverage();
  }
}

const buttonContainer = document.createElement(`div`);
buttonContainer.classList.add(`btnContainer`);
for (let i = 0; i < btnArray.length; ++i) {
  assignBtnClass(btnArray[i]);
  btnArray[i].addEventListener('click', menuOption);
  buttonContainer.appendChild(btnArray[i]);

}






function displayMenu() {
  contentContainer.appendChild(buttonContainer);
  giveCredit();
  displayBurger();
}

export { displayMenu };

//initialize first time
//displayBurger();

const footer = document.querySelector(`footer`);
function giveCredit(){
  footer.innerHTML=``;
}