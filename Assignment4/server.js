
const express = require('express');
const { buildSchema } = require('graphql');
const { graphqlHTTP } = require('express-graphql');

const app = express();

// Train data
let trains = [
    {
        id: "1",
        trainNumber: "12001",
        name: "Shatabdi Express",
        source: "Delhi",
        destination: "Agra",
        availableSeats: 5
    },
    {
        id: "2",
        trainNumber: "12002",
        name: "Rajdhani Express",
        source: "Delhi",
        destination: "Mumbai",
        availableSeats: 3
    }
];

// Passenger data
let passengers = [];

// Booking data
let bookings = [];

// GraphQL Schema
const schema = buildSchema(`

    enum SeatClass {
        SLEEPER
        AC_3
        AC_2
    }

    type Train {
        id: ID!
        trainNumber: String!
        name: String!
        source: String!
        destination: String!
        availableSeats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
        bookings: [Booking]
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        seatClass: SeatClass!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerName: String!
        passengerAge: Int!
        seatClass: SeatClass!
    }

    type Query {
        searchTrains(source: String!, destination: String!): [Train]
        bookingByPNR(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking
        cancelTicket(pnr: String!): String
    }

`);

// Root resolver
const root = {

    // Search trains
    searchTrains: ({ source, destination }) => {
        return trains.filter(
            t => t.source.toLowerCase() === source.toLowerCase() &&
                 t.destination.toLowerCase() === destination.toLowerCase()
        );
    },

    // Search booking using PNR
    bookingByPNR: ({ pnr }) => {
        return bookings.find(
            b => b.pnr === pnr && b.status === "CONFIRMED"
        ) || null;
    },

    // Book ticket
    bookTicket: ({ input }) => {

        const train = trains.find(
            t => t.id === input.trainId
        );

        if (!train) {
            throw new Error("Train not found");
        }

        if (train.availableSeats <= 0) {
            throw new Error("No seats available");
        }

        if (input.passengerAge <= 0) {
            throw new Error("Invalid passenger age");
        }

        // Reduce available seats
        train.availableSeats--;

        // Create passenger
        const passenger = {
            id: String(passengers.length + 1),
            name: input.passengerName,
            age: input.passengerAge,
            bookings: []
        };

        passengers.push(passenger);

        // Generate PNR
        const pnr = String(Date.now());

        // Create booking
        const booking = {
            pnr: pnr,
            train: train,
            passenger: passenger,
            seatClass: input.seatClass,
            status: "CONFIRMED"
        };

        bookings.push(booking);
        passenger.bookings.push(booking);

        return booking;
    },

    // Cancel ticket
    cancelTicket: ({ pnr }) => {

        const booking = bookings.find(
            b => b.pnr === pnr && b.status === "CONFIRMED"
        );

        if (!booking) {
            throw new Error("Booking not found");
        }

        // Restore available seat
        booking.train.availableSeats++;

        booking.status = "CANCELLED";

        return "Ticket cancelled successfully";
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(3000, () => {
    console.log("GraphQL Server running on port 3000");
});


// in graphql

// 1. Search trains
// {
//   searchTrains(source: "Delhi", destination: "Agra") {
//     trainNumber
//     name
//     availableSeats
//   }
// }
// 2. Book a ticket
// mutation {
//   bookTicket(input: {
//     trainId: "1"
//     passengerName: "Lavanya"
//     passengerAge: 20
//     seatClass: AC_3
//   }) {
//     pnr
//     status
//     seatClass
//     train {
//       name
//       availableSeats
//     }
//     passenger {
//       name
//       age
//     }
//   }
// }
// 3. Search booking using PNR
// {
//   bookingByPNR(pnr: "YOUR_PNR") {
//     pnr
//     status
//     train {
//       name
//       source
//       destination
//     }
//     passenger {
//       name
//       age
//     }
//   }
// }
// 4. Cancel ticket
// mutation {
//   cancelTicket(pnr: "YOUR_PNR")
// }