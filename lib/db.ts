import Database from "better-sqlite3"
import path from "path"

let db: Database.Database

export function getDb() {
  if (!db) {
    const dbPath = path.join(process.cwd(), "ecommerce.db")
    db = new Database(dbPath)
    db.pragma("journal_mode = WAL")
  }
  return db
}

export function initializeDb() {
  const database = getDb()

  // Create products table
  database.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT NOT NULL,
      description TEXT
    )
  `)

  // Create cart table
  database.exec(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `)

  // Seed products if empty
  const productCount = database.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number }
  if (productCount.count === 0) {
    const stmt = database.prepare(`
      INSERT INTO products (name, price, image, description) VALUES (?, ?, ?, ?)
    `)

    const products = [
      ["Wireless Headphones", 79.99, "/wireless-headphones.png", "Premium noise-cancelling headphones"],
      ["USB-C Cable", 12.99, "/usb-c-cable.jpg", "Fast charging USB-C cable"],
      ["Phone Stand", 24.99, "/phone-stand.jpg", "Adjustable phone stand for desk"],
      ["Laptop Bag", 49.99, "/laptop-bag.jpg", "Durable laptop carrying bag"],
      ["Wireless Mouse", 34.99, "/wireless-mouse.png", "Ergonomic wireless mouse"],
      ["Screen Protector", 9.99, "/screen-protector.png", "Tempered glass screen protector"],
      ["Keyboard", 89.99, "/mechanical-keyboard.png", "Mechanical gaming keyboard"],
      ["Monitor Stand", 39.99, "/monitor-stand.jpg", "Adjustable monitor stand"],
    ]

    for (const product of products) {
      stmt.run(...product)
    }
  }
}
