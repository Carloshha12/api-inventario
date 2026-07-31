-- Esquema de la base de datos del inventario
-- Ejecutar con: psql -U postgres -d inventario -f sql/schema.sql

CREATE TABLE productos (
  id            SERIAL         PRIMARY KEY,
  sku           VARCHAR(50)    NOT NULL UNIQUE,
  nombre        VARCHAR(100)   NOT NULL,
  descripcion   TEXT,
  precio        NUMERIC(10,2)  NOT NULL CHECK (precio >= 0),
  stock_actual  INTEGER        NOT NULL DEFAULT 0 CHECK (stock_actual >= 0),
  stock_minimo  INTEGER        NOT NULL DEFAULT 0 CHECK (stock_minimo >= 0),
  activo        BOOLEAN        NOT NULL DEFAULT true,
  created_at    TIMESTAMPTZ    NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ    NOT NULL DEFAULT now()
);

CREATE TABLE movimientos (
  id            SERIAL         PRIMARY KEY,
  producto_id   INTEGER        NOT NULL REFERENCES productos(id) ON DELETE RESTRICT,
  tipo          VARCHAR(10)    NOT NULL CHECK (tipo IN ('ingreso', 'egreso')),
  cantidad      INTEGER        NOT NULL CHECK (cantidad > 0),
  created_at    TIMESTAMPTZ    NOT NULL DEFAULT now(),
  motivo        TEXT
);

CREATE INDEX idx_movimientos_producto_id ON movimientos(producto_id);
