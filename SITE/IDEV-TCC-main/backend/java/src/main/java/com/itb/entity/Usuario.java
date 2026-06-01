package com.itb.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "USUARIO")
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String nome;
    
    @Column(nullable = false, unique = true, length = 100)
    private String email;
    
    @Column(nullable = false, length = 100)
    private String senha;
    
    @Column(length = 200)
    private String fotoAcesso;
    
    private LocalDateTime dataCadastro;
    
    @PrePersist
    protected void onCreate() {
        dataCadastro = LocalDateTime.now();
    }
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TipoUsuario tipo;
    
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private StatusUsuario statusUsuario = StatusUsuario.ATIVO;
    
    @Column(length = 14)
    private String cpf;
    
    @Column(length = 18)
    private String cnpj;
    
    public enum TipoUsuario {
        cliente, profissional
    }
    
    public enum StatusUsuario {
        ATIVO, INATIVO, TROCAR_SENHA
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }
    
    public String getFotoAcesso() { return fotoAcesso; }
    public void setFotoAcesso(String fotoAcesso) { this.fotoAcesso = fotoAcesso; }
    
    public LocalDateTime getDataCadastro() { return dataCadastro; }
    public void setDataCadastro(LocalDateTime dataCadastro) { this.dataCadastro = dataCadastro; }
    
    public TipoUsuario getTipo() { return tipo; }
    public void setTipo(TipoUsuario tipo) { this.tipo = tipo; }
    
    public StatusUsuario getStatusUsuario() { return statusUsuario; }
    public void setStatusUsuario(StatusUsuario statusUsuario) { this.statusUsuario = statusUsuario; }
    
    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }
    
    public String getCnpj() { return cnpj; }
    public void setCnpj(String cnpj) { this.cnpj = cnpj; }
}