package com.itb.controller;

import com.itb.entity.Projeto;
import com.itb.repository.ProjetoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projetos")
@CrossOrigin(origins = "*")
public class ProjetoController {
    
    @Autowired
    private ProjetoRepository projetoRepository;
    
    @GetMapping
    public List<Projeto> listarTodos() {
        return projetoRepository.findAll();
    }
    
    @PostMapping
    public Projeto criar(@RequestBody Projeto projeto) {
        return projetoRepository.save(projeto);
    }
    
    @GetMapping("/{id}")
    public Projeto buscarPorId(@PathVariable Long id) {
        return projetoRepository.findById(id).orElse(null);
    }
}