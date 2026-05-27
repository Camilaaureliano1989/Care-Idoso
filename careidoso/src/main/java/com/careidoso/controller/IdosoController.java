package com.careidoso.controller;

import com.careidoso.model.Idoso;
import com.careidoso.service.IdosoService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Controller REST de Idoso - expõe os endpoints da API.
 *
 * @RestController → indica que esta classe é um Controller REST (retorna JSON)
 * @RequestMapping → define o prefixo de todas as rotas: /idosos
 * @CrossOrigin    → permite chamadas de qualquer origem (útil para testes com Postman/frontend)
 */
@RestController
@RequestMapping("/idosos")
@CrossOrigin(origins = "*")
public class IdosoController {

    /**
     * Injeção do Service via @Autowired.
     */
    @Autowired
    private IdosoService idosoService;

    // =============================================
    // GET /idosos
    // Lista todos os idosos
    // =============================================

    /**
     * Retorna a lista de todos os idosos cadastrados.
     *
     * Método HTTP : GET
     * URL         : http://localhost:8080/idosos
     * Resposta    : 200 OK + lista de idosos em JSON
     */
    @GetMapping
    public ResponseEntity<List<Idoso>> listarTodos() {
        List<Idoso> idosos = idosoService.listarTodos();
        return ResponseEntity.ok(idosos);
    }

    // =============================================
    // GET /idosos/{id}
    // Busca um idoso pelo ID
    // =============================================

    /**
     * Retorna os dados de um idoso específico pelo ID.
     *
     * Método HTTP : GET
     * URL         : http://localhost:8080/idosos/1
     * Resposta    : 200 OK + dados do idoso
     *             : 404 Not Found se não existir
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> buscarPorId(@PathVariable Long id) {
        try {
            Idoso idoso = idosoService.buscarPorId(id);
            return ResponseEntity.ok(idoso);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(criarMensagem("erro", e.getMessage()));
        }
    }

    // =============================================
    // POST /idosos
    // Cadastra um novo idoso
    // =============================================

    /**
     * Cadastra um novo idoso no sistema.
     *
     * Método HTTP : POST
     * URL         : http://localhost:8080/idosos
     * Body        : JSON com os dados do idoso
     * Resposta    : 201 Created + dados do idoso criado
     *             : 400 Bad Request se os dados forem inválidos
     */
    @PostMapping
    public ResponseEntity<?> cadastrar(@Valid @RequestBody Idoso idoso) {
        try {
            Idoso novoIdoso = idosoService.cadastrar(idoso);
            return ResponseEntity.status(HttpStatus.CREATED).body(novoIdoso);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(criarMensagem("erro", e.getMessage()));
        }
    }

    // =============================================
    // PUT /idosos/{id}
    // Atualiza um idoso existente
    // =============================================

    /**
     * Atualiza os dados de um idoso existente.
     *
     * Método HTTP : PUT
     * URL         : http://localhost:8080/idosos/1
     * Body        : JSON com os novos dados
     * Resposta    : 200 OK + dados atualizados
     *             : 404 Not Found se não existir
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(@PathVariable Long id,
                                       @Valid @RequestBody Idoso idoso) {
        try {
            Idoso idosoAtualizado = idosoService.atualizar(id, idoso);
            return ResponseEntity.ok(idosoAtualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(criarMensagem("erro", e.getMessage()));
        }
    }

    // =============================================
    // DELETE /idosos/{id}
    // Remove um idoso pelo ID
    // =============================================

    /**
     * Remove um idoso do sistema pelo ID.
     *
     * Método HTTP : DELETE
     * URL         : http://localhost:8080/idosos/1
     * Resposta    : 200 OK + mensagem de sucesso
     *             : 404 Not Found se não existir
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> remover(@PathVariable Long id) {
        try {
            idosoService.remover(id);
            return ResponseEntity.ok(criarMensagem("sucesso", "Idoso com ID " + id + " removido com sucesso."));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(criarMensagem("erro", e.getMessage()));
        }
    }

    // =============================================
    // GET /idosos/buscar?nome=maria
    // Busca idosos pelo nome
    // =============================================

    /**
     * Busca idosos cujo nome contenha o texto informado.
     *
     * Método HTTP : GET
     * URL         : http://localhost:8080/idosos/buscar?nome=maria
     * Resposta    : 200 OK + lista de idosos encontrados
     */
    @GetMapping("/buscar")
    public ResponseEntity<List<Idoso>> buscarPorNome(@RequestParam String nome) {
        List<Idoso> idosos = idosoService.buscarPorNome(nome);
        return ResponseEntity.ok(idosos);
    }

    // =============================================
    // Método auxiliar para criar mensagens JSON
    // =============================================

    /**
     * Cria um mapa com chave/valor para resposta JSON padronizada.
     * Ex: { "status": "erro", "mensagem": "Idoso não encontrado." }
     */
    private Map<String, String> criarMensagem(String status, String mensagem) {
        Map<String, String> resposta = new HashMap<>();
        resposta.put("status", status);
        resposta.put("mensagem", mensagem);
        return resposta;
    }

}
