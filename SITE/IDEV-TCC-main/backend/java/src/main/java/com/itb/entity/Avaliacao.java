package com.itb.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "AVALIACAO")
public class Avaliacao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "deClienteID", nullable = false)
    private Usuario cliente;
    
    @ManyToOne
    @JoinColumn(name = "paraProfissionalID", nullable = false)
    private Usuario profissional;
    
    @ManyToOne
    @JoinColumn(name = "projetoID", nullable = false)
    private Projeto projeto;
    
    @Column(nullable = false)
    private Integer nota;
    
    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String comentario;
    
    @Column(insertable = false, updatable = false)
    private LocalDateTime dataAvaliacao;
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Usuario getCliente() { return cliente; }
    public void setCliente(Usuario cliente) { this.cliente = cliente; }
    
    public Usuario getProfissional() { return profissional; }
    public void setProfissional(Usuario profissional) { this.profissional = profissional; }
    
    public Projeto getProjeto() { return projeto; }
    public void setProjeto(Projeto projeto) { this.projeto = projeto; }
    
    public Integer getNota() { return nota; }
    public void setNota(Integer nota) { this.nota = nota; }
    
    public String getComentario() { return comentario; }
    public void setComentario(String comentario) { this.comentario = comentario; }
    
    public LocalDateTime getDataAvaliacao() { return dataAvaliacao; }
    public void setDataAvaliacao(LocalDateTime dataAvaliacao) { this.dataAvaliacao = dataAvaliacao; }
}