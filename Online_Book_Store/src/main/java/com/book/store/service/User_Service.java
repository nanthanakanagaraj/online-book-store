package com.book.store.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.book.store.model.User_Model;
import com.book.store.repository.User_Repository;

@Service
public class User_Service {
    
    @Autowired
    private User_Repository userRepository;
    
    public User_Model saveUser(User_Model user) {
        return userRepository.save(user);
    }
    
    public List<User_Model> getAllUsers() {
        return userRepository.findAll();   
    }
    
    public User_Model getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }
    
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    
    public User_Model loginUser(String email, String password) {
        return userRepository.findByEmailAndPassword(email, password);
    }
    
    public List<User_Model> getCustomers() {
        return userRepository.findByRole("CUSTOMER");
    }
}

