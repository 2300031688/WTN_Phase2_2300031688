package com.vehicle.config;

import com.vehicle.vehicle.Vehicle;
import com.vehicle.vehicle.VehicleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedVehicles(VehicleRepository repo) {
        return args -> {
            if (repo.count() > 0) return; // already seeded

            Vehicle[] cars = new Vehicle[] {
                car("Maruti", "Swift Desire", "MH12SD1234", "CAR", 1800,
                    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=700"),
                car("Mahindra", "Xylo", "MH14XY5678", "SUV", 2800,
                    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=700"),
                car("Maruti", "Ciaz", "MH12CZ9012", "CAR", 2200,
                    "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=700"),
                car("Toyota", "Innova Crysta", "MH09IC3456", "SUV", 3500,
                    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700"),
                car("Hyundai", "Creta", "MH02CR7890", "SUV", 2600,
                    "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=700"),
                car("Tata", "Nexon", "MH04NX2468", "SUV", 2100,
                    "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=700"),
                car("Mahindra", "Thar", "MH12TH1357", "SUV", 3200,
                    "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=700"),
                car("Toyota", "Camry", "MH01CM8642", "CAR", 4800,
                    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700"),
                car("Tesla", "Model 3", "MH01TS9999", "CAR", 5500,
                    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=700"),
                car("Royal Enfield", "Classic 350", "MH12RE3333", "BIKE", 800,
                    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700")
            };

            for (Vehicle v : cars) repo.save(v);
            System.out.println("✅ Seeded " + cars.length + " vehicles into H2 database.");
        };
    }

    private Vehicle car(String brand, String model, String num, String type,
                        int price, String img) {
        Vehicle v = new Vehicle();
        v.setBrand(brand);
        v.setModel(model);
        v.setVehicleNumber(num);
        v.setType(type);
        v.setPricePerDay(BigDecimal.valueOf(price));
        v.setAvailable(true);
        v.setImageUrl(img);
        return v;
    }
}
