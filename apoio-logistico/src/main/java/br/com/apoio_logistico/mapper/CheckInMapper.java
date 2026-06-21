package br.com.apoio_logistico.mapper;

import br.com.apoio_logistico.dto.CheckInResponse;
import br.com.apoio_logistico.entity.CheckIn;
import org.springframework.stereotype.Component;

@Component
public class CheckInMapper {

    public CheckInResponse toResponse(CheckIn entity) {

        return new CheckInResponse(
                entity.getId(),
                entity.getTicket().getFlight().getId(),
                entity.getTicket().getPassengerName(),
                entity.getTicket().getFlight().getCode(),
                entity.getSeatCode(),

                entity.getMeal() != null
                        ? entity.getMeal().getName()
                        : null,

                entity.getNotes(),
                entity.isConfirmed()
        );
    }
}
