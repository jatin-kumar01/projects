package com.skillbid.auth.service;

import com.skillbid.auth.dto.AuthResponse;
import com.skillbid.auth.dto.LoginRequest;
import com.skillbid.auth.dto.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
