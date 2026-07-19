const express = require("express");
const router = express.Router();
const {
    createPaypalOrder,
    capturePaypalOrder
} = require("../services/paypal.service");
const { publishPaymentEvent } = require("../events/payment.bus");

router.get("/config", (req, res) => {
    res.json({
        clientId: process.env.PAYPAL_CLIENT_ID,
        currency: "USD"
    });
});

router.post("/create-order", async (req, res) => {
    try {
        const order = await createPaypalOrder();

        publishPaymentEvent("payment.created", {
            provider: "PAYPAL",
            orderId: order.id,
            status: order.status
        });

        res.json({ id: order.id });
    } catch (error) {
        publishPaymentEvent("payment.failed", {
            provider: "PAYPAL",
            reason: error.response?.data || error.message
        });
        res.status(500).json({ message: "Error creando orden PayPal" });
    }
});

router.post("/capture-order/:orderId", async (req, res) => {
    try {
        const { orderId } = req.params;
        const capture = await capturePaypalOrder(orderId);

        const eventName = capture.status === "COMPLETED"
            ? "payment.approved"
            : "payment.failed";

        publishPaymentEvent(eventName, {
            provider: "PAYPAL",
            orderId,
            status: capture.status
        });

        publishPaymentEvent("payment.confirmed", {
            provider: "PAYPAL",
            capture
        });

        res.json(capture);
    } catch (error) {
        publishPaymentEvent("payment.failed", {
            provider: "PAYPAL",
            reason: error.response?.data || error.message
        });
        res.status(500).json({ message: "Error capturando orden PayPal" });
    }
});

module.exports = router;