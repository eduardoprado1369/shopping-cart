// const { fetchItem } = require("./helpers/fetchItem");

// const saveCartItems = require("./helpers/saveCartItems");

// const saveCartItems = require("./helpers/saveCartItems");

// const getSavedCartItems = require("./helpers/getSavedCartItems");

// const getSavedCartItems = require('./helpers/getSavedCartItems');

// const { fetchItem } = require("./helpers/fetchItem");

function createProductImageElement(imageSource) {
  const img = document.createElement('img');
  img.className = 'item__image';
  img.src = imageSource;
  return img;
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
}

function createCartItemElement({ sku, name, salePrice }) {
  const cartItemSection = document.getElementsByClassName('cart__items');
  const li = document.createElement('li');
  li.className = 'cart__item';
  li.innerText = `SKU: ${sku} | NAME: ${name} | PRICE: $${salePrice}`;
  li.addEventListener('click', cartItemClickListener);
  cartItemSection[0].appendChild(li);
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

async function getElementId() {
const itemAdd = document.getElementsByClassName('item__add');
for (let index = 0; index < itemAdd.length; index += 1) {
  itemAdd[index].addEventListener('click', async (event) => {
  const itemInfo = await getItemInfo(event);
  const { id: sku, title: name, base_price: salePrice } = itemInfo;
  const skuTitleSalePrice = { sku, name, salePrice };
  createCartItemElement(skuTitleSalePrice);
  });
  }
}

function refreshesCart() {
const itemAdd = document.getElementsByClassName('item__add');
const cartItemSection = document.getElementsByClassName('cart__items');
for (let index = 0; index < itemAdd.length; index += 1) {
itemAdd[index].addEventListener('click', () => {
saveCartItems(cartItemSection[0].innerText);
});
}
}

window.onload = async () => {
 await makeProducts('computador');
 await getElementId();
 const cartItemSection = document.getElementsByClassName('cart__items');
 console.log(cartItemSection[0].innerText);
 // await saveCartItems(cartItemSection[0].innerText);
 // await getSavedCartItems();
 refreshesCart();
};