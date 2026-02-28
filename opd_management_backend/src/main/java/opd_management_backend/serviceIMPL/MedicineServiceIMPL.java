package opd_management_backend.serviceIMPL;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import opd_management_backend.entities.Medicine;
import opd_management_backend.repositories.MedicineRepo;
import opd_management_backend.services.MedicineService;

@Service
public class MedicineServiceIMPL implements MedicineService {
	
	@Autowired
	private MedicineRepo repository;

	@Override
	public Medicine save(Medicine medicine) {
		return repository.save(medicine);
	}

	@Override
	public List<Medicine> getAll() {
		return repository.findAll();
	}

	@Override
	public Medicine getById(int id) {
		return repository.findById(id).orElse(null);
	}

	@Override
	public void delete(int id) {
		repository.deleteById(id);
	}

}
