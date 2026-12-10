package ru.medvedev.bookstore.controllers;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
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
        log.info("Запрос создания заказа: userId={}, bookId={}", order.getUserId(), order.getBookId());
        boolean result = service.create(order);

        if(result) {
            log.info("Заказ создан: userId={}, bookId={}", order.getUserId(), order.getBookId());
            return ResponseEntity.ok().build();
        }

        log.warn("Заказ не создан: userId={}, bookId={}", order.getUserId(), order.getBookId());
        return ResponseEntity.badRequest().build();
    }

    @GetMapping("/count")
    public Long getAllCount(){
        Long count = service.getAllCount();
        log.info("Количество заказов: {}", count);
        return count;
    }

    @GetMapping("/opened/count")
    public long getCountOpenedOrders(){
        long count = service.countByOpenId(1L);
        log.info("Количество открытых заказов: {}", count);
        return count;
    }

    @GetMapping("/closed/count")
    public long getCountClosedOrders(){
        long count = service.countByCloseId(2L);
        log.info("Количество закрытых заказов: {}", count);
        return count;
    }

    @GetMapping("/refused/count")
    public long getCountRefusedOrders(){
        long count = service.countByRefuseId(3L);
        log.info("Количество отклонённых заказов: {}", count);
        return count;
    }

    @GetMapping("/all")
    public List<OrderDto> getAll(){
        List<OrderDto> orders = service.getAll();
        log.info("Список всех заказов отдан: {} шт.", orders.size());
        return orders;
    }

    @GetMapping("/all/{userId}")
    public List<OrderDto> getAllBooksByUserId(@PathVariable Long userId){
        log.info("Запрос заказов пользователя: userId={}", userId);
        List<OrderDto> orders = service.getAllOrdersByUserId(userId);
        log.info("Заказы пользователя отданы: userId={}, {} шт.", userId, orders.size());
        return orders;
    }

    @PatchMapping(value = "/confirm/{id}")
    public ResponseEntity<Boolean> confirm(@PathVariable Long id){
        log.info("Запрос подтверждения заказа: id={}", id);
        boolean confirmed = service.confirm(id);

        if(!confirmed) {
            log.warn("Заказ не подтверждён: id={}", id);
            return ResponseEntity.noContent().build();
        }

        log.info("Заказ подтверждён: id={}", id);
        return ResponseEntity.ok().body(true);
    }

    @PatchMapping(value = "/cancel/{id}")
    public ResponseEntity<Boolean> cancel(@PathVariable Long id){
        log.info("Запрос отмены заказа: id={}", id);
        boolean confirmed = service.cancel(id);

        if(!confirmed) {
            log.warn("Заказ не отменён: id={}", id);
            return ResponseEntity.noContent().build();
        }

        log.info("Заказ отменён: id={}", id);
        return ResponseEntity.ok().body(true);
    }
}
