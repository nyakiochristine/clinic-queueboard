CREATE SEQUENCE queue_ticket_number_seq START 1;

CREATE TABLE queue_tickets (
  id SERIAL PRIMARY KEY,
  ticket_number VARCHAR(20) NOT NULL UNIQUE DEFAULT (
    'Q-' || LPAD(nextval('queue_ticket_number_seq')::TEXT, 4, '0')
  ),
  service_area VARCHAR(30) NOT NULL,
  priority VARCHAR(10) NOT NULL DEFAULT 'normal',
  status VARCHAR(15) NOT NULL DEFAULT 'waiting',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  called_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  CONSTRAINT valid_service_area
    CHECK (service_area IN ('consultation', 'lab', 'pharmacy')),
  CONSTRAINT valid_priority
    CHECK (priority IN ('normal', 'urgent')),
  CONSTRAINT valid_status
    CHECK (status IN ('waiting', 'serving', 'completed'))
);
