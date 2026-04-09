package com.example.backend14.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.backend14.entity.User;
import com.example.backend14.service.UserService;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class UserController {

    @Autowired
    private UserService service;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        boolean valid = service.login(user.getUsername(), user.getPassword());
        return valid ? "Login Success" : "Invalid Credentials";
    }
}