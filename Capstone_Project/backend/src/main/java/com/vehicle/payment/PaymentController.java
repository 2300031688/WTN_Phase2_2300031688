package com.vehicle.payment;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService service;
    public PaymentController(PaymentService service) { this.service = service; }
    @PostMapping public Payment pay(@RequestBody Payment p) { return service.pay(p); }
}
