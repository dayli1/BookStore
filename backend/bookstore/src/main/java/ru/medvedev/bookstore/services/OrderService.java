package ru.medvedev.bookstore.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.dtos.OrderDto;
import ru.medvedev.bookstore.entities.Order;
import ru.medvedev.bookstore.mappers.OrderMapper;
import ru.medvedev.bookstore.repositories.OrderRepository;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {
    @Autowired
    private OrderRepository repository;
    @Autowired
    private OrderMapper mapper;

    public boolean create(Order order) {
        try {
            Order created = repository.save(order);
        } catch (Exception e) {
            return false;
        }
        return true;
    }

    public Long getAllCount(){return repository.count();}
    public List<OrderDto> getAll(){return repository.findAll().stream().map(order -> mapper.toDto(order)).toList();}

    public boolean confirm(Long id){
        try {
            Order order = repository.findById(id).get();
            order.setStatusId(2L);
            repository.save(order);
        } catch (Exception e) {
            return false;
        }
        return true;
    }

    public boolean cancel(Long id) {
        try {
            Order order = repository.findById(id).get();
            order.setStatusId(3L);
            repository.save(order);
        } catch (Exception e) {
            return false;
        }
        return true;
    }

    public List<OrderDto> getAllOrdersByUserId(Long id){
        List<Order> orders = repository.findAllByUserId(id);
        return orders.stream().map(order -> mapper.toDto(order)).toList();
    }

    public long countByOpenId(Long id) {
        return repository.countByStatusId(id);
    }

    public long countByCloseId(Long id) {
        return repository.countByStatusId(id);
    }

    public long countByRefuseId(Long id) {
        return repository.countByStatusId(id);
    }
}
