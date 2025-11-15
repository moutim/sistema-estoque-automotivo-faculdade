-- ============================================
-- Script SQL - Sistema de Gestão de Estoque de Veículos
-- Database: PostgreSQL
-- ============================================

-- Criação da tabela de Marcas
CREATE TABLE IF NOT EXISTS marcas (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE
);

-- Criação da tabela de Veículos
CREATE TABLE IF NOT EXISTS veiculos (
    id BIGSERIAL PRIMARY KEY,
    modelo VARCHAR(100) NOT NULL,
    marca_id BIGINT NOT NULL,
    ano_fabricacao INTEGER NOT NULL,
    cor VARCHAR(50) NOT NULL,
    preco NUMERIC(10, 2) NOT NULL,
    quilometragem INTEGER NOT NULL,
    status VARCHAR(20) NOT NULL,
    CONSTRAINT fk_marca FOREIGN KEY (marca_id) REFERENCES marcas(id) ON DELETE CASCADE,
    CONSTRAINT chk_status CHECK (status IN ('DISPONIVEL', 'VENDIDO'))
);

-- Criação de índices para melhorar performance
CREATE INDEX IF NOT EXISTS idx_veiculos_marca_id ON veiculos(marca_id);
CREATE INDEX IF NOT EXISTS idx_veiculos_status ON veiculos(status);
CREATE INDEX IF NOT EXISTS idx_veiculos_ano ON veiculos(ano_fabricacao);
CREATE INDEX IF NOT EXISTS idx_veiculos_modelo ON veiculos(modelo);

-- ============================================
-- Inserção de Dados Iniciais
-- ============================================

-- Inserir Marcas
INSERT INTO marcas (nome) VALUES ('Honda');
INSERT INTO marcas (nome) VALUES ('Toyota');
INSERT INTO marcas (nome) VALUES ('Volkswagen');
INSERT INTO marcas (nome) VALUES ('Ford');
INSERT INTO marcas (nome) VALUES ('Chevrolet');

-- Inserir Veículos
INSERT INTO veiculos (modelo, marca_id, ano_fabricacao, cor, preco, quilometragem, status)
VALUES ('Civic', (SELECT id FROM marcas WHERE nome = 'Honda'), 2022, 'Branco', 85000.00, 15000, 'DISPONIVEL');

INSERT INTO veiculos (modelo, marca_id, ano_fabricacao, cor, preco, quilometragem, status)
VALUES ('Corolla', (SELECT id FROM marcas WHERE nome = 'Toyota'), 2021, 'Prata', 78000.00, 25000, 'VENDIDO');

INSERT INTO veiculos (modelo, marca_id, ano_fabricacao, cor, preco, quilometragem, status)
VALUES ('Gol', (SELECT id FROM marcas WHERE nome = 'Volkswagen'), 2020, 'Vermelho', 45000.00, 35000, 'DISPONIVEL');

INSERT INTO veiculos (modelo, marca_id, ano_fabricacao, cor, preco, quilometragem, status)
VALUES ('Fiesta', (SELECT id FROM marcas WHERE nome = 'Ford'), 2019, 'Azul', 42000.00, 48000, 'DISPONIVEL');

INSERT INTO veiculos (modelo, marca_id, ano_fabricacao, cor, preco, quilometragem, status)
VALUES ('Onix', (SELECT id FROM marcas WHERE nome = 'Chevrolet'), 2023, 'Preto', 68000.00, 8000, 'DISPONIVEL');