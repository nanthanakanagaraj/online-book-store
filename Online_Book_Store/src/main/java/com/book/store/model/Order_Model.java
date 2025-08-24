package com.book.store.model;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;


@Entity

public class Order_Model {
	@Id
	@GeneratedValue(strategy  = GenerationType.IDENTITY)
	private Long id;
	private LocalDateTime orderDate;
	private Double totalPrice;
	
	@ManyToOne
	@JsonBackReference
	private User_Model user;
	@OneToMany(mappedBy ="order",cascade=CascadeType.ALL)
	@JsonManagedReference
	private List<OrderItem_Model> orderItems;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public LocalDateTime getOrderDate() {
		return orderDate;
	}
	public void setOrderDate(LocalDateTime orderDate) {
		this.orderDate = orderDate;
	}
	public Double getTotalPrice() {
		return totalPrice;
	}
	public void setTotalPrice(Double totalPrice) {
		this.totalPrice = totalPrice;
	}
	public User_Model getUser() {
		return user;
	}
	public void setUser(User_Model user) {
		this.user = user;
	}
	public List<OrderItem_Model> getOrderItems() {
		return orderItems;
	}
	public void setOrderItems(List<OrderItem_Model> orderItems) {
		this.orderItems = orderItems;
	}
	
	

}


