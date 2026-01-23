const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

const rides = [];

io.on("connection", (socket) => {
  console.log("a user connected");

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });

  socket.on("request-ride", (ride) => {
    console.log("ride requested:", ride);
    const newRide = { ...ride, id: Date.now().toString(), status: "pending" };
    rides.push(newRide);
    io.emit("ride-update", newRide);

    // Simulate driver accepting the ride
    setTimeout(() => {
      newRide.status = "accepted";
      io.emit("ride-update", newRide);

      // Simulate driver moving
      let steps = 10;
      const interval = setInterval(() => {
        if (steps <= 0) {
          clearInterval(interval);
          newRide.status = "completed";
          io.emit("ride-update", newRide);
          return;
        }

        const driverPosition = {
          lat:
            newRide.pickup.lat +
            (newRide.dropoff.lat - newRide.pickup.lat) * ((10 - steps) / 10),
          lng:
            newRide.pickup.lng +
            (newRide.dropoff.lng - newRide.pickup.lng) * ((10 - steps) / 10),
        };

        newRide.driverPosition = driverPosition;
        newRide.status = "in-progress";
        io.emit("ride-update", newRide);
        steps--;
      }, 2000);
    }, 5000);
  });
});

httpServer.listen(3000, () => {
  console.log("socket.io server running at http://localhost:3000");
});
