package com.book.store.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.book.store.model.OrderItem_Model;

public interface OrderItem_Repository extends JpaRepository<OrderItem_Model, Long>{
	
}

