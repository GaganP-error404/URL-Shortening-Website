package com.portfolio.urlshortener.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.hibernate.validator.constraints.URL;

public class CreateUrlRequest {
    @NotBlank(message = "Original URL is required")
    @URL(message = "Original URL must be a valid URL")
    private String originalUrl;

    @Size(min = 3, max = 30, message = "Custom alias must be between 3 and 30 characters")
    @Pattern(regexp = "^[A-Za-z0-9_-]*$", message = "Custom alias can contain letters, numbers, underscores, and hyphens only")
    private String customAlias;

    private String expiresAt;

    public String getOriginalUrl() {
        return originalUrl;
    }

    public void setOriginalUrl(String originalUrl) {
        this.originalUrl = originalUrl;
    }

    public String getCustomAlias() {
        return customAlias;
    }

    public void setCustomAlias(String customAlias) {
        this.customAlias = customAlias;
    }

    public String getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(String expiresAt) {
        this.expiresAt = expiresAt;
    }
}
