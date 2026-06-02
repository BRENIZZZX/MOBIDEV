package com.itb.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "PAGAMENTO")
public class Pagamento {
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
    private BigDecimal valor;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private FormaPagamento formaPagamento;
    
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private StatusPagamento status = StatusPagamento.PENDENTE;
    
    private LocalDateTime dataPagamento;
    
    @Column(length = 200)
    private String comprovante;
    
    public enum FormaPagamento {
        PIX, CARTAO, BOLETO, TRANSFERENCIA
    }
    
    public enum StatusPagamento {
        PENDENTE, PAGO, CANCELADO
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Projeto getProjeto() { return projeto; }
    public void setProjeto(Projeto projeto) { this.projeto = projeto; }
    
    public Usuario getProfissional() { return profissional; }
    public void setProfissional(Usuario profissional) { this.profissional = profissional; }
    
    public BigDecimal getValor() { return valor; }
    public void setValor(BigDecimal valor) { this.valor = valor; }
    
    public FormaPagamento getFormaPagamento() { return formaPagamento; }
    public void setFormaPagamento(FormaPagamento formaPagamento) { this.formaPagamento = formaPagamento; }
    
    public StatusPagamento getStatus() { return status; }
    public void setStatus(StatusPagamento status) { this.status = status; }
    
    public LocalDateTime getDataPagamento() { return dataPagamento; }
    public void setDataPagamento(LocalDateTime dataPagamento) { this.dataPagamento = dataPagamento; }
    
    public String getComprovante() { return comprovante; }
    public void setComprovante(String comprovante) { this.comprovante = comprovante; }
}