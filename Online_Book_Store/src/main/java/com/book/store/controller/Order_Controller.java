package com.book.store.controller;



import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.book.store.model.Order_Model;
import com.book.store.model.User_Model;
import com.book.store.service.Order_Service;
import com.book.store.service.User_Service;

@RestController
@RequestMapping("/orders")
@CrossOrigin("*")
public class Order_Controller {
    
    @Autowired
    private Order_Service orderService;
    
    @Autowired
    private User_Service userService;
    
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody Order_Model order) {
        try {
            Order_Model savedOrder = orderService.placeOrder(order);
            return ResponseEntity.ok(savedOrder);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error placing order: " + e.getMessage());
        }
    }
    
    @GetMapping
    public List<Order_Model> getAllOrders() {
        return orderService.getAllOrders();
    }
    
    @GetMapping("/user/{userId}")
    public List<Order_Model> getOrdersByUserId(@PathVariable Long userId) {
        User_Model user = userService.getUserById(userId);
        if (user != null) {
            return orderService.getOrdersByUser(user);
        }
        return null;
    }
}

