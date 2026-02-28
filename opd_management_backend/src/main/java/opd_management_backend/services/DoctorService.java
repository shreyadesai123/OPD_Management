package opd_management_backend.services;

import java.util.List;

import opd_management_backend.entities.Doctor;

public interface DoctorService {
	Doctor save(Doctor doctor);
	List<Doctor> getAll();
	Doctor getById(int id);
	void delete(int id);
}
