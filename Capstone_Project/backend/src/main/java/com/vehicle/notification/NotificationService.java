package com.vehicle.notification;
import com.vehicle.booking.Booking;
import com.vehicle.payment.Payment;
import org.slf4j.*;
import org.springframework.stereotype.Service;
@Service
public class NotificationService {
    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    public void sendBookingConfirmation(Booking b) {
        log.info("[NOTIFICATION] Booking {} confirmed. Total: {}", b.getId(), b.getTotalAmount());
    }
    public void sendPaymentSuccess(Payment p) {
        log.info("[NOTIFICATION] Payment {} success. Ref: {}", p.getId(), p.getTransactionRef());
    }
}
