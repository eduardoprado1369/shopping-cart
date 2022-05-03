require('../mocks/fetchSimulator');
const { fetchProducts } = require('../helpers/fetchProducts');
const computadorSearch = require('../mocks/search');

describe('1 - Teste a função fecthProducts', () => {
  it('Testa se fecthProducts é uma função', () => {
    expect(typeof fetchProducts).toEqual('function')
  })
  it('Testa se Fetch foi chamada ao passar o argumento computador', async () => {
    fetchProducts('computador')
    
    expect(fetch).toHaveBeenCalled()
  })
  it('Testa se a função fetch usa o endpoint do API do Mercado Livre', () => {
    fetchProducts('computador')

    expect(fetch).toHaveBeenCalledWith('https://api.mercadolibre.com/sites/MLB/search?q=computador')
  })
  it('Testa se fetchProducts(computador) é igual a computadorSearch', async () => {
    expect(await fetchProducts('computador')).toEqual(computadorSearch.results)
    
  })
  it('Testa se lança um erro quando não tem parâmetro', async () => {
    try {
      await fetchProducts()
    }
    catch (error) {
      expect(error).toEqual("You must provide an url")
    }
    // expect(await fetchProducts()).rejects.toThrow("You must provide an url")
  })
});
