//import
import cheeseburger from "./imgs/cheeseburger.jpg";
import hamburger from "./imgs/hamburger.jpg";
import veggie_burger from "./imgs/veggie_burger.jpg";

//img stuff
const cheeseburgerImg = document.createElement(`img`);
cheeseburgerImg.src = cheeseburger;
const hamburgerImg = document.createElement(`img`);
hamburgerImg.src = hamburger;
const veggieBurgerImg = document.createElement(`img`);
veggieBurgerImg.src = veggie_burger;
const imgArray = [cheeseburgerImg, hamburgerImg, veggieBurgerImg];
const nameArr = [`Jackson Cheeseburger`, `Jackson Burger`, `Jackson Veggie Burger`];
const itemDescriptionArr = [`Jackson Burger with extra cheese`, `The world famous Jackson Burger`, `A new take on Jackson Burger for those craving an alternative`];
const itemPriceArr = [`6$`, `5$`, `7$`];


const itemContainer = document.createElement(`div`);
itemContainer.classList.add(`menuItemContainer`);

const contentContainer = document.querySelector(`#content`);

function displayBurger() {
  
  contentContainer.appendChild(itemContainer);

  giveCredit();
  makeBurgerList();
}

export { displayBurger };


//footer stuff, giving credit
const footer = document.querySelector(`footer`);

function giveCredit() {
  footer.innerHTML = ``;
  for (let i = 0; i < 3; ++i) {
    let newDiv = document.createElement(`div`);
    let newP = document.createElement(`p`);
    let span1 = document.createElement(`span`);
    let link1 = document.createElement('a');
    let span2 = document.createElement(`span`);
    span2.innerHTML = ` from `;
    let link2 = document.createElement(`a`);

    newP.appendChild(span1);
    newP.appendChild(link1);
    newP.appendChild(span2);
    newP.appendChild(link2);
    newDiv.appendChild(newP);
    footer.appendChild(newDiv);
    if (i == 0) {
      span1.innerHTML = `Cheeseburger photo by `;
      link1.href = `https://pixabay.com/users/leonardovieira260998-22718327/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=7191900`;
      link1.textContent = `leonardovieira260998`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=7191900`;
      link2.textContent = `Pixabay`;
    }
    else if (i == 1) {
      span1.innerHTML = `Hamburger photo by `;
      link1.href = `https://pixabay.com/users/brenkee-2021352/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1281855`;
      link1.textContent = `Benjamin Balazs`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1281855`;
      link2.textContent = `Pixabay`;
    }
    else {
      span1.innerHTML = `Veggie burger photo by `;
      link1.href = `https://pixabay.com/users/lysindamond-8915664/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=3381723`;
      link1.textContent = `lysindamond`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=3381723`;
      link2.textContent = `Pixabay`;
    }
  }
}

//fill menu with burgers
function makeBurgerList() {
  for (let i = 0; i < 3; ++i) {
    let itemDiv = document.createElement(`div`);
    let itemName = document.createElement(`h3`);
    itemName.innerHTML = nameArr[i];
    let itemDescription = document.createElement(`div`);
    itemDescription.innerHTML = itemDescriptionArr[i];
    let itemPrice = document.createElement(`div`)
    itemPrice.innerHTML = itemPriceArr[i];
    itemDiv.appendChild(itemName);
    itemDiv.appendChild(itemDescription);
    itemDiv.appendChild(itemPrice);
    itemContainer.appendChild(imgArray[i]);
    itemContainer.appendChild(itemDiv);
  }
}