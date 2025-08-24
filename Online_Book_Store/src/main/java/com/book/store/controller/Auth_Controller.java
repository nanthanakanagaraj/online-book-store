package com.book.store.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.book.store.model.User_Model;
import com.book.store.service.User_Service;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class Auth_Controller {
    
    @Autowired
    private User_Service userService;
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User_Model user) {
        try {
            if (user.getRole() == null || user.getRole().isEmpty()) {
                user.setRole("CUSTOMER"); // Default role
            }
            User_Model savedUser = userService.saveUser(user);
            return ResponseEntity.ok(savedUser);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Registration failed");
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User_Model loginUser) {
        try {
            User_Model user = userService.loginUser(loginUser.getEmail(), loginUser.getPassword());
            if (user != null) {
                return ResponseEntity.ok(user);
            } else {
                return ResponseEntity.badRequest().body("Invalid credentials");
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Login failed");
        }
    }
}

