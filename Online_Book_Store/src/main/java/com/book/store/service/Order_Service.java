package com.book.store.service;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.book.store.model.Book_Model;
import com.book.store.model.OrderItem_Model;
import com.book.store.model.Order_Model;
import com.book.store.model.User_Model;
import com.book.store.repository.OrderItem_Repository;
import com.book.store.repository.Order_Repository;

@Service
public class Order_Service {

    @Autowired
    private Order_Repository orderRepository;

    @Autowired
    private OrderItem_Repository orderItemRepository;

    @Autowired
    private Book_Service bookService;

    public Order_Model saveOrder(Order_Model order) {
        order.setOrderDate(LocalDateTime.now());
        return orderRepository.save(order);
    }

    public List<Order_Model> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order_Model> getOrdersByUser(User_Model user) {
        return orderRepository.findByUser(user);
    }

    // ⭐ This is the updated method ⭐
    public Order_Model placeOrder(Order_Model order) {
        Double totalPrice = 0.0;

        for (OrderItem_Model item : order.getOrderItems()) {
            // Fetch the real Book from DB using the id from JSON
            Long  bookId = item.getBook().getId();
            Book_Model realBook = bookService.getBookById(bookId);
            item.setBook(realBook); // set the full book object

            // Now price will not be null!
            totalPrice += realBook.getPrice() * item.getQuantity();

            // Update stock using the real book id
            bookService.updateStock(bookId, item.getQuantity());
        }

        order.setTotalPrice(totalPrice);
        order.setOrderDate(LocalDateTime.now());

        Order_Model savedOrder = orderRepository.save(order);

        // Save order items with the correct order reference
        for (OrderItem_Model item : order.getOrderItems()) {
            item.setOrder(savedOrder);
            orderItemRepository.save(item);
        }

        return savedOrder;
    }
}