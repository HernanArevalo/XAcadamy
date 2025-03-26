module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Courts", [
      {
        name: "Court 1",
        price: 25000,
      },
      {
        name: "Court 2",
        price: 50000,
      },
      {
        name: "Court 3",
        price: 90000,
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Courts", null, {});
  },
};
