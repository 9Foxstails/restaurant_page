import french_fries from "./imgs/french_fries.jpg";
import nachos from "./imgs/nachos.jpg";
import salad from "./imgs/salad.jpg";



const frenchFriesImg = document.createElement(`img`);
frenchFriesImg.src = french_fries;
const nachosImg = document.createElement(`img`);
nachosImg.src = nachos;
const saladImg = document.createElement(`img`);
saladImg.src = salad;

const imgArray = [frenchFriesImg, nachosImg, saladImg];
const nameArr = [`Jackson Fries`, `Jackson Nachos`, `Jackson Salad`];
const itemDescriptionArr = [`Classic choice for a side`, `Mexican style nachos with homemade salsa`, `A refreshing salad for a lighter experience`];
const itemPriceArr = [`3$`, `6$`, `4$`];

const itemContainer = document.createElement(`div`);
itemContainer.classList.add(`menuItemContainer`);

const contentContainer = document.querySelector(`#content`);


function displaySide() {
  
  contentContainer.appendChild(itemContainer);
  
  giveCredit();
  makeSideList();
}

export { displaySide };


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
      span1.innerHTML = `French Fries photo by `;
      link1.href = `https://pixabay.com/users/matthiasboeckel-3930681/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=5332766`;
      link1.textContent = `Matthias Böckel`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=5332766`;
      link2.textContent = `Pixabay`;
    }
    else if (i == 1) {
      span1.innerHTML = `Nachos photo by `;
      link1.href = `https://pixabay.com/users/bknox99-19108367/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=5740731`;
      link1.textContent = `bknox99`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=5740731`;
      link2.textContent = `Pixabay`;
    }
    else {
      span1.innerHTML = `Salad photo by `;
      link1.href = `https://pixabay.com/users/andy333-1616526/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1095649`;
      link1.textContent = `Andy Walther`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1095649`;
      link2.textContent = `Pixabay`;
    }
  }
}

function makeSideList() {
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