package com.ecommerce.service;

import com.ecommerce.entity.Product;
import com.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final ProductRepository productRepository;

    // A mock AI recommendation algorithm (Collaborative Filtering mock)
    public List<Product> getRecommendationsForUser(Long userId) {
        // In a real scenario, this would query an ML microservice or use Redis/Elasticsearch.
        // For now, return top viewed/trending products as recommendations.
        List<Product> allProducts = productRepository.findAll();
        
        // Mock logic: return up to 4 products randomly or by "trending"
        return allProducts.stream()
                .limit(4)
                .collect(Collectors.toList());
    }

    public List<Product> getSimilarProducts(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        // Find products in the same category
        return productRepository.findByCategoryId(product.getCategory().getId())
                .stream()
                .filter(p -> !p.getId().equals(productId))
                .limit(4)
                .collect(Collectors.toList());
    }
}
