# Son ürünü atomik olarak ayırma

İki ayrı süreç aynı SQLite dosyasında son ürünü almaya çalışır. Stok kontrolü ve azaltma tek koşullu UPDATE içindedir. Etkilenen satır sayısı bir ise rezervasyon başarılıdır. Bir süreç başarılı olur, diğeri stok kalmadığını görür.

## Çalıştırma

Node.js 24 veya üstü yeterli. Harici paket kurulumu gerekmez.

```bash
npm start
```

Otomatik doğrulama için `npm test` çalıştır.
