package com.itb.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "PROJETO")
public class Projeto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "clienteID", nullable = false)
    private Usuario cliente;
    
    @ManyToOne
    @JoinColumn(name = "categoriaID", nullable = false)
    private Categoria categoria;
    
    @Column(nullable = false, length = 150)
    private String titulo;
    
    @Column(nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String descricao;
    
    @Column(precision = 10, scale = 2)
    private BigDecimal orcamento;
    
    @Enumerated(EnumType.STRING)
    @Column(length = 30)
    private StatusProjeto status = StatusProjeto.ABERTO;
    
    @Column(insertable = false, updatable = false)
    private LocalDateTime dataPublicacao;
    
    public enum StatusProjeto {
        ABERTO, EM_ANDAMENTO, CONCLUIDO
    }
    
    @PrePersist
    protected void onCreate() {
        dataPublicacao = LocalDateTime.now();
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Usuario getCliente() { return cliente; }
    public void setCliente(Usuario cliente) { this.cliente = cliente; }
    
    public Categoria getCategoria() { return categoria; }
    public void setCategoria(Categoria categoria) { this.categoria = categoria; }
    
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    
    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    
    public BigDecimal getOrcamento() { return orcamento; }
    public void setOrcamento(BigDecimal orcamento) { this.orcamento = orcamento; }
    
    public StatusProjeto getStatus() { return status; }
    public void setStatus(StatusProjeto status) { this.status = status; }
    
    public LocalDateTime getDataPublicacao() { return dataPublicacao; }
    public void setDataPublicacao(LocalDateTime dataPublicacao) { this.dataPublicacao = dataPublicacao; }
}