const localStorageSimulator = require('../mocks/localStorageSimulator');
const saveCartItems = require('../helpers/saveCartItems');

localStorageSimulator('setItem');

describe('4 - Teste a função saveCartItems', () => {
  it('Testa se localStorage.setItem é chamado', () => {
    saveCartItems()
    expect(localStorage.setItem).toHaveBeenCalled()
  })
  it('Testa se localStorage é chaamdo com os parâmetros cartItems e o argumento passado pela função', () => {
    saveCartItems('<ol><li>Item</li></ol>')
    expect(localStorage.setItem).toHaveBeenCalledWith('cartItems', '<ol><li>Item</li></ol>')
  })
});
