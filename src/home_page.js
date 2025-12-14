import barImg from "./imgs/homepage.jpg";

const homepageImg = document.createElement("img");
homepageImg.src = barImg;
let contentContainer = document.querySelector(`#content`)
let h2 = document.createElement("h2");
h2.innerHTML = "Come and get 'world famous' Jackson burgers."
let imgDiv = document.createElement('div');
imgDiv.classList.add("img");
let reviewDiv = document.createElement('div');
reviewDiv.classList.add("review");
let newP = document.createElement('p');
newP.textContent = '"An absolutely exquisite burger, a monumental achievement in culinary arts"';
let newP2 = document.createElement('p');
newP2.textContent = '-Bob';
reviewDiv.appendChild(newP);
reviewDiv.appendChild(newP2);
imgDiv.appendChild(reviewDiv);
imgDiv.appendChild(homepageImg);




function displayHome() {
  contentContainer.appendChild(h2);
  contentContainer.appendChild(imgDiv);
  giveCredit();
}

const footer = document.querySelector(`footer`);
function giveCredit() {
  footer.innerHTML = ``;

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

  span1.innerHTML = `Club soda photo by `;
  link1.href = `https://pixabay.com/users/stocksnap-894430/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=2584084`;
  link1.textContent = `StockSnap`;
  link2.href = `https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=2584084`;
  link2.textContent = `Pixabay`;

}

export { displayHome };