package ru.medvedev.bookstore.services;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import ru.medvedev.bookstore.dtos.OrderDto;
import ru.medvedev.bookstore.entities.Book;
import ru.medvedev.bookstore.entities.Order;
import ru.medvedev.bookstore.entities.User;
import ru.medvedev.bookstore.mappers.OrderMapper;
import ru.medvedev.bookstore.repositories.BookRepository;
import ru.medvedev.bookstore.repositories.OrderRepository;
import ru.medvedev.bookstore.repositories.UserRepository;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
public class OrderService {
    @Autowired
    private OrderRepository repository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private BookRepository bookRepository;
    @Autowired
    private OrderMapper mapper;

    public boolean create(Order order) {
        log.info("Создание заказа: userId={}, bookId={}", order.getUserId(), order.getBookId());
        try {
            Optional<User> foundedUser = userRepository.findById(order.getUserId());

            if(foundedUser.isEmpty()) {
                log.warn("Заказ не создан, пользователь не найден: userId={}", order.getUserId());
                return false;
            }

            Optional<Book> foundedBook = bookRepository.findById(order.getBookId());

            if(foundedBook.isEmpty()) {
                log.warn("Заказ не создан, книга не найдена: bookId={}", order.getBookId());
                return false;
            }

            repository.save(order);
            log.info("Заказ сохранён: id={}, userId={}, bookId={}", order.getId(), order.getUserId(), order.getBookId());
        } catch (Exception e) {
            log.error("Не удалось создать заказ: userId={}, bookId={}", order.getUserId(), order.getBookId(), e);
            return false;
        }
        return true;
    }

    public Long getAllCount(){
        Long count = repository.count();
        log.info("Подсчёт заказов: {}", count);
        return count;
    }

    public List<OrderDto> getAll(){
        List<OrderDto> orders = repository.findAll().stream().map(order -> mapper.toDto(order)).toList();
        log.info("Все заказы загружены: {} шт.", orders.size());
        return orders;
    }

    public boolean confirm(Long id){
        log.info("Подтверждение заказа: id={}", id);
        try {
            Order order = repository.findById(id).get();
            order.setStatusId(2L);
            repository.save(order);
            log.info("Статус заказа изменён на «закрыт»: id={}", id);
        } catch (Exception e) {
            log.error("Не удалось подтвердить заказ: id={}", id, e);
            return false;
        }
        return true;
    }

    public boolean cancel(Long id) {
        log.info("Отмена заказа: id={}", id);
        try {
            Order order = repository.findById(id).get();
            order.setStatusId(3L);
            repository.save(order);
            log.info("Статус заказа изменён на «отклонён»: id={}", id);
        } catch (Exception e) {
            log.error("Не удалось отменить заказ: id={}", id, e);
            return false;
        }
        return true;
    }

    public List<OrderDto> getAllOrdersByUserId(Long id){
        log.info("Загрузка заказов пользователя: userId={}", id);
        List<Order> orders = repository.findAllByUserId(id);
        log.info("Заказы пользователя загружены: userId={}, {} шт.", id, orders.size());
        return orders.stream().map(order -> mapper.toDto(order)).toList();
    }

    public long countByOpenId(Long id) {
        long count = repository.countByStatusId(id);
        log.info("Подсчёт заказов по статусу «открыт»: statusId={}, count={}", id, count);
        return count;
    }

    public long countByCloseId(Long id) {
        long count = repository.countByStatusId(id);
        log.info("Подсчёт заказов по статусу «закрыт»: statusId={}, count={}", id, count);
        return count;
    }

    public long countByRefuseId(Long id) {
        long count = repository.countByStatusId(id);
        log.info("Подсчёт заказов по статусу «отклонён»: statusId={}, count={}", id, count);
        return count;
    }
}
