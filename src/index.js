import "./styles.css";
import {displayContact} from "./contact.js";
import { displayMenu } from "./menu.js";
import { displayHome } from "./home_page.js";
/*
1. Home page
2. Menu page
3. Contact page
4. Use js to make them
*/
const homeBtn=document.getElementById('homeButton');
const menuBtn=document.getElementById('menuButton');
const contactBtn=document.getElementById('contactButton');
const btnArray=[homeBtn,menuBtn,contactBtn];

//initialize first load of the page
displayHome();

//console.log(`whats up people`);

function switchTab(e){

  //make selected option red
  const btnArr=document.querySelectorAll(`.selectedOption`);
  
  btnArr.forEach(element=>{
    element.classList.remove('selectedOption');
    console.log(`bro`);
  });
  e.target.classList.add('selectedOption');

  //removes content from container
  let content=document.querySelector("#content");
  content.innerHTML="";

  //which button was clicked
  if(e.target.innerHTML==`Home`){
    displayHome();
  }
  else if(e.target.innerHTML=='Menu'){
    
    displayMenu();
    let content=document.querySelector(".menuItemContainer");
    content.innerHTML="";
    displayMenu();
  }
  else if(e.target.innerHTML=='Contact'){
    displayContact()
    let content=document.querySelector(".menuItemContainer");
    content.innerHTML="";
    displayContact();
  }
}

//assigns event listener to buttons
for(let i=0;i<btnArray.length;i++){
  btnArray[i].addEventListener('click', switchTab);
}

// homeBtn.addEventListener('click', switchTab);
// menuBtn.addEventListener('click', switchTab);
// contactBtn.addEventListener('click', switchTab);