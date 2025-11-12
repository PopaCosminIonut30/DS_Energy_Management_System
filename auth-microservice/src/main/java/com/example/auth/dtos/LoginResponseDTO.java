package com.example.auth.dtos;

public class LoginResponseDTO {
    public String token;
    public Long userId;
    public String username;
    public String role;
    public String message;

    public LoginResponseDTO() {}

    public LoginResponseDTO(String token, Long userId, String username, String role) {
        this.token = token;
        this.userId = userId;
        this.username = username;
        this.role = role;
        this.message = "Login successful";
    }
}