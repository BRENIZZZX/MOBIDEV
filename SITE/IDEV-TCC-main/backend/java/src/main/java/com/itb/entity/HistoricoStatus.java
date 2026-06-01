package com.itb.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "HISTORICO_STATUS")
public class HistoricoStatus {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "projetoID", nullable = false)
    private Projeto projeto;
    
    @ManyToOne
    @JoinColumn(name = "statusID", nullable = false)
    private StatusProjeto statusProjeto;
    
    private LocalDateTime dataStatus;
    
    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String observacao;
    
    @PrePersist
    protected void onCreate() {
        dataStatus = LocalDateTime.now();
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Projeto getProjeto() { return projeto; }
    public void setProjeto(Projeto projeto) { this.projeto = projeto; }
    
    public StatusProjeto getStatusProjeto() { return statusProjeto; }
    public void setStatusProjeto(StatusProjeto statusProjeto) { this.statusProjeto = statusProjeto; }
    
    public LocalDateTime getDataStatus() { return dataStatus; }
    public void setDataStatus(LocalDateTime dataStatus) { this.dataStatus = dataStatus; }
    
    public String getObservacao() { return observacao; }
    public void setObservacao(String observacao) { this.observacao = observacao; }
}