const Subscription = require("../models/Subscription");

// Create Subscription
const createSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.create(req.body);

    res.status(201).json({
      success: true,
      message: "Subscription created successfully",
      data: subscription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Subscriptions
const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find()
      .populate("client")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSubscription,
  getSubscriptions,
};