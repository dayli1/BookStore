package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.medvedev.bookstore.dtos.BookDto;
import ru.medvedev.bookstore.services.OrderService;
import ru.medvedev.bookstore.dtos.OrderDto;
import ru.medvedev.bookstore.entities.Order;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/order")
public class OrderController {
    @Autowired
    private OrderService service;

    @PostMapping("/create")
    public ResponseEntity<Boolean> create(@RequestBody Order order){
        boolean result = service.create(order);

        if(result)
            return ResponseEntity.ok().build();

        return ResponseEntity.badRequest().build();
    }

    @GetMapping("/count")
    public Long getAllCount(){return service.getAllCount();}
    @GetMapping("/opened/count")
    public long getCountOpenedOrders(){return service.countByOpenId(1L);}
    @GetMapping("/closed/count")
    public long getCountClosedOrders(){return service.countByCloseId(2L);}
    @GetMapping("/refused/count")
    public long getCountRefusedOrders(){return service.countByRefuseId(3L);}

    @GetMapping("/all")
    public List<OrderDto> getAll(){return service.getAll();}

    @GetMapping("/all/{userId}")
    public List<OrderDto> getAllBooksByUserId(@PathVariable Long userId){
        return service.getAllOrdersByUserId(userId);
    }

    @PatchMapping(value = "/confirm/{id}")
    public ResponseEntity<Boolean> confirm(@PathVariable Long id){
        boolean confirmed = service.confirm(id);

        if(!confirmed)
            return ResponseEntity.noContent().build();

        return ResponseEntity.ok().body(true);
    }

    @PatchMapping(value = "/cancel/{id}")
    public ResponseEntity<Boolean> cancel(@PathVariable Long id){
        boolean confirmed = service.cancel(id);

        if(!confirmed)
            return ResponseEntity.noContent().build();

        return ResponseEntity.ok().body(true);
    }
}
