package com.book.store.repository;


import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.book.store.model.Order_Model;
import com.book.store.model.User_Model;

@Repository
public interface Order_Repository extends JpaRepository<Order_Model, Long> {
    
    List<Order_Model> findByUser(User_Model user);
}


