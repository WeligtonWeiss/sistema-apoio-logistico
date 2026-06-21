package br.com.apoio_logistico.service;

import br.com.apoio_logistico.dto.SeatResponse;
import br.com.apoio_logistico.entity.CheckIn;
import br.com.apoio_logistico.repository.CheckInRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SeatService {

    @Autowired
    private CheckInRepository checkInRepository;

    public List<SeatResponse> getSeatsByFlight(Long flightId, Long checkInId) {

        CheckIn currentCheckIn = checkInRepository.findById(checkInId)
                .orElseThrow();

        List<String> occupiedSeats = checkInRepository.findOccupiedSeatsByFlight(flightId);

        List<SeatResponse> response = new ArrayList<>();

        String[] cols = {"A", "B", "C", "D", "E", "F"};

        for (int row = 1; row <= 10; row++) {
            for (String col : cols) {
                String code = row + col;

                boolean selectedByCurrentCheckin = code.equals(currentCheckIn.getSeatCode());
                boolean occupied = occupiedSeats.contains(code) && !selectedByCurrentCheckin;

                response.add(
                    new SeatResponse(
                            code,
                            occupied
                    )
                );
            }
        }

        return response;
    }
}
