package opd_management_backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import opd_management_backend.entities.Medicine;

@Repository
public interface MedicineRepo extends JpaRepository<Medicine, Integer> {
	
}
