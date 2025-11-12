package com.example.auth.dtos;

import jakarta.validation.constraints.NotBlank;

public class LoginDTO {
    @NotBlank
    public String username;

    @NotBlank
    public String password;
}