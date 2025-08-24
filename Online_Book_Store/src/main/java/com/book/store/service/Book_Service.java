package com.book.store.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.book.store.model.Book_Model;
import com.book.store.repository.Book_Repository;

@Service
public class Book_Service {

    @Autowired
    private Book_Repository bookRepository;

    public Book_Model saveBook(Book_Model book) {
        return bookRepository.save(book);
    }

    public List<Book_Model> getAllBooks() {
        return bookRepository.findAll();
    }

    // Use long id for consistency!
    public Book_Model getBookById(long id) {
        return bookRepository.findById(id).orElse(null);
    }

    public Book_Model updateBook(long id, Book_Model book) {
        book.setId(id);
        return bookRepository.save(book);
    }

    public void deleteBook(long id) {
        bookRepository.deleteById(id);
    }

    public List<Book_Model> getBooksByCategory(String category) {
        return bookRepository.findByCategory(category);
    }

    public void updateStock(long bookId, Integer quantity) {
        Book_Model book = getBookById(bookId);
        if (book != null && quantity != null && book.getStockCount() >= quantity) {
            book.setStockCount(book.getStockCount() - quantity);
            bookRepository.save(book);
        }
    }
}