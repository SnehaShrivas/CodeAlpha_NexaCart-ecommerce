const express = require("express");
const router = express.Router();
const Subscriber = require("../models/subscribe");

// @route   POST /api/subscribe
// @desc    Subscribe user to newsletter
// @access  Public
router.post("/subscribe", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    // Check if email already exists
    const subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
      return res.status(400).json({
        message: "Email is already subscribed",
      });
    }

    // Create new subscriber
    const newSubscriber = new Subscriber({
      email,
    });

    await newSubscriber.save();

    res.status(201).json({
      message: "Successfully subscribed to the newsletter!",
    });
  } catch (error) {
    console.error("Subscribe Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;