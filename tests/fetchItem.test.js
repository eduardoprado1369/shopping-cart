require('../mocks/fetchSimulator');
const { fetchItem } = require('../helpers/fetchItem');
const item = require('../mocks/item');

describe('2 - Teste a função fecthItem', () => {
  it('Testa se fecthItem é uma função', () => {
    expect(typeof fetchItem).toEqual('function')
  })
  it('Testa se fetch foi chamada ao passar o argumento MLB1615760527', () => {
    fetchItem('MLB1615760527')
    
    expect(fetch).toHaveBeenCalled()
  })
  it('Testa se a função fetch usa o endpoint do API do Mercado Livre', () => {
    fetchItem('MLB1615760527')

    expect(fetch).toHaveBeenCalledWith('https://api.mercadolibre.com/items/MLB1615760527')
  })
  it('Testa se fetchItem(MLB1615760527) é igual a computadorSearch', async () => {
    expect(await fetchItem('MLB1615760527')).toEqual(item)
    
  })
  it('Testa se lança um erro quando não tem parâmetro', async () => {
    try {
      await fetchItem()
    }
    catch (error) {
      expect(error.message).toEqual("You must provide an url")
    }
  })
});
