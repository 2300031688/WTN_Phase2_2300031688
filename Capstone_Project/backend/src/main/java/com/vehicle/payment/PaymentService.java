package com.vehicle.payment;
import com.vehicle.booking.*;
import com.vehicle.notification.NotificationService;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.UUID;
@Service
public class PaymentService {
    private final PaymentRepository repo;
    private final BookingRepository bookingRepo;
    private final NotificationService notification;
    public PaymentService(PaymentRepository repo, BookingRepository bookingRepo, NotificationService notification) {
        this.repo = repo; this.bookingRepo = bookingRepo; this.notification = notification;
    }
    public Payment pay(Payment p) {
        Booking b = bookingRepo.findById(p.getBookingId()).orElseThrow(() -> new RuntimeException("Booking not found"));
        p.setAmount(b.getTotalAmount());
        p.setStatus("SUCCESS");
        p.setTransactionRef("TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        p.setPaidAt(LocalDateTime.now());
        Payment saved = repo.save(p);
        b.setStatus("PAID");
        bookingRepo.save(b);
        notification.sendPaymentSuccess(saved);
        return saved;
    }
}
