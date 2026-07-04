const functions = require("firebase-functions");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

// التأكد من وجود مفتاح Stripe
// if (!process.env.STRIPE_SECRET_KEY) {
//   throw new Error("STRIPE_SECRET_KEY is missing. Check functions/.env");
// }

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
// Test Route
app.get("/", (req, res) => {
  res.status(200).send("API is working");
});

// Create Payment Intent
app.post("/payments/create", async (req, res) => {
  try {
    const total = Number(req.query.total);

    if (!total || total <= 0) {
      return res.status(400).json({
        error: "Invalid payment amount",
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    logger.info("Payment Intent Created:", paymentIntent.id);

    res.status(201).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    logger.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

exports.api = functions.https.onRequest(app);