function createProductImageElement(imageSource) {
  const img = document.createElement('img');
  img.className = 'item__image';
  img.src = imageSource;
  return img;
}

function updateLocalStorage() {
  const cartItemSection = document.getElementsByClassName('cart__items');
  // saveCartItems(cartItemSection[0].innerText);
  saveCartItems(cartItemSection[0].innerHTML);
}

function createCustomElement(element, className, innerText) {
  const e = document.createElement(element);
  e.className = className;
  e.innerText = innerText;
  return e;
}

function createProductItemElement({ sku, name, image }) {
  const section = document.createElement('section');
  section.className = 'item';
  const itemsSection = document.getElementsByClassName('items');

  section.appendChild(createCustomElement('span', 'item__sku', sku));
  section.appendChild(createCustomElement('span', 'item__title', name));
  section.appendChild(createProductImageElement(image));
  section.appendChild(createCustomElement('button', 'item__add', 'Adicionar ao carrinho!'));
  itemsSection[0].appendChild(section);

  return section;
}

function getSkuFromProductItem(item) {
  return item.querySelector('span.item__sku').innerText;
}

function cartItemClickListener(event) {
    event.target.remove();
    updateLocalStorage();
}

function calculatePrice(salePrice) {
  // const totalPrice = 
  // const totalPrice = document.getElementsByClassName('total-price');
  // const priceNumberValue = totalPrice[0].innerText.replace(/\D/g, '');
  // console.log(priceNumberValue);
  totalPrice[0].innerHTML = `Subtotal: <strong>${salePrice.toLocaleString('pt-BR',
  { style: 'currency', currency: 'BRL' })}</strong>`;
  }

function createCartItemElement({ sku, name, salePrice }) {
  const cartItemSection = document.getElementsByClassName('cart__items');
  const li = document.createElement('li');
  // console.log(salePrice.toString());
  li.className = 'cart__item';
  li.innerText = `SKU: ${sku} | NAME: ${name} | PRICE: $${salePrice}`;
  li.addEventListener('click', cartItemClickListener);
  cartItemSection[0].appendChild(li);
  const cartItem = document.getElementsByClassName('cart__item');
  // console.log(cartItem);
  // console.log(salePrice);
  // calculatePrice(salePrice);
  return li;
}
async function makeProducts(productName) {
  const products = await fetchProducts(productName);
  return products.forEach((product) => {
  const { id: sku, title: name, thumbnail: image } = product;
  const skuTitleImage = { sku, name, image };
  createProductItemElement(skuTitleImage);
  });
}

function getItemInfo(event) {
  const productId = event.target.previousSibling.previousSibling.previousSibling.innerText;
  return fetchItem(productId);
}

// function updateLocalStorage() {
//   const cartItemSection = document.getElementsByClassName('cart__items');
//   // saveCartItems(cartItemSection[0].innerText);
//   saveCartItems(cartItemSection[0].innerText);
// }

async function getElementId() {
const itemAdd = document.getElementsByClassName('item__add');
for (let index = 0; index < itemAdd.length; index += 1) {
  itemAdd[index].addEventListener('click', async (event) => {
  const itemInfo = await getItemInfo(event);
  const { id: sku, title: name, price: salePrice } = itemInfo;
  const skuTitleSalePrice = { sku, name, salePrice };
  createCartItemElement(skuTitleSalePrice);
  updateLocalStorage();
  });
  }
}

// function updateLocalStorage() {
//   const cartItemSection = document.getElementsByClassName('cart__items');
//   // saveCartItems(cartItemSection[0].innerText);
//   saveCartItems(cartItemSection[0].innerText);
// }

// function refreshesCart() {
// const itemAdd = document.getElementsByClassName('item__add');
// for (let index = 0; index < itemAdd.length; index += 1) {
// itemAdd[index].addEventListener('click', () => {
// updateLocalStorage();
// });
// }
// }

function getLocalStorageItems() {
const cartItemSection = document.getElementsByClassName('cart__items');
// console.log(cartItemSection.children);
for (let index = 0; index < cartItemSection.length; index += 1) {
cartItemSection[index].addEventListener('click', cartItemClickListener);
}
const savedItems = getSavedCartItems();
cartItemSection[0].innerHTML = savedItems;
console.log(cartItemSection[0]);
// localStorage.getItem('cartItems');
// console.log(localStorage.getItem('cartItems'));
// console.log(getSavedCartItems());
}

function makeCartEmpty() {
const emptyButton = document.getElementsByClassName('empty-cart');
const cartItemSection = document.getElementsByClassName('cart__items');
emptyButton[0].addEventListener('click', () => {
localStorage.clear();
cartItemSection[0].innerHTML = '';
});
}

// function calculatePrice(salePrice) {
// const totalPrice = document.getElementsByClassName('total-price');
// totalPrice[0].innerText = 'teste'; 
// }
// const cartItem = document.getElementsByClassName('cart__item');
 // console.log(cartItem);

const cartItemSection = document.getElementsByClassName('cart__items');
setTimeout(() => console.log(cartItemSection[0].children), 3000);

window.onload = async () => {
 await makeProducts('computador');
 await getElementId();
 // const cartItemSection = document.getElementsByClassName('cart__items');
 console.log(cartItemSection[0].innerText);
 // await saveCartItems(cartItemSection[0].innerText);
 // await getSavedCartItems();
 getLocalStorageItems();
 makeCartEmpty();
 saveCartItems(cartItemSection[0].innerHTML);
};