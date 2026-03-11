import sqlite3 from "sqlite3"

const db = new sqlite3.Database("./database.db")

db.serialize(()=>{

  db.run(`
    CREATE TABLE IF NOT EXISTS users(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT,
      password TEXT,
      avatar TEXT
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS posts(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user TEXT,
      avatar TEXT,
      text TEXT,
      image TEXT,
      likes INTEGER,
      date TEXT
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS comments(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      postId INTEGER,
      user TEXT,
      avatar TEXT,
      text TEXT,
      date TEXT
    )
  `)

})

export default db