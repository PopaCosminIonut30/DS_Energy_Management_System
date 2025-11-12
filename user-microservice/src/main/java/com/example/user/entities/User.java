package com.example.user.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false, unique = true)
    public String username;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    public Role role;

    public String address;

    @Column(unique = true)
    public String email;

    public enum Role {
        ADMIN,
        CLIENT
    }
}