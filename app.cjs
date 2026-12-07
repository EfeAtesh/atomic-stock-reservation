const { DatabaseSync } = require('node:sqlite');
const { execFile } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { promisify } = require('node:util');

const run = promisify(execFile);

function reserve(file) {
  const db = new DatabaseSync(file, { timeout: 2000 });
  try {
    const result = db.prepare(
      'UPDATE stock SET quantity = quantity - 1 WHERE sku = ? AND quantity > 0'
    ).run('last-one');
    return result.changes === 1;
  } finally {
    db.close();
  }
}

async function demo() {
  const dir = mkdtempSync(join(tmpdir(), 'atomic-stock-'));
  const file = join(dir, 'stock.db');
  const db = new DatabaseSync(file);
  try {
    db.exec(`
      CREATE TABLE stock (
        sku TEXT PRIMARY KEY,
        quantity INTEGER NOT NULL CHECK (quantity >= 0)
      );
      INSERT INTO stock VALUES ('last-one', 1);
    `);

    const calls = await Promise.allSettled(Array.from({ length: 2 }, () =>
      run(process.execPath, [__filename, 'reserve', file])));
    const results = calls.map(call => {
      if (call.status === 'rejected') throw call.reason;
      return call.value.stdout.trim();
    });

    return {
      results,
      remaining: db.prepare('SELECT quantity FROM stock').get().quantity
    };
  } finally {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

if (require.main === module) {
  if (process.argv[2] === 'reserve') {
    console.log(reserve(process.argv[3]) ? 'reserved' : 'sold out');
  } else {
    demo().then(result => console.log(result)).catch(error => {
      console.error(error);
      process.exitCode = 1;
    });
  }
}

module.exports = { demo };
