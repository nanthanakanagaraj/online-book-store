package com.book.store.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.book.store.model.User_Model;

@Repository
public interface User_Repository extends JpaRepository<User_Model, Long> {
    
    User_Model findByEmailAndPassword(String email, String password);
    
    List<User_Model> findByRole(String role);
}

