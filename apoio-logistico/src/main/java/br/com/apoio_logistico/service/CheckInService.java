package br.com.apoio_logistico.service;

import br.com.apoio_logistico.entity.CheckIn;
import br.com.apoio_logistico.entity.MealOption;
import br.com.apoio_logistico.entity.Ticket;
import br.com.apoio_logistico.repository.CheckInRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class CheckInService {

    @Autowired
    private TicketService ticketService;

    @Autowired
    private MealService mealService;

    @Autowired
    private CheckInRepository checkInRepository;

    public CheckIn startCheckIn(String locator) {

        Ticket ticket = ticketService.getByLocator(locator);

        Optional<CheckIn> existing = checkInRepository.findByTicketId(ticket.getId());

        if (existing.isPresent()) {
            return existing.get();
        }

        CheckIn checkIn = new CheckIn();
        checkIn.setTicket(ticket);

        return checkInRepository.save(checkIn);
    }


    public CheckIn selectSeat(Long checkInId, String seatCode) {
        CheckIn checkIn = getCheckIn(checkInId);
        validateEditable(checkIn);

        List<String> occupiedSeats = checkInRepository.
                findOccupiedSeatsByFlight(checkIn.getTicket().getFlight().getId());

        boolean occupied = occupiedSeats.contains(seatCode) &&
                (checkIn.getSeatCode() == null || !checkIn.getSeatCode().equals(seatCode));

        if (occupied) {
            throw new RuntimeException("Assento ocupado");
        }

        checkIn.setSeatCode(seatCode);

        checkInRepository.save(checkIn);

        return checkIn;
    }


    public CheckIn selectMeal(Long checkInId, Long mealId, String notes) {

        CheckIn checkIn = getCheckIn(checkInId);

        validateEditable(checkIn);

        MealOption meal = mealService.getById(mealId);

        checkIn.setMeal(meal);
        checkIn.setNotes(notes);

        return checkIn;
    }

    public CheckIn confirm(Long checkInId) {

        CheckIn checkIn = getCheckIn(checkInId);

        validateEditable(checkIn);

        checkIn.setConfirmed(true);

        return checkIn;
    }

    private CheckIn getCheckIn(Long id) {
        return checkInRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Check-in não encontrado"));
    }

    public CheckIn getById(Long id) {

        return checkInRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Check-in não encontrado"));
    }

    private void validateEditable(CheckIn checkIn) {
        if (checkIn.isConfirmed()) {
            throw new RuntimeException("Check-in já confirmado");
        }
    }
}