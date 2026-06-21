package br.com.apoio_logistico.dto;

import jakarta.validation.constraints.NotBlank;

public record StartCheckInRequest(
        @NotBlank String locator
) {}