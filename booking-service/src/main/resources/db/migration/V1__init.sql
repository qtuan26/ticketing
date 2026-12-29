CREATE TABLE orders (
  id UUID PRIMARY KEY, user_id UUID NOT NULL, event_id UUID NOT NULL,
  status VARCHAR(20) NOT NULL, total_amount BIGINT NOT NULL,
  idempotency_key VARCHAR(64) NOT NULL, expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), UNIQUE (user_id, idempotency_key));
CREATE TABLE event_seats (
  id UUID PRIMARY KEY, event_id UUID NOT NULL, seat_code VARCHAR(20) NOT NULL,
  price BIGINT NOT NULL, status VARCHAR(10) NOT NULL DEFAULT 'AVAILABLE',
  order_id UUID REFERENCES orders(id), UNIQUE (event_id, seat_code));
CREATE TABLE tickets (
  id UUID PRIMARY KEY, order_id UUID NOT NULL REFERENCES orders(id),
  seat_id UUID NOT NULL UNIQUE REFERENCES event_seats(id),
  qr_token VARCHAR(255) NOT NULL UNIQUE, used_at TIMESTAMPTZ);
CREATE TABLE outbox (
  id UUID PRIMARY KEY, topic VARCHAR(100) NOT NULL, payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), published_at TIMESTAMPTZ);
CREATE TABLE processed_events (event_id UUID PRIMARY KEY);
