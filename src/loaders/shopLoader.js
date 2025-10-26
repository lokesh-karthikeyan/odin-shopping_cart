async function shopLoader() {
  try {
    const response = await fetch('https://fakestoreapi.com/products')
    if (!response.ok) throw new Error('Failed to fetch products');
    const products = await response.json();
    return { error: false, products };
  } catch (error) {
    return { error: true, message: error.message, products: [] };
  }
}

export default shopLoader
