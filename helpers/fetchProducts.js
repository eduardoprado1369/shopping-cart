function testArgument(search) {
if (!search) {
  throw new Error('You must provide an url');
}
}

const fetchProducts = async (argument) => {
  try {
    testArgument(argument);
    const initialURL = 'https://api.mercadolibre.com/sites/MLB/search?q=';
    const fetchComputador = await fetch(`${initialURL}${argument}`);
    const fetchComputadorJSON = await fetchComputador.json();
    const finalResults = fetchComputadorJSON.results;
    return finalResults;
} catch (error) {
  throw error.message;
 }
};

if (typeof module !== 'undefined') {
  module.exports = {
    fetchProducts,
 };
}
