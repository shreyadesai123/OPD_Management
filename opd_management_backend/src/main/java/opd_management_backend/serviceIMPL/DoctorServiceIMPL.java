package opd_management_backend.serviceIMPL;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import opd_management_backend.entities.Doctor;
import opd_management_backend.repositories.DoctorRepo;
import opd_management_backend.services.DoctorService;

@Service
public class DoctorServiceIMPL implements DoctorService{
	@Autowired
	private DoctorRepo repository;

	@Override
	public Doctor save(Doctor doctor) {
		// TODO Auto-generated method stub
		return repository.save(doctor);
	}

	@Override
	public List<Doctor> getAll() {
		// TODO Auto-generated method stub
		return repository.findAll();
	}

	@Override
	public Doctor getById(int id) {
		// TODO Auto-generated method stub
		return repository.findById(id).orElse(null);
	}

	@Override
	public void delete(int id) {
		// TODO Auto-generated method stub
		repository.deleteById(id);
	}
	
	
}
