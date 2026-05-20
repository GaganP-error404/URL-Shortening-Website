package com.portfolio.urlshortener.repository;

import com.portfolio.urlshortener.entity.UrlMapping;
import com.portfolio.urlshortener.entity.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UrlMappingRepository extends JpaRepository<UrlMapping, Long> {
    Optional<UrlMapping> findByShortCode(String shortCode);

    boolean existsByShortCode(String shortCode);

    List<UrlMapping> findByUserOrderByCreatedAtDesc(User user);
}
