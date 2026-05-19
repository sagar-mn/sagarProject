package com.ecommerce.config;

import com.ecommerce.entity.Category;
import com.ecommerce.entity.Product;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            System.out.println("Seeding Sagar Mart Database...");

            Category electronics = Category.builder().name("Electronics").description("Tech gadgets").build();
            Category audio = Category.builder().name("Audio").description("Headphones and speakers").build();
            Category accessories = Category.builder().name("Accessories").description("Tech accessories").build();

            categoryRepository.saveAll(List.of(electronics, audio, accessories));

            Product laptop = Product.builder()
                    .name("SagarBook Pro 16\"")
                    .description("The most powerful laptop for alphas. M-Class processing speed, 32GB RAM, 1TB SSD.")
                    .price(new BigDecimal("2499.99"))
                    .stockQuantity(50)
                    .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000")
                    .category(electronics)
                    .build();

            Product headphones = Product.builder()
                    .name("Alpha Wireless Headphones")
                    .description("Industry leading noise cancellation for laser focus.")
                    .price(new BigDecimal("349.99"))
                    .stockQuantity(120)
                    .imageUrl("https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000")
                    .category(audio)
                    .build();
            
            Product keyboard = Product.builder()
                    .name("Lunar Mechanical Keyboard")
                    .description("Tactile feedback with customizable RGB lighting.")
                    .price(new BigDecimal("149.99"))
                    .stockQuantity(200)
                    .imageUrl("https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000")
                    .category(accessories)
                    .build();

            Product monitor = Product.builder()
                    .name("SagarSight 4K Monitor")
                    .description("32 inch Ultra HD display with 144Hz refresh rate.")
                    .price(new BigDecimal("699.99"))
                    .stockQuantity(40)
                    .imageUrl("https://images.unsplash.com/photo-1527443224154-c4a3942d4aff?auto=format&fit=crop&q=80&w=1000")
                    .category(electronics)
                    .build();

            productRepository.saveAll(List.of(laptop, headphones, keyboard, monitor));
            System.out.println("Seeding complete!");
        }
    }
}
