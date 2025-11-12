package com.example.auth.services;

import com.example.auth.dtos.LoginDTO;
import com.example.auth.dtos.LoginResponseDTO;
import com.example.auth.dtos.RegisterDTO;
import com.example.auth.dtos.RegisterResponseDTO;
import com.example.auth.entities.Credential;
import com.example.auth.repositories.CredentialRepository;
import com.example.auth.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final CredentialRepository credentialRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Autowired
    public AuthService(CredentialRepository credentialRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil) {
        this.credentialRepository = credentialRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @Transactional
    public RegisterResponseDTO register(RegisterDTO registerDTO) {
        if (credentialRepository.existsByUsername(registerDTO.username)) {
            throw new RuntimeException("Username already exists");
        }

        Credential credential = new Credential();
        credential.username = registerDTO.username;
        credential.encodedPassword = passwordEncoder.encode(registerDTO.password);
        credential.role = Credential.Role.CLIENT;

        Credential savedCredential = credentialRepository.save(credential);

        return new RegisterResponseDTO(
                savedCredential.id,
                savedCredential.username,
                savedCredential.role.name()
        );
    }

    public LoginResponseDTO login(LoginDTO loginDTO) {
        Credential credential = credentialRepository.findByUsername(loginDTO.username)
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!passwordEncoder.matches(loginDTO.password, credential.encodedPassword)) {
            throw new RuntimeException("Invalid username or password");
        }

        String token = jwtUtil.generateToken(
                credential.id,
                credential.username,
                credential.role.name()
        );

        return new LoginResponseDTO(
                token,
                credential.id,
                credential.username,
                credential.role.name()
        );
    }

    public boolean validateToken(String token) {
        return jwtUtil.validateToken(token);
    }

    public Long getUserIdFromToken(String token) {
        return jwtUtil.extractUserId(token);
    }

    public String getRoleFromToken(String token) {
        return jwtUtil.extractRole(token);
    }
}