package com.itb.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "PROPOSTA")
public class Proposta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "projetoID", nullable = false)
    private Projeto projeto;
    
    @ManyToOne
    @JoinColumn(name = "profissionalID", nullable = false)
    private Usuario profissional;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal valorProposto;
    
    @Column(nullable = false)
    private Integer prazoEstimado;
    
    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String mensagem;
    
    @Column(insertable = false, updatable = false)
    private LocalDateTime dataProposta;
    
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private StatusProposta status = StatusProposta.PENDENTE;
    
    public enum StatusProposta {
        PENDENTE, ACEITA, RECUSADA
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Projeto getProjeto() { return projeto; }
    public void setProjeto(Projeto projeto) { this.projeto = projeto; }
    
    public Usuario getProfissional() { return profissional; }
    public void setProfissional(Usuario profissional) { this.profissional = profissional; }
    
    public BigDecimal getValorProposto() { return valorProposto; }
    public void setValorProposto(BigDecimal valorProposto) { this.valorProposto = valorProposto; }
    
    public Integer getPrazoEstimado() { return prazoEstimado; }
    public void setPrazoEstimado(Integer prazoEstimado) { this.prazoEstimado = prazoEstimado; }
    
    public String getMensagem() { return mensagem; }
    public void setMensagem(String mensagem) { this.mensagem = mensagem; }
    
    public LocalDateTime getDataProposta() { return dataProposta; }
    public void setDataProposta(LocalDateTime dataProposta) { this.dataProposta = dataProposta; }
    
    public StatusProposta getStatus() { return status; }
    public void setStatus(StatusProposta status) { this.status = status; }
}