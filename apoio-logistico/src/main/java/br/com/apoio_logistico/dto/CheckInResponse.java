package br.com.apoio_logistico.dto;

public record CheckInResponse(
        Long id,
        Long flightId,
        String passengerName,
        String flightCode,
        String seatCode,
        String meal,
        String notes,
        boolean confirmed
) {}
