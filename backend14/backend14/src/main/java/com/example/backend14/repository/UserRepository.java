package com.example.backend14.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.backend14.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}