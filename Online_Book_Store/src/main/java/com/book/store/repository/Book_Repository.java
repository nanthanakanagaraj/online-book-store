package com.book.store.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.book.store.model.Book_Model;

@Repository
public interface Book_Repository extends JpaRepository<Book_Model, Long> {
    
    List<Book_Model> findByCategory(String category);
}


