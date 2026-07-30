const Client = require("../models/Client");
const Subscription = require("../models/Subscription");
const Session = require("../models/Session");
const Payment = require("../models/Payment");

const getMonthlyReport = async (req, res) => {
  try {
    const { clientId } = req.params;

    const client = await Client.findById(clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      });
    }

    const subscription = await Subscription.findOne({ client: clientId });

    const sessions = await Session.find({ client: clientId });

    const payments = await Payment.find({ client: clientId });

    const completedSessions = sessions.filter(
      (s) => s.status === "Completed"
    ).length;

    const missedSessions = sessions.filter(
      (s) => s.status === "Missed"
    ).length;

    const totalPaid = payments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );

    res.status(200).json({
      success: true,
      report: {
        client,
        subscription,
        totalSessions: sessions.length,
        completedSessions,
        missedSessions,
        totalPaid,
        payments,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getMonthlyReport,
};