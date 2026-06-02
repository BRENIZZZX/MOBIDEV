IF DB_ID('IDEV') IS NOT NULL
    DROP DATABASE IDEV;
GO
CREATE DATABASE IDEV;
GO
USE IDEV;
GO

/* =============================
   2. TABELAS PRINCIPAIS
   ============================= */

-- USUÁRIOS = Cliente e Profissional (microempreendedores e programadores/freelancers)
CREATE TABLE USUARIO (
    id INT IDENTITY PRIMARY KEY,
    nome NVARCHAR(100) NOT NULL,
    email NVARCHAR(100) UNIQUE NOT NULL,
    senha NVARCHAR(100) NOT NULL,
    fotoAcesso NVARCHAR(200) NULL,
    dataCadastro DATETIME DEFAULT GETDATE(),
    tipo NVARCHAR(20) NOT NULL CHECK (tipo IN ('cliente', 'profissional')),
    statusUsuario NVARCHAR(20) DEFAULT 'ATIVO' CHECK (statusUsuario IN ('ATIVO','INATIVO','TROCAR_SENHA')),
    
    -- Colunas de CPF ou CNPJ
    cpf NVARCHAR(14) NULL,
    cnpj NVARCHAR(18) NULL,
    
    -- Condições para CPF ou CNPJ, com base no tipo de usuário
    CONSTRAINT CK_CPF_CNPJ CHECK (
        (tipo = 'profissional' AND cpf IS NOT NULL AND cnpj IS NULL) OR
        (tipo = 'cliente' AND cnpj IS NOT NULL AND cpf IS NULL)
    )
);
GO

/* =============================
   3. CATEGORIAS DE PROJETOS
   ============================= */
CREATE TABLE CATEGORIA (
    id INT IDENTITY PRIMARY KEY,
    nomeCategoria NVARCHAR(100) NOT NULL
);
GO

/* =============================
   4. PROJETOS
   ============================= */
CREATE TABLE PROJETO (
    id INT IDENTITY PRIMARY KEY,
    clienteID INT NOT NULL,
    categoriaID INT NOT NULL,
    titulo NVARCHAR(150) NOT NULL,
    descricao NVARCHAR(MAX) NOT NULL,
    orcamento DECIMAL(10,2) NULL,
    status NVARCHAR(30) DEFAULT 'ABERTO' CHECK (status IN ('ABERTO','EM_ANDAMENTO','CONCLUIDO')),
    dataPublicacao DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (clienteID) REFERENCES USUARIO(id),
    FOREIGN KEY (categoriaID) REFERENCES CATEGORIA(id)
);
GO

/* =============================
   5. PROPOSTAS (programador -> projeto)
   ============================= */
CREATE TABLE PROPOSTA (
    id INT IDENTITY PRIMARY KEY,
    projetoID INT NOT NULL,
    profissionalID INT NOT NULL,
    valorProposto DECIMAL(10,2) NOT NULL,
    prazoEstimado INT NOT NULL, -- dias
    mensagem NVARCHAR(MAX),
    dataProposta DATETIME DEFAULT GETDATE(),
    status NVARCHAR(20) DEFAULT 'PENDENTE' CHECK (status IN ('PENDENTE','ACEITA','RECUSADA')),
    FOREIGN KEY (projetoID) REFERENCES PROJETO(id),
    FOREIGN KEY (profissionalID) REFERENCES USUARIO(id)
);
GO

/* =============================
   6. PAGAMENTOS
   ============================= */
CREATE TABLE PAGAMENTO (
    id INT IDENTITY PRIMARY KEY,
    projetoID INT NOT NULL,
    profissionalID INT NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    formaPagamento NVARCHAR(50) NOT NULL CHECK (formaPagamento IN ('PIX','CARTAO','BOLETO','TRANSFERENCIA')),
    status NVARCHAR(20) DEFAULT 'PENDENTE' CHECK (status IN ('PENDENTE','PAGO','CANCELADO')),
    dataPagamento DATETIME NULL,
    comprovante NVARCHAR(200) NULL,
    FOREIGN KEY (projetoID) REFERENCES PROJETO(id),
    FOREIGN KEY (profissionalID) REFERENCES USUARIO(id)
);
GO

/* =============================
   7. CHAT
   ============================= */
CREATE TABLE CHAT (
    id INT IDENTITY PRIMARY KEY,
    projetoID INT NOT NULL,
    remetenteID INT NOT NULL,
    destinatarioID INT NOT NULL,
    mensagem NVARCHAR(MAX) NOT NULL,
    dataEnvio DATETIME DEFAULT GETDATE(),
    lida BIT DEFAULT 0,
    FOREIGN KEY (projetoID) REFERENCES PROJETO(id),
    FOREIGN KEY (remetenteID) REFERENCES USUARIO(id),
    FOREIGN KEY (destinatarioID) REFERENCES USUARIO(id)
);
GO

/* =============================
   8. CURRÍCULOS (para os profissionais)
   ============================= */
CREATE TABLE CURRICULO (
    id INT IDENTITY PRIMARY KEY,
    profissionalID INT NOT NULL UNIQUE,
    tituloProfissional NVARCHAR(100) NOT NULL,
    resumoProfissional NVARCHAR(MAX) NULL,
    anosExperiencia INT NULL,
    habilidades NVARCHAR(MAX) NULL,
    linkPortfolio NVARCHAR(200) NULL,
    curriculoPDF NVARCHAR(200) NULL,
    dataAtualizacao DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (profissionalID) REFERENCES USUARIO(id)
);
GO

/* =============================
   9. STATUS DO PROJETO (estilo Shopee)
   ============================= */
CREATE TABLE STATUS_PROJETO (
    id INT IDENTITY PRIMARY KEY,
    nomeStatus NVARCHAR(50) NOT NULL
);
GO

INSERT INTO STATUS_PROJETO (nomeStatus)
VALUES ('PROJETO INICIADO'),
       ('EM ANDAMENTO'),
       ('QUASE TERMINANDO'),
       ('PROJETO ENTREGUE');
GO

CREATE TABLE HISTORICO_STATUS (
    id INT IDENTITY PRIMARY KEY,
    projetoID INT NOT NULL,
    statusID INT NOT NULL,
    dataStatus DATETIME DEFAULT GETDATE(),
    observacao NVARCHAR(MAX) NULL,
    FOREIGN KEY (projetoID) REFERENCES PROJETO(id),
    FOREIGN KEY (statusID) REFERENCES STATUS_PROJETO(id)
);
GO

/* =============================
   10. AVALIAÇÕES
   ============================= */
CREATE TABLE AVALIACAO (
    id INT IDENTITY PRIMARY KEY,
    deClienteID INT NOT NULL,
    paraProfissionalID INT NOT NULL,
    projetoID INT NOT NULL,
    nota INT CHECK (nota BETWEEN 1 AND 5),
    comentario NVARCHAR(MAX),
    dataAvaliacao DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (deClienteID) REFERENCES USUARIO(id),
    FOREIGN KEY (paraProfissionalID) REFERENCES USUARIO(id),
    FOREIGN KEY (projetoID) REFERENCES PROJETO(id)
);
GO

/* =============================
   11. NOTIFICAÇÕES
   ============================= */
CREATE TABLE NOTIFICACAO (
    id INT IDENTITY PRIMARY KEY,
    USUARIO_ID INT NOT NULL,
    titulo NVARCHAR(100) NOT NULL,
    descricao NVARCHAR(MAX) NOT NULL,
    icone NVARCHAR(10) DEFAULT '🔔',
    tipo NVARCHAR(30) DEFAULT 'GERAL' CHECK (tipo IN ('PROPOSTA','MENSAGEM','AVALIACAO','PAGAMENTO','GERAL')),
    lida BIT DEFAULT 0,
    DATA_CRIACAO DATETIME DEFAULT GETDATE(),
    COD_STATUS BIT DEFAULT 1,
    FOREIGN KEY (USUARIO_ID) REFERENCES USUARIO(id)
);
GO

/* =============================
   12. INSERIR DADOS DE TESTE
   ============================= */
-- Inserir um cliente (com CNPJ)
INSERT INTO USUARIO (nome,email,senha,tipo,cnpj)
VALUES ('João Souza','joao@empresa.com','12345', 'cliente', '12.345.678/0001-90');

-- Inserir um profissional (com CPF)
INSERT INTO USUARIO (nome,email,senha,tipo,cpf)
VALUES ('Maria Silva','maria@dev.com','abc123', 'profissional', '123.456.789-00');

-- Inserir categorias
INSERT INTO CATEGORIA (nomeCategoria)
VALUES 
('Desenvolvimento Web'),
('Mobile'),
('DevOps'),
('Testes');

-- Inserir um projeto
INSERT INTO PROJETO (clienteID,categoriaID,titulo,descricao,orcamento)
VALUES (1,1,'Site para Loja Virtual','Preciso de um site responsivo para vender roupas.',2500.00);

-- Inserir uma proposta
INSERT INTO PROPOSTA (projetoID,profissionalID,valorProposto,prazoEstimado,mensagem)
VALUES (1,2,2300.00,15,'Posso desenvolver utilizando React + Node.js.');

-- Inserir status do projeto
INSERT INTO HISTORICO_STATUS (projetoID,statusID,observacao)
VALUES (1,1,'Projeto foi iniciado pelo programador.');

SELECT * FROM USUARIO;