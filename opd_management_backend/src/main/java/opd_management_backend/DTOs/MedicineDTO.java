package opd_management_backend.DTOs;

import lombok.Data;
import opd_management_backend.entities.Doctor;

@Data
public class MedicineDTO {
	private int doctor_id;
	private String type;
}
