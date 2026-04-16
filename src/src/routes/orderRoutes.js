import express from "express";
import db from "../db.js";
import { verifyToken } from "../middleware/authmiddleware.js";

const router = express.Router();

//Create order
router.post("/submit", async (req, res) => {
  const {
    name,
    phoneNumber,
    location,
    locationDetail,
    roomNumber,
    basketSize,
    price,
    transID,
  } = req.body;

  // basic validation
  if (!name || !phoneNumber || !location || !price) {
    return res
      .status(400)
      .json({ message: "name, phoneNumber, location and price are required" });
  }

  try {
    await db.run(
      `INSERT INTO orders (name, phoneNumber, location, locationDetail, roomNumber, basketSize, transID, price)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        phoneNumber,
        location,
        locationDetail,
        roomNumber,
        basketSize,
        transID,
        price,
      ]
    );
    return res.status(201).json({ message: "Order submitted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "could not submit order" });
  }
});

// View all orders
router.get("/view/all", async (req, res) => {
  try {
    const orders = await db.all(`SELECT * FROM orders`);
    if (!orders || orders.length === 0)
      return res.status(404).json({ message: "No orders found" });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "something went wrong getting orders" });
  }
});

//View single order
router.get("/view/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const order = await db.get(`SELECT * FROM orders WHERE id = ?`, [id]);
    if (!order)
      return res.status(404).json({ message: "No order with that id found" });
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "something went wrong getting order" });
  }
});

// Filter by status
router.get("/view/status/:status", async (req, res) => {
  const { status } = req.params;
  try {
    const orders = await db.all(`SELECT * FROM orders WHERE status = ?`, [
      status,
    ]);
    if (!orders || orders.length === 0)
      return res
        .status(404)
        .json({ message: `No orders with status "${status}" found` });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "something went wrong getting orders" });
  }
});

// accept order
router.get("/acceptOrder/:id", verifyToken, async (req, res) => {
  const orderId = req.params.id;
  try {
    const result = await db.run(
      `UPDATE orders SET status = "accepted" WHERE status = "pending" AND id = ?`,
      [orderId]
    );
    if (result.changes === 0)
      return res
        .status(404)
        .json({ message: "Order not found or not in pending state" });
    res.json({
      message: "Order accepted successfully (deprecated GET endpoint)",
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "there was a problem accepting the order" });
  }
});

// complete order
router.get("/completeOrder/:id", verifyToken, async (req, res) => {
  const orderId = req.params.id;
  try {
    const result = await db.run(
      `UPDATE orders SET status = "completed" WHERE status = "accepted" AND id = ?`,
      [orderId]
    );
    if (result.changes === 0)
      return res
        .status(404)
        .json({ message: "Order not found or not in accepted state" });
    res.json({
      message: "Order completed successfully (deprecated GET endpoint)",
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "there was a problem completing the order" });
  }
});

//Delete completed orders
router.delete("/delete/completed", verifyToken, async (req, res) => {
  try {
    const result = await db.run(
      `DELETE FROM orders WHERE status = "completed"`
    );
    if (result.changes === 0)
      return res.status(404).json({ message: "No completed orders found" });
    res.json({
      message: `${result.changes} completed order(s) deleted successfully`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "could not delete order(s)" });
  }
});

//Delete single order by id
router.delete("/delete/:id", verifyToken, async (req, res) => {
  const orderId = req.params.id;
  try {
    const result = await db.run(`DELETE FROM orders WHERE id = ?`, [orderId]);
    if (result.changes === 0)
      return res.status(404).json({ message: "No order found with that id" });
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "could not delete order" });
  }
});

export default router;
