const paymentService = require("../services/payment.service");

const createPayment = async (req, res) => {
  try {
    const paymentData = req.body;

    const newPayment = await paymentService.createPayment(paymentData);
    res.status(201).json(newPayment);
  } catch (error) {
    res.status(500).json({ message: "Error al crear el pago", error: error.message });
  }
};

const getPaymentsByReservation = async (req, res) => {
  try {
    const { reservation_id } = req.params;

    const payments = await paymentService.getPaymentsByReservation(reservation_id);
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener pagos", error: error.message });
  }
};

module.exports = {
  createPayment,
  getPaymentsByReservation,
};

