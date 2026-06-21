package br.com.apoio_logistico.dto;

public record SeatResponse(
        String code,
        boolean occupied
) {}