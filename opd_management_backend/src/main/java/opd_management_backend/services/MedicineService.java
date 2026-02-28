package opd_management_backend.services;

import java.util.List;

import opd_management_backend.entities.Medicine;

public interface MedicineService {
	Medicine save(Medicine medicine);
	List<Medicine> getAll();
	Medicine getById(int id);
	void delete(int id);
}
