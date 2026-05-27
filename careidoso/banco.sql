-- =============================================
-- CareIdoso - Script SQL
-- Banco de Dados: MySQL
-- =============================================

-- 1. Criar o banco de dados
CREATE DATABASE IF NOT EXISTS careidoso
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- 2. Selecionar o banco criado
USE careidoso;

-- 3. Criar a tabela de idosos
--    (O Spring/JPA cria automaticamente ao iniciar,
--     mas este script serve para criar manualmente se preferir)
CREATE TABLE IF NOT EXISTS idosos (
    id               BIGINT       NOT NULL AUTO_INCREMENT,
    nome             VARCHAR(150) NOT NULL,
    idade            INT          NOT NULL,
    data_nascimento  DATE         NOT NULL,
    comorbidades     TEXT,
    restricoes       TEXT,
    observacoes      TEXT,

    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- 4. Inserir dados de exemplo para testes
-- =============================================

INSERT INTO idosos (nome, idade, data_nascimento, comorbidades, restricoes, observacoes) VALUES
(
    'Maria Aparecida Silva',
    72,
    '1952-03-15',
    'Hipertensão, Diabetes Tipo 2',
    'Sem açúcar, sem sal em excesso',
    'Toma medicamento às 08h e às 20h. Caminhada leve pela manhã.'
),
(
    'José Roberto Oliveira',
    68,
    '1956-07-22',
    'Artrite, Colesterol alto',
    'Evitar esforço físico intenso',
    'Consulta cardiologista a cada 3 meses. Prefere atividades sentadas.'
),
(
    'Ana Lúcia Ferreira',
    75,
    '1949-11-08',
    'Osteoporose, Pressão baixa',
    'Evitar ficar em pé por muito tempo',
    'Usa andador para locomoção. Necessita auxílio para banho.'
),
(
    'Carlos Eduardo Santos',
    80,
    '1944-05-30',
    'Alzheimer em estágio inicial, Hipertensão',
    'Sem atividades que exijam concentração prolongada',
    'Necessita acompanhamento constante. Realiza terapia ocupacional às terças e quintas.'
),
(
    'Luzia das Graças Lima',
    65,
    '1959-09-14',
    'Nenhuma comorbidade grave',
    'Intolerante a lactose',
    'Idosa independente. Participa de grupos de dança e yoga.'
);

-- =============================================
-- 5. Consultas úteis para verificar os dados
-- =============================================

-- Listar todos os idosos
SELECT * FROM idosos;

-- Contar quantos idosos estão cadastrados
SELECT COUNT(*) AS total_idosos FROM idosos;

-- Buscar idosos por nome
SELECT * FROM idosos WHERE nome LIKE '%Maria%';

-- Buscar idosos acima de 70 anos
SELECT * FROM idosos WHERE idade > 70 ORDER BY idade DESC;
