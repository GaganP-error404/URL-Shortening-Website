package com.portfolio.urlshortener.controller;

import com.portfolio.urlshortener.dto.CreateUrlRequest;
import com.portfolio.urlshortener.dto.UrlResponse;
import com.portfolio.urlshortener.security.UserPrincipal;
import com.portfolio.urlshortener.service.UrlService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/urls")
public class UrlController {
    private final UrlService urlService;

    public UrlController(UrlService urlService) {
        this.urlService = urlService;
    }

    @PostMapping
    public ResponseEntity<UrlResponse> create(@Valid @RequestBody CreateUrlRequest request,
                                              @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.status(HttpStatus.CREATED).body(urlService.create(request, principal));
    }

    @GetMapping
    public ResponseEntity<List<UrlResponse>> list(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(urlService.listForUser(principal));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @AuthenticationPrincipal UserPrincipal principal) {
        urlService.delete(id, principal);
        return ResponseEntity.noContent().build();
    }
}
