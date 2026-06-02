package com.itb.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "STATUS_PROJETO")
public class StatusProjeto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 50)
    private String nomeStatus;
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNomeStatus() { return nomeStatus; }
    public void setNomeStatus(String nomeStatus) { this.nomeStatus = nomeStatus; }
}