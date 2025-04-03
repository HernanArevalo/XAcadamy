module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert roles
    const [rolePlayer, roleManager] = await queryInterface.bulkInsert(
      "Roles",
      [{ name: "player" }, { name: "manager" }],
      { returning: true }
    );

    // Insert users
    const [player1, player2, manager1] = await queryInterface.bulkInsert(
      "Users",
      [
        {
          firstname: "Alice",
          lastname: "Smith",
          email: "alice@gmail.com",
          phone: "5487999",
          role_id: rolePlayer.id,
          password: "$argon2id$v=19$m=4096,t=3,p=1$...",
        },
        {
          firstname: "Jhon",
          lastname: "McEnroe",
          email: "jhon@gmail.com",
          phone: "5487999",
          role_id: rolePlayer.id,
          password: "$argon2id$v=19$m=4096,t=3,p=1$...",
        },
        {
          firstname: "Bob",
          lastname: "Morrison",
          email: "bob@gmail.com",
          phone: "5487999",
          role_id: roleManager.id,
          password: "$argon2id$v=19$m=4096,t=3,p=1$...",
        },
      ],
      { returning: true }
    );

    // Insert clubs
    const [club1, club2] = await queryInterface.bulkInsert(
      "Clubs",
      [
        {
          name: "Padel Sur",
          address: "calle 1",
          email: "mail@club",
          phone: "4598725",
          user_id: manager1.id,
        },
        {
          name: "Padel Norte",
          address: "calle 2",
          email: "mail@club",
          phone: "4598725",
          user_id: manager1.id,
        },
      ],
      { returning: true }
    );

    // Insert courts for both clubs
    const [court1, court2, court3, court4, court5, court6] =
      await queryInterface.bulkInsert(
        "Courts",
        [
          {
            name: "Cancha Verde",
            price: 1200,
            club_id: club1.id,
          },
          {
            name: "Cancha Roja",
            price: 1200,
            club_id: club1.id,
          },
          {
            name: "Cancha Azul",
            price: 1200,
            club_id: club1.id,
          },
          {
            name: "Cancha 1",
            price: 1500,
            club_id: club2.id,
          },
          {
            name: "Cancha 2",
            price: 1500,
            club_id: club2.id,
          },
          {
            name: "Cancha 3",
            price: 1500,
            club_id: club2.id,
          },
        ],
        { returning: true }
      );

    // Insert schedules

    const now = new Date();
    const today = now.toISOString().split("T")[0];

    const [schedule1, schedule2, schedule3] = await queryInterface.bulkInsert(
      "Schedules",
      [
        {
          club_id: club1.id,
          slot_start: new Date(`${today}T08:00:00Z`),
          slot_end: new Date(`${today}T10:00:00Z`),
        },
        {
          club_id: club1.id,
          slot_start: new Date(`${today}T10:00:00Z`),
          slot_end: new Date(`${today}T12:00:00Z`),
        },
        {
          club_id: club2.id,
          slot_start: new Date(`${today}T14:00:00Z`),
          slot_end: new Date(`${today}T16:00:00Z`),
        },
      ],
      { returning: true }
    );

    // Insert reservations
    await queryInterface.bulkInsert("Reservations", [
      {
        user_id: player1.id,
        court_id: court1.id,
        schedule_id: schedule1.id,
        club_id: club1.id,
        day: new Date(),
      },
      {
        user_id: player2.id,
        court_id: court2.id,
        schedule_id: schedule2.id,
        club_id: club1.id,
        day: new Date(),
      },
      {
        user_id: player1.id,
        court_id: court3.id,
        schedule_id: schedule3.id,
        club_id: club1.id,
        day: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Reservations", null, {});
    await queryInterface.bulkDelete("Schedules", null, {});
    await queryInterface.bulkDelete("Courts", null, {});
    await queryInterface.bulkDelete("Clubs", null, {});
    await queryInterface.bulkDelete("Users", null, {});
    await queryInterface.bulkDelete("Roles", null, {});
  },
};
