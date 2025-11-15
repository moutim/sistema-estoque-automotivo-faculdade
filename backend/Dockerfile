FROM maven:3.9-eclipse-temurin-17 as builder

WORKDIR /app

# Copiar arquivos do Maven
COPY pom.xml .
COPY src ./src

# Compilar o projeto
RUN mvn clean package -DskipTests

# Stage final
FROM eclipse-temurin:17-jre

WORKDIR /app

# Copiar o JAR do estágio de build
COPY --from=builder /app/target/*.jar app.jar

# Expor porta
EXPOSE 8080

# Comando para executar a aplicação
ENTRYPOINT ["java", "-jar", "app.jar"]
