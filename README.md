# Atomically Reserve the Last Item

Two separate processes try to reserve the last item in the same SQLite database file. The stock check and decrement happen in a single conditional `UPDATE`. If one row is changed, the reservation succeeds. One process succeeds; the other sees that no stock remains.

## Run

Node.js 24 or later is sufficient. No external packages are required.

```bash
npm start
```

Run `npm test` for automated verification.
