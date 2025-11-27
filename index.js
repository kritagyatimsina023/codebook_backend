import express from "express";
import jsonServer from "json-server";
import auth from "json-server-auth";
import path from "path";

const server = express();

// CORS middleware first
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  next();
});

const dbFilePath = path.join(process.cwd(), "data", "db.json");
console.log("Database file path:", dbFilePath);

const router = jsonServer.router(dbFilePath);
const middlewares = jsonServer.defaults();

// json-server-auth rewriter rules
const rules = auth.rewriter({
  products: 664, // Read for everyone, write for owner
  featured_products: 664, // Read for everyone, write for owner
  orders: 660, // Read/write for owner
  users: 600, // Read/write for owner
});

// Apply middlewares in correct order
server.use(middlewares);

// Required for json-server-auth
server.db = router.db;

// Apply auth middlewares
server.use(rules);
server.use(auth);

// Finally, use the router (ONLY ONCE)
server.use(router);

server.listen(8000, () => {
  console.log("JSON Server with Auth running at http://localhost:8000");
  console.log("Available endpoints:");
  console.log("  GET/POST /products");
  console.log("  GET/POST /featured_products");
  console.log("  GET/POST /orders");
  console.log("  GET/POST /users");
  console.log("  POST /register");
  console.log("  POST /login");
});
