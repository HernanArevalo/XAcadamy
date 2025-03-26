module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Reservations", [
      {
        date: new Date("2025-03-01T14:00:00"),
        Court_id: 1,
      },
      {
        date: new Date("2025-03-01T16:00:00"),
        Court_id: 2,
      },
      {
        date: new Date("2025-03-02T10:00:00"),
        Court_id: 3,
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Reservations", null, {});
  },
};
