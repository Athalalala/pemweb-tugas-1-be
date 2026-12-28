# API Daftar Produk (Backend - ExpressJS)

## Menjalankan

```bash
npm install
npm start
```

Server berjalan di `http://localhost:3000` (atau `PORT` dari environment).

## Struktur Folder

```
src/
  index.js                     menjalankan app.listen()
  app.js                       memasang middleware dan router
  data/products.js             data awal produk (array tanpa database)
  middleware/cors.js           mengizinkan request dari frontend
  middleware/request-logger.js mencatat request lalu next()
  routes/products.routes.js    memetakan method dan path ke controller
  controllers/products.controller.js  membaca request dan mengirim response
```

## Daftar Endpoint

| Method | URL | Keterangan | Status |
| --- | --- | --- | --- |
| GET | `/products` | Menampilkan seluruh produk | 200 |
| GET | `/products/:id` | Menampilkan satu produk berdasarkan id | 200 / 404 |
| POST | `/products` | Membuat produk baru dari `name` dan `price` di body JSON | 201 / 400 |

Contoh body POST:

```json
{ "name": "Penggaris", "price": 3500 }
```

## Bukti Pengujian

```text
$ curl -i http://localhost:3000/products
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
[{"id":1,"name":"Buku","price":15000},{"id":2,"name":"Pulpen","price":5000}]

$ curl -i http://localhost:3000/products/1
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
{"id":1,"name":"Buku","price":15000}

$ curl -i http://localhost:3000/products/999
HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
{"message":"Produk tidak ditemukan"}

$ curl -i -X POST http://localhost:3000/products -H "Content-Type: application/json" -d "{\"name\":\"Penggaris\",\"price\":3500}"
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8
{"id":3,"name":"Penggaris","price":3500}
```
