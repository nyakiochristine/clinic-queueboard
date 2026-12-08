require("dotenv").config();

const express = require("express");
const pool = require("./db");

const app = express();
const port = process.env.PORT || 3000;
// Defining the service areas and priorities
const serviceAreas = ["consultation", "lab", "pharmacy"];
const priorities = ["normal", "urgent"];

// Defining valid queuestatus transitions
const validTransitions = {
  waiting: ["serving"],
  serving: ["completed"],
  completed: []
};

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

// Endpoint to update the status of a queue ticket
app.patch("/queue/:id/status", async (req, res, next) => {
  try {
    const ticketId = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isInteger(ticketId) || ticketId < 1) {
      return res.status(400).json({
        error: "A valid ticket ID is required"
      });
    }

    if (!Object.hasOwn(validTransitions, status)) {
      return res.status(400).json({
        error: "status must be waiting, serving, or completed"
      });
    }

    const existingTicket = await pool.query(
      "SELECT id, status FROM queue_tickets WHERE id = $1",
      [ticketId]
    );

    if (existingTicket.rowCount === 0) {
      return res.status(404).json({
        error: "Queue ticket not found"
      });
    }

    const currentStatus = existingTicket.rows[0].status;

    if (!validTransitions[currentStatus].includes(status)) {
      return res.status(400).json({
        error: `Cannot change a ${currentStatus} ticket to ${status}`
      });
    }

    const result = await pool.query(
      `
        WITH input AS (
          SELECT $1::VARCHAR(15) AS new_status
        )
        UPDATE queue_tickets AS ticket
        SET
          status = input.new_status,
          called_at = CASE
            WHEN input.new_status = 'serving' THEN NOW()
            ELSE ticket.called_at
          END,
          completed_at = CASE
            WHEN input.new_status = 'completed' THEN NOW()
            ELSE ticket.completed_at
          END
        FROM input
        WHERE ticket.id = $2
        RETURNING
          ticket.id,
          ticket.ticket_number,
          ticket.service_area,
          ticket.priority,
          ticket.status,
          ticket.created_at,
          ticket.called_at,
          ticket.completed_at
      `,
      [status, ticketId]
    );

    res.status(200).json({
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
