
# Relatório Técnico – Sistema de Gestão de Estoque de Veículos

**Autor:** Seu Nome Completo
**Data:** 15 de novembro de 2025

---

## Parte Teórica

### 1. Levantamento de Requisitos

Para entender as necessidades do sistema, foi realizado um levantamento de requisitos por meio de perguntas e respostas simuladas com o *stakeholder* (dono da concessionária).

| Pergunta | Resposta Simulada |
| :--- | :--- |
| **1. Qual o objetivo principal do sistema?** | Gerenciar de forma eficiente o estoque de veículos da concessionária, automatizando o controle de entrada, saída e consulta de informações. |
| **2. Que informações são essenciais para cadastrar um veículo?** | Modelo, marca, ano de fabricação, cor, preço, quilometragem e o status (se está disponível ou já foi vendido). |
| **3. Como as marcas dos veículos devem ser gerenciadas?** | Deve haver um cadastro separado para as marcas, permitindo que um veículo seja associado a uma marca existente. |
| **4. Que tipo de operações os usuários poderão realizar com os veículos?** | Os usuários devem poder cadastrar novos veículos, visualizar a lista completa, editar informações de um veículo (como preço ou status) e remover um veículo do estoque. |
| **5. É necessário buscar ou filtrar os veículos por características específicas?** | Sim, é fundamental. A busca deve permitir filtrar por marca, modelo, faixa de preço, ano e status. |
| **6. Como o status de um veículo deve ser controlado?** | O status deve ser simples, inicialmente "Disponível" ou "Vendido". Ao cadastrar, o padrão será "Disponível". |
| **7. Quem terá acesso ao sistema?** | Inicialmente, os gerentes e vendedores da loja, sem necessidade de diferentes níveis de permissão. |
| **8. O sistema precisa ser acessível de qualquer lugar?** | Sim, o ideal é que seja uma aplicação web para que possa ser acessada de computadores ou tablets conectados à internet. |
| **9. Como os dados devem ser armazenados?** | Devem ser armazenados de forma segura e persistente em um banco de dados relacional. |
| **10. Existe alguma preferência de tecnologia?** | Não, mas buscamos uma solução robusta, moderna e de fácil manutenção. |

### 2. Descrição das Principais Entidades

O sistema foi modelado com base em duas entidades centrais: `Veiculo` e `Marca`.

#### **Veiculo**
Representa um carro no estoque da concessionária. É a entidade principal do sistema e contém todos os detalhes relevantes para sua comercialização e gestão.

- **Atributos:**
  - `id`: Identificador único (Chave Primária).
  - `modelo`: Nome do modelo do veículo (ex: "Onix", "Corolla").
  - `marca`: Relacionamento com a entidade `Marca`.
  - `anoFabricacao`: Ano de fabricação do veículo.
  - `cor`: Cor predominante do veículo.
  - `preco`: Preço de venda em Reais (R$).
  - `quilometragem`: Distância percorrida pelo veículo em quilômetros.
  - `status`: Situação do veículo no estoque (`DISPONIVEL` ou `VENDIDO`).

#### **Marca**
Representa a fabricante do veículo. Esta entidade ajuda a organizar e agrupar os veículos, facilitando a busca e a geração de relatórios.

- **Atributos:**
  - `id`: Identificador único (Chave Primária).
  - `nome`: Nome da marca (ex: "Chevrolet", "Toyota").
  - `veiculos`: Lista de veículos associados a esta marca.

### 3. Aplicação de Conceitos de Programação Orientada a Objetos (POO)

A POO foi a base para o desenvolvimento do backend em Java, garantindo um código mais organizado, reutilizável e de fácil manutenção.

- **Classes e Atributos:**
  - As entidades `Veiculo` e `Marca` foram mapeadas como classes Java (`Veiculo.java`, `Marca.java`). Seus atributos (campos da tabela no banco de dados) foram declarados como propriedades privadas, seguindo as boas práticas de encapsulamento.

- **Métodos:**
  - As classes de Serviço (`VeiculoService`, `MarcaService`) contêm os métodos que implementam as regras de negócio, como `create()`, `update()`, `delete()` e `findAll()`.
  - As classes de Controller (`VeiculoController`, `MarcaController`) possuem métodos que expõem a API REST, como `@GetMapping`, `@PostMapping`, etc., tratando as requisições HTTP e delegando a lógica para os serviços.

- **Encapsulamento:**
  - Todos os atributos das classes de modelo (`Veiculo`, `Marca`) são privados. O acesso a eles é feito por meio de métodos públicos (getters e setters), gerenciados automaticamente pela biblioteca Lombok (`@Data`), que protege a integridade dos dados e oculta a complexidade interna dos objetos.

- **Herança e Polimorfismo:**
  - Embora não haja herança direta entre as classes de modelo, o conceito é amplamente utilizado pelo framework Spring Data JPA. Nossos *repositories* (`VeiculoRepository`, `MarcaRepository`) herdam da interface `JpaRepository`. Isso permite que nossas classes de repositório herdem métodos CRUD prontos (`save()`, `findById()`, `findAll()`, `deleteById()`, etc.) sem a necessidade de implementá-los, um exemplo claro de reutilização de código e polimorfismo.

### 4. Requisitos Funcionais e Não Funcionais

#### Requisitos Funcionais (O que o sistema faz)
- **RF01:** O sistema deve permitir o cadastro de novos veículos.
- **RF02:** O sistema deve permitir a visualização de todos os veículos em uma lista ou tabela.
- **RF03:** O sistema deve permitir a edição de todas as informações de um veículo cadastrado.
- **RF04:** O sistema deve permitir a remoção de um veículo do estoque.
- **RF05:** O sistema deve permitir o cadastro, edição e remoção de marcas de veículos.
- **RF06:** O sistema deve permitir a associação de um veículo a uma marca.
- **RF07:** O sistema deve fornecer filtros para buscar veículos por modelo, marca e status.

#### Requisitos Não Funcionais (Como o sistema faz)
- **RNF01 (Usabilidade):** A interface do usuário deve ser intuitiva e de fácil utilização, exigindo mínimo treinamento.
- **RNF02 (Desempenho):** As consultas e listagens de veículos devem ser exibidas em menos de 2 segundos.
- **RNF03 (Segurança):** O acesso à API deve ser protegido para evitar manipulação não autorizada de dados (implementado via CORS e com potencial para futura adição de autenticação).
- **RNF04 (Manutenibilidade):** O código-fonte deve ser bem estruturado, comentado e seguir as convenções da linguagem para facilitar futuras manutenções e evoluções.
- **RNF05 (Portabilidade):** A aplicação deve ser containerizada (usando Docker) para garantir que funcione de forma consistente em diferentes ambientes.

### 5. Justificativa das Tecnologias Escolhidas

- **Java e Spring Boot (Backend):** Java é uma linguagem robusta, madura e com excelente performance, ideal para aplicações corporativas. O Spring Boot acelera o desenvolvimento drasticamente, fornecendo um ecossistema completo para criar APIs REST, gerenciar dependências, conectar-se a bancos de dados (com o Spring Data JPA) e configurar a segurança de forma simplificada.

- **MySQL (Banco de Dados):** É um dos sistemas de gerenciamento de banco de dados relacionais mais populares e confiáveis do mundo. Sua compatibilidade com o JPA (via driver JDBC) é total, além de ser gratuito, de código aberto e ter uma vasta documentação e comunidade.

- **React e Vite (Frontend):** React foi escolhido por sua arquitetura baseada em componentes, que facilita a criação de interfaces de usuário complexas e reutilizáveis. Vite foi usado como *build tool* por oferecer um ambiente de desenvolvimento extremamente rápido (*Hot Module Replacement*) e otimizar o projeto para produção.

- **Docker:** A utilização do `docker-compose` permite criar um ambiente de desenvolvimento e produção padronizado e isolado, unificando o backend, o frontend e o banco de dados em contêineres, o que simplifica a configuração e o deploy.

---

## Parte Prática

### Prints do Sistema Funcionando

**Instrução:** Substitua os textos abaixo pelas capturas de tela da sua aplicação.

#### 1. Tela Principal (Listagem de Veículos)
*(Aqui você deve inserir um print da tela principal do seu sistema, mostrando a tabela com os veículos cadastrados.)*
**[INSIRA AQUI O PRINT DA TELA PRINCIPAL]**

#### 2. Modal de Cadastro de Novo Veículo
*(Aqui você deve inserir um print do modal ou formulário de adição de um novo veículo, com os campos preenchidos.)*
**[INSIRA AQUI O PRINT DO MODAL DE CADASTRO]**

#### 3. Modal de Edição de Veículo
*(Aqui você deve inserir um print do modal de edição, mostrando os dados de um veículo sendo alterados.)*
**[INSIRA AQUI O PRINT DO MODAL DE EDIÇÃO]**

#### 4. Funcionalidade de Filtro
*(Aqui você deve inserir um print da tela principal com o filtro de busca ativado, mostrando um resultado filtrado.)*
**[INSIRA AQUI O PRINT DA TELA COM FILTRO]**

### Códigos Principais

#### Backend (Java/Spring Boot)

**`Veiculo.java` (Entidade)**
```java
package com.estoque.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "veiculos")
@Data
public class Veiculo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String modelo;

    @ManyToOne
    @JoinColumn(name = "marca_id", nullable = false)
    private Marca marca;

    private Integer anoFabricacao;
    private String cor;
    private BigDecimal preco;
    private Integer quilometragem;

    @Enumerated(EnumType.STRING)
    private StatusVeiculo status;

    public enum StatusVeiculo {
        DISPONIVEL,
        VENDIDO
    }
}
```

**`VeiculoController.java` (API REST)**
```java
package com.estoque.controller;

import com.estoque.dto.VeiculoRequestDTO;
import com.estoque.dto.VeiculoResponseDTO;
import com.estoque.service.VeiculoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/veiculos")
@RequiredArgsConstructor
public class VeiculoController {

    private final VeiculoService veiculoService;

    @GetMapping
    public ResponseEntity<List<VeiculoResponseDTO>> getAllVeiculos() {
        List<VeiculoResponseDTO> veiculos = veiculoService.findAll();
        return ResponseEntity.ok(veiculos);
    }

    @PostMapping
    public ResponseEntity<VeiculoResponseDTO> createVeiculo(@Valid @RequestBody VeiculoRequestDTO requestDTO) {
        VeiculoResponseDTO veiculo = veiculoService.create(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(veiculo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<VeiculoResponseDTO> updateVeiculo(
            @PathVariable Long id,
            @Valid @RequestBody VeiculoRequestDTO requestDTO) {
        VeiculoResponseDTO veiculo = veiculoService.update(id, requestDTO);
        return ResponseEntity.ok(veiculo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVeiculo(@PathVariable Long id) {
        veiculoService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
```

**`VeiculoService.java` (Regras de Negócio)**
```java
package com.estoque.service;

import com.estoque.dto.VeiculoRequestDTO;
import com.estoque.dto.VeiculoResponseDTO;
import com.estoque.exception.ResourceNotFoundException;
import com.estoque.model.Marca;
import com.estoque.model.Veiculo;
import com.estoque.repository.MarcaRepository;
import com.estoque.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class VeiculoService {

    private final VeiculoRepository veiculoRepository;
    private final MarcaRepository marcaRepository;

    @Transactional
    public VeiculoResponseDTO create(VeiculoRequestDTO requestDTO) {
        Marca marca = marcaRepository.findById(requestDTO.getMarcaId())
                .orElseThrow(() -> new ResourceNotFoundException("Marca não encontrada"));

        Veiculo veiculo = new Veiculo();
        // Mapeamento do DTO para a entidade
        veiculo.setModelo(requestDTO.getModelo());
        veiculo.setMarca(marca);
        veiculo.setAnoFabricacao(requestDTO.getAnoFabricacao());
        veiculo.setCor(requestDTO.getCor());
        veiculo.setPreco(requestDTO.getPreco());
        veiculo.setQuilometragem(requestDTO.getQuilometragem());
        veiculo.setStatus(requestDTO.getStatus());

        Veiculo savedVeiculo = veiculoRepository.save(veiculo);
        return toResponseDTO(savedVeiculo); // Mapeia a entidade para o DTO de resposta
    }
    // ... outros métodos (update, delete, findById, findAll)
}
```

#### Frontend (React)

**`VehicleList.jsx` (Componente Principal da Página)**
```jsx
import React, { useState, useEffect } from 'react';
import { vehicleService } from '../../services/api';
import VehicleTable from '../../components/VehicleTable/VehicleTable';
import VehicleForm from '../../components/VehicleForm/VehicleForm';
import Modal from '../../components/Modal/Modal';
// ... outros imports

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    const response = await vehicleService.getAll();
    setVehicles(response.data);
  };

  const handleSubmit = async (vehicleData) => {
    if (selectedVehicle) {
      await vehicleService.update(selectedVehicle.id, vehicleData);
    } else {
      await vehicleService.create(vehicleData);
    }
    loadVehicles();
    closeModal();
  };

  const handleDelete = async (vehicle) => {
    await vehicleService.delete(vehicle.id);
    loadVehicles();
  };

  // ... lógicas para abrir/fechar modal

  return (
    <div className="vehicle-list">
      {/* Botão para abrir modal de adição */}
      <button onClick={openAddModal}>Novo Veículo</button>

      <VehicleTable
        vehicles={vehicles}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <VehicleForm
          vehicle={selectedVehicle}
          onSubmit={handleSubmit}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
};

export default VehicleList;
```

---