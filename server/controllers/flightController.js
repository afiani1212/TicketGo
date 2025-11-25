const db = require('../config/db');

exports.getAllFlights = (req, res) => {
    db.query("SELECT * FROM flight", (err, result) => {
        if (err) return res.status(500).json({ message: "DB error", error: err });
        res.json(result);
    });
};

exports.getFlightById = (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM flight WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: "DB error", error: err });
        if (result.length === 0) return res.status(404).json({ message: "Flight not found" });
        res.json(result[0]);
    });
};

exports.createFlight = (req, res) => {
    const { airline, flight_number, departure, destination, departure_time, arrival_time, price } = req.body;
    db.query(
        "INSERT INTO flight (airline, flight_number, departure, destination, departure_time, arrival_time, price) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [airline, flight_number, departure, destination, departure_time, arrival_time, price],
        (err, result) => {
            if (err) return res.status(500).json({ message: "DB error", error: err });
            res.status(201).json({ message: "Flight created successfully", id: result.insertId });
        }
    );
};

exports.updateFlight = (req, res) => {
    const { id } = req.params;
    const { airline, flight_number, departure, destination, departure_time, arrival_time, price } = req.body;
    db.query(
        "UPDATE flight SET airline=?, flight_number=?, departure=?, destination=?, departure_time=?, arrival_time=?, price=? WHERE id=?",
        [airline, flight_number, departure, destination, departure_time, arrival_time, price, id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "DB error", error: err });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Flight not found" });
            res.json({ message: "Flight updated successfully" });
        }
    );
};

exports.deleteFlight = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM flight WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: "DB error", error: err });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Flight not found" });
        res.json({ message: "Flight deleted successfully" });
    });
};
