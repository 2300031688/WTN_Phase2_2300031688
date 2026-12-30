package com.student.auth.dto;
public class AuthResponse {
    private String token;
    private String role;
    private String email;
    private Long userId;
    private String fullName;

    public AuthResponse(String token, String role, String email, Long userId, String fullName) {
        this.token = token; this.role = role; this.email = email;
        this.userId = userId; this.fullName = fullName;
    }
    public String getToken() { return token; }
    public String getRole() { return role; }
    public String getEmail() { return email; }
    public Long getUserId() { return userId; }
    public String getFullName() { return fullName; }
}
