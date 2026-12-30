package com.student.auth;
import com.student.auth.dto.*;
import com.student.security.JwtUtil;
import com.student.user.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepo, PasswordEncoder encoder, JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepo.findByEmail(req.getEmail()).isPresent())
            throw new RuntimeException("Email already registered");

        User u = new User();
        u.setFullName(req.getFullName());
        u.setUniversityName(req.getUniversityName());
        u.setUniversityId(req.getUniversityId());
        u.setEmail(req.getEmail());
        u.setPassword(encoder.encode(req.getPassword()));
        u.setPhone(req.getPhone());
        u.setRole("USER");
        u = userRepo.save(u);

        String token = jwtUtil.generateToken(u.getEmail(), u.getRole());
        return new AuthResponse(token, u.getRole(), u.getEmail(), u.getId(), u.getFullName());
    }

    public AuthResponse login(LoginRequest req) {
        User u = userRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        if (!encoder.matches(req.getPassword(), u.getPassword()))
            throw new RuntimeException("Invalid credentials");

        String token = jwtUtil.generateToken(u.getEmail(), u.getRole());
        return new AuthResponse(token, u.getRole(), u.getEmail(), u.getId(), u.getFullName());
    }
}
