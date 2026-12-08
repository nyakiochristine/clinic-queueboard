require("dotenv").config();

const express = require("express");
const pool = require("./db");

const app = express();
const port = process.env.PORT || 3000;
// Defining the service areas and priorities
const serviceAreas = ["consultation", "lab", "pharmacy"];
const priorities = ["normal", "urgent"];

app.use(express.json());
// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "clinic-queue-board",
    timestamp: new Date().toISOString()
  });
});
// Endpoint to get the queue tickets
app.get("/queue", async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        ticket_number,
        service_area,
        priority,
        status,
        created_at,
        called_at,
        completed_at
      FROM queue_tickets
      ORDER BY
        CASE status
          WHEN 'serving' THEN 1
          WHEN 'waiting' THEN 2
          WHEN 'completed' THEN 3
        END,
        created_at ASC
    `);

    res.status(200).json({
      count: result.rowCount,
      tickets: result.rows
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint to create a new queue ticket
app.post("/queue", async (req, res, next) => {
  try {
    const { service_area, priority = "normal" } = req.body;

    if (!serviceAreas.includes(service_area)) {
      return res.status(400).json({
        error: "service_area must be consultation, lab, or pharmacy"
      });
    }

    if (!priorities.includes(priority)) {
      return res.status(400).json({
        error: "priority must be normal or urgent"
      });
    }

    const result = await pool.query(
      `
        INSERT INTO queue_tickets (service_area, priority)
        VALUES ($1, $2)
        RETURNING
          id,
          ticket_number,
          service_area,
          priority,
          status,
          created_at,
          called_at,
          completed_at
      `,
      [service_area, priority]
    );

    res.status(201).json({
      ticket: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    error: "Internal server error"
  });
});

app.listen(port, () => {
  console.log(`Clinic Queue Board is running on port ${port}`);
});