const products = require('../data/products');

function getProducts(req, res) {
  res.status(200).json(products);
}

function getProductById(req, res) {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }

  return res.status(200).json(product);
}

function createProduct(req, res) {
  const { name, price } = req.body;

  if (typeof name !== 'string' || !name.trim() || typeof price !== 'number') {
    return res.status(400).json({ message: 'name dan price wajib diisi dengan benar' });
  }

  const newId = products.length > 0 ? Math.max(...products.map((item) => item.id)) + 1 : 1;
  const product = { id: newId, name: name.trim(), price };
  products.push(product);

  return res.status(201).json(product);
}

module.exports = { getProducts, getProductById, createProduct };
