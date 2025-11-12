package com.example.auth.dtos;

public class RegisterResponseDTO {
    public Long userId;
    public String username;
    public String role;
    public String message;

    public RegisterResponseDTO() {}

    public RegisterResponseDTO(Long userId, String username, String role) {
        this.userId = userId;
        this.username = username;
        this.role = role;
        this.message = "User registered successfully";
    }
}