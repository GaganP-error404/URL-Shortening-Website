package com.portfolio.urlshortener.service;

import com.portfolio.urlshortener.dto.CreateUrlRequest;
import com.portfolio.urlshortener.dto.UrlResponse;
import com.portfolio.urlshortener.entity.UrlMapping;
import com.portfolio.urlshortener.entity.User;
import com.portfolio.urlshortener.exception.BadRequestException;
import com.portfolio.urlshortener.exception.ExpiredUrlException;
import com.portfolio.urlshortener.exception.ResourceNotFoundException;
import com.portfolio.urlshortener.repository.UrlMappingRepository;
import com.portfolio.urlshortener.repository.UserRepository;
import com.portfolio.urlshortener.security.UserPrincipal;
import java.net.URI;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UrlService {
    private final UrlMappingRepository urlRepository;
    private final UserRepository userRepository;

    @Value("${app.short-url-base}")
    private String shortUrlBase;

    public UrlService(UrlMappingRepository urlRepository, UserRepository userRepository) {
        this.urlRepository = urlRepository;
        this.userRepository = userRepository;
    }

    public UrlResponse create(CreateUrlRequest request, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));

        String shortCode = resolveShortCode(request.getCustomAlias());
        LocalDateTime expiresAt = parseExpiry(request.getExpiresAt());

        UrlMapping mapping = new UrlMapping();
        mapping.setOriginalUrl(normalizeUrl(request.getOriginalUrl()));
        mapping.setShortCode(shortCode);
        mapping.setExpiresAt(expiresAt);
        mapping.setUser(user);

        return toResponse(urlRepository.save(mapping));
    }

    public List<UrlResponse> listForUser(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
        return urlRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(this::toResponse)
                .toList();
    }

    public void delete(Long id, UserPrincipal principal) {
        UrlMapping mapping = urlRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("URL was not found"));
        if (!mapping.getUser().getId().equals(principal.getId())) {
            throw new ResourceNotFoundException("URL was not found");
        }
        urlRepository.delete(mapping);
    }

    @Transactional
    public String resolveRedirectUrl(String shortCode) {
        UrlMapping mapping = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new ResourceNotFoundException("Short URL was not found"));
        if (mapping.isExpired()) {
            throw new ExpiredUrlException("Short URL has expired");
        }
        mapping.setClickCount(mapping.getClickCount() + 1);
        return mapping.getOriginalUrl();
    }

    private String resolveShortCode(String customAlias) {
        if (customAlias != null && !customAlias.isBlank()) {
            String alias = customAlias.trim();
            if (urlRepository.existsByShortCode(alias)) {
                throw new BadRequestException("Custom alias is already in use");
            }
            return alias;
        }

        String generated;
        do {
            generated = UUID.randomUUID().toString().replace("-", "").substring(0, 8);
        } while (urlRepository.existsByShortCode(generated));
        return generated;
    }

    private LocalDateTime parseExpiry(String expiresAt) {
        if (expiresAt == null || expiresAt.isBlank()) {
            return null;
        }
        try {
            LocalDateTime parsed = LocalDateTime.parse(expiresAt);
            if (parsed.isBefore(LocalDateTime.now())) {
                throw new BadRequestException("Expiry date must be in the future");
            }
            return parsed;
        } catch (DateTimeParseException ex) {
            throw new BadRequestException("Expiry date must use ISO format, for example 2026-12-31T23:59:00");
        }
    }

    private String normalizeUrl(String url) {
        try {
            URI uri = URI.create(url.trim());
            if (uri.getScheme() == null || uri.getHost() == null) {
                throw new BadRequestException("Original URL must include http:// or https://");
            }
            return uri.toString();
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Original URL is invalid");
        }
    }

    private UrlResponse toResponse(UrlMapping mapping) {
        String base = shortUrlBase.endsWith("/") ? shortUrlBase.substring(0, shortUrlBase.length() - 1) : shortUrlBase;
        return new UrlResponse(
                mapping.getId(),
                mapping.getOriginalUrl(),
                mapping.getShortCode(),
                base + "/" + mapping.getShortCode(),
                mapping.getClickCount(),
                mapping.getCreatedAt(),
                mapping.getExpiresAt(),
                mapping.isExpired()
        );
    }
}
