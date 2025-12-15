import owner from "./imgs/owner.jpg";
import chef from "./imgs/chef.jpg";
import horse from "./imgs/horse.jpg";

const ownerImg=document.createElement(`img`);
ownerImg.src=owner;
const chefImg=document.createElement(`img`);
chefImg.src=chef;
const horseImg=document.createElement(`img`);
horseImg.src=horse;
const imgArray=[ownerImg, chefImg, horseImg];
const nameArr=[`Ronald M. Jackson`, `Alice De Laurentiis`, `Bojack the horse`];
const itemDescriptionArr=[`The illustrious founder of the esteemed Jackson Hole`,`Distinguished chef with decades of experience`,`The ever happy horse, an attraction in itself`];
const emailAddressArr=[`ronaldjackson@jackson.com`,`alicedelaurentiis@jackson.com`,`bojack@jackson.com`];

function makeContactList() {
  for (let i = 0; i < 3; ++i) {
    let itemDiv = document.createElement(`div`);
    let itemName = document.createElement(`h3`);
    itemName.innerHTML = nameArr[i];
    let itemDescription = document.createElement(`div`);
    itemDescription.innerHTML = itemDescriptionArr[i];
    let emailAddress = document.createElement(`div`)
    emailAddress.innerHTML = emailAddressArr[i];
    itemDiv.appendChild(itemName);
    itemDiv.appendChild(itemDescription);
    itemDiv.appendChild(emailAddress);
    itemContainer.appendChild(imgArray[i]);
    itemContainer.appendChild(itemDiv);
  }
}

const itemContainer = document.createElement(`div`);
itemContainer.classList.add(`menuItemContainer`);
itemContainer.classList.add(`centerIt`)

const contentContainer = document.querySelector(`#content`);

function displayContact(){
  
  contentContainer.appendChild(itemContainer);
  giveCredit();
  makeContactList();
}

export {displayContact};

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
      span1.innerHTML = `Cowboy photo by `;
      link1.href = `https://pixabay.com/users/wikiimages-1897/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=67630`;
      link1.textContent = `WikiImages`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=67630`;
      link2.textContent = `Pixabay`;
    }
    else if (i == 1) {
      span1.innerHTML = `Chef photo by `;
      link1.href = `https://pixabay.com/users/van3ssa_-13670757/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=8614629`;
      link1.textContent = `Van3ssa 🩺🎵 Desiré 🙏 Dazzy 🎹`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=8614629`;
      link2.textContent = `Pixabay`;
    }
    else {
      span1.innerHTML = `Horse photo by `;
      link1.href = `https://pixabay.com/users/cb799-6507665/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=2773926`;
      link1.textContent = `Chris Becker`;
      link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=2773926`;
      link2.textContent = `Pixabay`;
    }
  }
}