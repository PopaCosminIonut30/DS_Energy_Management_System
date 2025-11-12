package com.example.user.dtos;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class UserDTO {
    public Long id;

    @NotBlank
    public String username;

    @NotNull
    public String role;

    public String address;

    @Email
    public String email;
}