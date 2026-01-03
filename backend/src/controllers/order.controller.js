const Order = require("../models/Order");

exports.create = async (req, res) => {
  try {
    const { userId, productIds, totalAmount } = req.body;

    if (!userId || !productIds?.length || !totalAmount) {
      return res.status(400).json({
        message: "userId, productIds and totalAmount are required"
      });
    }

    const order = await Order.create({
      userId,
      productIds,
      totalAmount
    });

    return res.status(201).json({
      success: true,
      data: order
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      rows: orders,
      count: orders.length
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({
      success: true,
      data: order
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({
      success: true,
      data: order
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Order deleted"
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
