package com.careidoso;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Classe principal do projeto CareIdoso.
 *
 * A anotação @SpringBootApplication ativa:
 *  - Configuração automática do Spring
 *  - Varredura de componentes (Controllers, Services, Repositories)
 *  - Configuração do Spring Boot
 */
@SpringBootApplication
public class CareidosoApplication {

    public static void main(String[] args) {
        SpringApplication.run(CareidosoApplication.class, args);
        System.out.println("==============================================");
        System.out.println("  CareIdoso iniciado com sucesso!");
        System.out.println("  Acesse: http://localhost:8080/idosos");
        System.out.println("==============================================");
    }

}
