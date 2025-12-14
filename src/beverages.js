import club_soda from "./imgs/club_soda.jpg";
import soda from "./imgs/soda.jpg";
import lemonade from "./imgs/lemonade.jpg";

//img stuff
const clubSodaImg=document.createElement(`img`);
clubSodaImg.src=club_soda;
const sodaImg=document.createElement(`img`);
sodaImg.src=soda;
const lemonadeImg=document.createElement(`img`);
lemonadeImg.src=lemonade;
const imgArray=[clubSodaImg, sodaImg, lemonadeImg];
const nameArr=[`Jackson Club Soda`,`Coca-Cola`,`Jackson Lemonade`];
const itemDescriptionArr=[`A refreshing glass of carbonated water with a slice of lemon`, `A classic selection of Coca-Cola, Sprite, or Fanta`,`A lemonade made in house with Jackson spin on it`];
const itemPriceArr=[`3$`,`4$`,`7$`];

const itemContainer = document.createElement(`div`);
itemContainer.classList.add(`menuItemContainer`);

const contentContainer = document.querySelector(`#content`);

function displayBeverage(){
  
  contentContainer.appendChild(itemContainer);

  giveCredit();
  makeBeverageList();
}

export {displayBeverage};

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
      span1.innerHTML = `Club soda photo by `;
      link1.href = `https://pixabay.com/users/stevepb-282134/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=907124`;
      link1.textContent = `Steve Buissinne`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=907124`;
      link2.textContent = `Pixabay`;
    }
    else if (i == 1) {
      span1.innerHTML = `Soda photo by `;
      link1.href = `https://pixabay.com/users/byrev-23277/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=87966`;
      link1.textContent = `Emilian Robert Vicol`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=87966`;
      link2.textContent = `Pixabay`;
    }
    else {
      span1.innerHTML = `Lemonade photo by `;
      link1.href = `https://pixabay.com/users/phototora-4020733/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=9715105`;
      link1.textContent = `phototora`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=9715105`;
      link2.textContent = `Pixabay`;
    }
  }
}

function makeBeverageList() {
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