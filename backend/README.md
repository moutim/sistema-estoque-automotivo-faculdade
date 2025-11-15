# 🚗 Sistema de Estoque Automotivo - Backend

API REST desenvolvida em Java Spring Boot para gerenciamento de estoque de veículos.

## 🛠️ Tecnologias Utilizadas

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **PostgreSQL 15**
- **Docker & Docker Compose**
- **Maven**
- **Lombok**

## 📋 Pré-requisitos

- Docker instalado
- Docker Compose instalado

**Não é necessário ter Java instalado localmente**, pois o projeto roda completamente em containers Docker.

## 🚀 Como Executar o Projeto

### 1. Clone o repositório (se ainda não fez)

```bash
cd projeto-carros
```

### 2. Suba os containers com Docker Compose

Na raiz do projeto, execute:

```bash
docker-compose up --build
```

Este comando irá:
- ✅ Criar e iniciar o container do PostgreSQL
- ✅ Compilar o projeto Spring Boot
- ✅ Criar e iniciar o container da aplicação
- ✅ Configurar a rede entre os containers

### 3. Aguarde a aplicação iniciar

A aplicação estará disponível em: **http://localhost:8080**

Você verá nos logs algo como:
```
estoque-backend | Started EstoqueAutomotivoApplication in X.XXX seconds
```

### 4. Execute o Frontend React

Em outro terminal:

```bash
npm run dev
```

O frontend estará disponível em: **http://localhost:5173**

## 🛑 Parar os containers

```bash
docker-compose down
```

Para remover também os volumes (dados do banco):

```bash
docker-compose down -v
```

## 📡 Endpoints da API

### Marcas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/marcas` | Lista todas as marcas |
| GET | `/api/marcas/{id}` | Busca marca por ID |
| POST | `/api/marcas` | Cria nova marca |
| PUT | `/api/marcas/{id}` | Atualiza marca |
| DELETE | `/api/marcas/{id}` | Remove marca |

#### Exemplo de Request - Criar Marca:
```json
{
  "nome": "Honda"
}
```

### Veículos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/veiculos` | Lista todos os veículos |
| GET | `/api/veiculos/{id}` | Busca veículo por ID |
| POST | `/api/veiculos` | Cria novo veículo |
| PUT | `/api/veiculos/{id}` | Atualiza veículo |
| DELETE | `/api/veiculos/{id}` | Remove veículo |

#### Exemplo de Request - Criar Veículo:
```json
{
  "modelo": "Civic",
  "marcaId": 1,
  "anoFabricacao": 2022,
  "cor": "Branco",
  "preco": 85000.00,
  "quilometragem": 15000,
  "status": "DISPONIVEL"
}
```

#### Status disponíveis:
- `DISPONIVEL`
- `VENDIDO`

## 🏗️ Estrutura do Projeto

```
backend/
├── src/main/java/com/estoque/
│   ├── EstoqueAutomotivoApplication.java
│   ├── config/
│   │   └── CorsConfig.java
│   ├── controller/
│   │   ├── MarcaController.java
│   │   └── VeiculoController.java
│   ├── dto/
│   │   ├── MarcaRequestDTO.java
│   │   ├── MarcaResponseDTO.java
│   │   ├── VeiculoRequestDTO.java
│   │   └── VeiculoResponseDTO.java
│   ├── exception/
│   │   ├── BusinessException.java
│   │   ├── ErrorResponse.java
│   │   ├── GlobalExceptionHandler.java
│   │   └── ResourceNotFoundException.java
│   ├── model/
│   │   ├── Marca.java
│   │   └── Veiculo.java
│   ├── repository/
│   │   ├── MarcaRepository.java
│   │   └── VeiculoRepository.java
│   └── service/
│       ├── MarcaService.java
│       └── VeiculoService.java
└── src/main/resources/
    └── application.properties
```

## 🗄️ Banco de Dados

O PostgreSQL é configurado automaticamente via Docker Compose com as seguintes credenciais:

- **Database**: `estoque_automotivo`
- **Username**: `admin`
- **Password**: `admin123`
- **Port**: `5432`

As tabelas são criadas automaticamente pelo Hibernate na primeira execução.

## 🔧 Configurações

As principais configurações estão no arquivo `application.properties`:

- Porta da aplicação: `8080`
- CORS configurado para aceitar requisições de `localhost:5173` e `localhost:3000`
- JPA/Hibernate configurado para criar/atualizar tabelas automaticamente

## 📝 Validações

A API implementa validações nos seguintes campos:

### Marca:
- Nome: obrigatório, entre 2 e 100 caracteres, único

### Veículo:
- Modelo: obrigatório, entre 2 e 100 caracteres
- Marca ID: obrigatório, deve existir no banco
- Ano de Fabricação: obrigatório, entre 1900 e 2100
- Cor: obrigatória, entre 2 e 50 caracteres
- Preço: obrigatório, maior que zero
- Quilometragem: obrigatória, não pode ser negativa
- Status: obrigatório (DISPONIVEL ou VENDIDO)

## 🐛 Tratamento de Erros

A API retorna erros padronizados em JSON:

```json
{
  "timestamp": "2024-11-15T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Veículo não encontrado com ID: 1",
  "path": "/api/veiculos/1"
}
```

## 🔍 Logs

Para visualizar os logs da aplicação:

```bash
docker-compose logs -f backend
```

Para visualizar os logs do PostgreSQL:

```bash
docker-compose logs -f postgres
```

## 🧪 Testar a API

Você pode testar os endpoints usando:
- O próprio frontend React
- Postman
- cURL
- Qualquer cliente HTTP

Exemplo com cURL:

```bash
# Criar uma marca
curl -X POST http://localhost:8080/api/marcas \
  -H "Content-Type: application/json" \
  -d '{"nome":"Honda"}'

# Listar todas as marcas
curl http://localhost:8080/api/marcas
```

## 📚 Documentação Adicional

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 👨‍💻 Desenvolvimento

Para modificar o código:

1. Edite os arquivos Java no diretório `backend/src/`
2. Reconstrua e reinicie os containers:

```bash
docker-compose up --build
```

As alterações serão compiladas e aplicadas automaticamente.

---

✅ **Projeto pronto para uso!** Qualquer dúvida, verifique os logs ou abra uma issue.
