package com.book.store.model;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;


@Entity

public class OrderItem_Model {
	@Id
	@GeneratedValue(strategy  = GenerationType.IDENTITY)
	private Long id;
	@ManyToOne
	@JsonBackReference
	private Order_Model order;
	@ManyToOne
	private Book_Model book;
	private Integer quantity;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Order_Model getOrder() {
		return order;
	}
	public void setOrder(Order_Model order) {
		this.order = order;
	}
	public Book_Model getBook() {
		return book;
	}
	public void setBook(Book_Model book) {
		this.book = book;
	}
	public Integer getQuantity() {
		return quantity;
	}
	public void setQuantity(Integer quantity) {
		this.quantity = quantity;
	}
	
	
	
	
	
	

}
