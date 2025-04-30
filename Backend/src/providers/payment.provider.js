const db = require("../database");
const { QueryTypes } = require("sequelize");

const createPayment = async (data) => {
  const {
    card_number,
    cardholder_name,
    expiration_month,
    expiration_year,
    security_code,
    reservation_id,
  } = data;

  const sql = `
    INSERT INTO "Payments" 
    (card_number, cardholder_name, expiration_month, expiration_year, security_code, reservation_id, "createdAt", "updatedAt")
    VALUES 
    ($card_number, $cardholder_name, $expiration_month, $expiration_year, $security_code, $reservation_id, NOW(), NOW())
    RETURNING *;
  `;

  const [payment] = await db.query(sql, {
    bind: {
      card_number,
      cardholder_name,
      expiration_month,
      expiration_year,
      security_code,
      reservation_id,
    },
    type: QueryTypes.INSERT,
  });

  return payment;
};

const findPaymentsByReservation = async (reservation_id) => {
  const sql = `
    SELECT * FROM "Payments"
    WHERE reservation_id = $reservation_id
    ORDER BY "createdAt" DESC;
  `;

  const payments = await db.query(sql, {
    bind: { reservation_id },
    type: QueryTypes.SELECT,
  });

  return payments;
};

module.exports = {
  createPayment,
  findPaymentsByReservation,
};
