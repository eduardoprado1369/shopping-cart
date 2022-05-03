const fetchItem = async (buttonProductId) => {
if (!buttonProductId) {
  throw new Error('You must provide an url');
}
const initialURL = 'https://api.mercadolibre.com/items/';
const fetchItemById = await fetch(`${initialURL}${buttonProductId}`);
const fetchItemByIdJSON = await fetchItemById.json();
// console.log(fetchItemByIdJSON);
return fetchItemByIdJSON;
};

if (typeof module !== 'undefined') {
  module.exports = {
    fetchItem,
  };
}

// const getProduct = async (buttonProductId) => {
// const initialURL = 'https://api.mercadolibre.com/items/';
// const fetchItemById = await fetch(`${initialURL}${buttonProductId}`);
// const fetchItemByIdJSON = await fetchItemById.json();
// return fetchItemByIdJSON;
// };

// const fetchItem = () => {
// const itemAdd = document.getElementsByClassName('item__add');
// const teste = setTimeout(() => { 
//   for (let index = 0; index < itemAdd.length; index += 1) {
// itemAdd[index].addEventListener('click', (event) => {
// const productId = event.target.previousSibling.previousSibling.previousSibling.innerText;
// getProduct(productId);
// });
// }
// }, 100);
// console.log(teste);
// itemAdd.forEach((item) => console.log(item));
// };
