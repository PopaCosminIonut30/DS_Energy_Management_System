package com.example.auth.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "credentials")
public class Credential {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false, unique = true)
    public String username;

    @Column(nullable = false)
    public String encodedPassword;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    public Role role;

    public enum Role {
        ADMIN,
        CLIENT
    }
}