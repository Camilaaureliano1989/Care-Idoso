# CareIdoso 🏥

Sistema de Gerenciamento de Idosos — Projeto Integrador

---

## Estrutura de Pastas

```
careidoso/
├── pom.xml                          ← Dependências Maven
├── banco.sql                        ← Script para criar banco e tabela
├── postman-exemplos.json            ← Importar no Postman para testar
├── README.md                        ← Este arquivo
└── src/
    └── main/
        ├── java/
        │   └── com/careidoso/
        │       ├── CareidosoApplication.java   ← Classe principal
        │       ├── model/
        │       │   └── Idoso.java              ← Entidade / tabela
        │       ├── repository/
        │       │   └── IdosoRepository.java    ← Acesso ao banco
        │       ├── service/
        │       │   └── IdosoService.java       ← Regras de negócio
        │       └── controller/
        │           └── IdosoController.java    ← Endpoints REST
        └── resources/
            └── application.properties          ← Configurações
```

---

## Tecnologias Utilizadas

| Tecnologia       | Versão  | Finalidade                         |
|------------------|---------|------------------------------------|
| Java             | 17      | Linguagem de programação           |
| Spring Boot      | 3.2.0   | Framework principal                |
| Spring Data JPA  | —       | Acesso ao banco via JPA/Hibernate  |
| MySQL            | 8+      | Banco de dados relacional          |
| Maven            | —       | Gerenciamento de dependências      |
| Hibernate        | —       | ORM (mapeamento objeto-relacional) |

---

## Como Executar

### Pré-requisitos

- Java 17+ instalado
- MySQL 8+ rodando
- Maven instalado (ou usar a IDE com Maven embutido)

### Passo 1 — Criar o banco de dados

Abra o MySQL Workbench ou terminal MySQL e execute:

```sql
CREATE DATABASE careidoso;
```

Ou execute o arquivo `banco.sql` completo para criar o banco e inserir dados de exemplo.

### Passo 2 — Configurar o application.properties

Abra o arquivo `src/main/resources/application.properties` e ajuste:

```properties
spring.datasource.username=root       ← seu usuário MySQL
spring.datasource.password=root       ← sua senha MySQL
```

### Passo 3 — Executar o projeto

**Via terminal (Maven):**
```bash
cd careidoso
mvn spring-boot:run
```

**Via IntelliJ IDEA / Eclipse:**
1. Abra o projeto na IDE
2. Clique com botão direito em `CareidosoApplication.java`
3. Selecione "Run As → Java Application" ou clique no botão ▶

### Passo 4 — Verificar se está rodando

Acesse no navegador:
```
http://localhost:8080/idosos
```

Se retornar `[]` (lista vazia) ou uma lista em JSON, está funcionando!

---

## Endpoints da API

| Método | Endpoint               | Descrição                        |
|--------|------------------------|----------------------------------|
| GET    | /idosos                | Lista todos os idosos            |
| GET    | /idosos/{id}           | Busca idoso por ID               |
| GET    | /idosos/buscar?nome=xx | Busca idosos pelo nome           |
| POST   | /idosos                | Cadastra novo idoso              |
| PUT    | /idosos/{id}           | Atualiza dados do idoso          |
| DELETE | /idosos/{id}           | Remove o idoso                   |

---

## Exemplos de Requisições

### GET — Listar todos
```
GET http://localhost:8080/idosos
```

**Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "nome": "Maria Aparecida Silva",
    "idade": 72,
    "dataNascimento": "1952-03-15",
    "comorbidades": "Hipertensão, Diabetes Tipo 2",
    "restricoes": "Sem açúcar, sem sal em excesso",
    "observacoes": "Toma medicamento às 08h e às 20h."
  }
]
```

---

### GET — Buscar por ID
```
GET http://localhost:8080/idosos/1
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "nome": "Maria Aparecida Silva",
  "idade": 72,
  "dataNascimento": "1952-03-15",
  "comorbidades": "Hipertensão, Diabetes Tipo 2",
  "restricoes": "Sem açúcar, sem sal em excesso",
  "observacoes": "Toma medicamento às 08h e às 20h."
}
```

**Resposta se não encontrar (404 Not Found):**
```json
{
  "status": "erro",
  "mensagem": "Idoso com ID 99 não encontrado."
}
```

---

### POST — Cadastrar novo idoso
```
POST http://localhost:8080/idosos
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "nome": "Maria Aparecida Silva",
  "idade": 72,
  "dataNascimento": "1952-03-15",
  "comorbidades": "Hipertensão, Diabetes Tipo 2",
  "restricoes": "Sem açúcar, sem sal em excesso",
  "observacoes": "Toma medicamento às 08h e às 20h."
}
```

**Resposta (201 Created):**
```json
{
  "id": 1,
  "nome": "Maria Aparecida Silva",
  "idade": 72,
  "dataNascimento": "1952-03-15",
  "comorbidades": "Hipertensão, Diabetes Tipo 2",
  "restricoes": "Sem açúcar, sem sal em excesso",
  "observacoes": "Toma medicamento às 08h e às 20h."
}
```

> **Campos obrigatórios:** nome, idade, dataNascimento
> **Campos opcionais:** comorbidades, restricoes, observacoes

---

### PUT — Atualizar idoso
```
PUT http://localhost:8080/idosos/1
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "nome": "Maria Aparecida Silva",
  "idade": 73,
  "dataNascimento": "1952-03-15",
  "comorbidades": "Hipertensão, Diabetes Tipo 2, Artrite",
  "restricoes": "Sem açúcar, sem sal, sem glúten",
  "observacoes": "Fisioterapia às segundas e quartas."
}
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "nome": "Maria Aparecida Silva",
  "idade": 73,
  "dataNascimento": "1952-03-15",
  "comorbidades": "Hipertensão, Diabetes Tipo 2, Artrite",
  "restricoes": "Sem açúcar, sem sal, sem glúten",
  "observacoes": "Fisioterapia às segundas e quartas."
}
```

---

### DELETE — Remover idoso
```
DELETE http://localhost:8080/idosos/1
```

**Resposta (200 OK):**
```json
{
  "status": "sucesso",
  "mensagem": "Idoso com ID 1 removido com sucesso."
}
```

**Resposta se não encontrar (404 Not Found):**
```json
{
  "status": "erro",
  "mensagem": "Idoso com ID 99 não encontrado."
}
```

---

## Como Testar com Postman

1. Abra o Postman
2. Clique em **Import** (botão no canto superior esquerdo)
3. Selecione o arquivo `postman-exemplos.json` deste projeto
4. A coleção **"CareIdoso - API REST"** aparecerá com todos os exemplos prontos
5. Execute o projeto Spring Boot primeiro, depois clique em cada requisição e pressione **Send**

---

## Arquitetura em Camadas

```
[ Cliente (Postman / Navegador) ]
            ↓ HTTP Request
   [ Controller ]  ← Recebe a requisição, chama o Service
            ↓
   [ Service ]     ← Aplica regras de negócio
            ↓
   [ Repository ]  ← Acessa o banco via JPA
            ↓
   [ Banco MySQL ] ← Persiste os dados
            ↑
   [ Model ]       ← Define a estrutura da entidade/tabela
```

---

## Observações Acadêmicas

- O Spring cria a tabela automaticamente (`ddl-auto=update`) — não precisa criar manualmente
- O `id` é gerado pelo banco com `AUTO_INCREMENT` — nunca enviar no POST
- Datas devem ser no formato ISO: `"YYYY-MM-DD"` (ex: `"1952-03-15"`)
- Campos `comorbidades`, `restricoes` e `observacoes` são opcionais (podem ser `""` ou `null`)
- A anotação `@CrossOrigin` permite que um frontend React/Angular acesse a API sem erro de CORS
