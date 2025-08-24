package com.book.store.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.book.store.model.Book_Model;
import com.book.store.service.Book_Service;

@RestController
@RequestMapping("/books")
@CrossOrigin("*")
public class Book_Controller {
    
    @Autowired
    private Book_Service bookService;
    
    @PostMapping
    public ResponseEntity<?> saveBook(@RequestBody Book_Model book) {
        try {
            Book_Model savedBook = bookService.saveBook(book);
            return ResponseEntity.ok(savedBook);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error saving book");
        }
    }
    
    @GetMapping
    public List<Book_Model> getAllBooks(@RequestParam(required = false) String category) {
        if (category != null && !category.isEmpty()) {
            return bookService.getBooksByCategory(category);
        }
        return bookService.getAllBooks();
    }
    
    @GetMapping("/{id}")
    public Book_Model getBookById(@PathVariable Long id) {
        return bookService.getBookById(id);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateBook(@PathVariable Long id, @RequestBody Book_Model book) {
        try {
            Book_Model updatedBook = bookService.updateBook(id, book);
            return ResponseEntity.ok(updatedBook);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating book");
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
        return ResponseEntity.ok("Book deleted successfully");
    }
}

