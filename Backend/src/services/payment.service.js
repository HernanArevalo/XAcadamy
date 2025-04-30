const paymentProvider = require("../providers/payment.provider");

const createPayment = async (paymentData) => {
  console.log(paymentData);
  if (!paymentData.card_number || !paymentData.cardholder_name) {
    throw new Error("Faltan datos obligatorios del pago");
  }

  const newPayment = await paymentProvider.createPayment(paymentData);
  return newPayment;
};

const getPaymentsByReservation = async (reservation_id) => {
  if (!reservation_id) {
    throw new Error("Se requiere el ID de la reserva");
  }

  const payments = await paymentProvider.findPaymentsByReservation(reservation_id);
  return payments;
};

module.exports = {
  createPayment,
  getPaymentsByReservation,
};
