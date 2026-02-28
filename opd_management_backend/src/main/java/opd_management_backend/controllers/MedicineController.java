package opd_management_backend.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import opd_management_backend.DTOs.MedicineDTO;
import opd_management_backend.entities.Doctor;
import opd_management_backend.entities.Medicine;
import opd_management_backend.services.DoctorService;
import opd_management_backend.services.MedicineService;

@RestController
@CrossOrigin
@RequestMapping("/medicine")
public class MedicineController {
	
	@Autowired
	private MedicineService service;
	
	private DoctorService doctorService;
	
//	method to save medicine
	@PostMapping("/save")
	public ResponseEntity<Medicine> saveMedicine(@RequestBody MedicineDTO dto)
	{
		Medicine medicine = new Medicine();
		Doctor doctor = doctorService.getById(dto.getDoctor_id());
		medicine.setDoctor_id(doctor);
		medicine.setType(dto.getType());
		
		Medicine savedMedicine = service.save(medicine);
		
		return new ResponseEntity<Medicine>(savedMedicine, HttpStatus.OK);
	}
	
//	method to get medicines list
	@GetMapping("/list")
	public ResponseEntity<List<Medicine>> getAllMedicines()
	{
		List<Medicine> medicines = service.getAll();
		if(medicines == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		return new ResponseEntity<List<Medicine>>(medicines, HttpStatus.OK);
	}
	
//	method to get medicine by id
	@GetMapping("/{id}")
	public ResponseEntity<Medicine> getMedicineById(@RequestParam("id") int id)
	{
		Medicine medicine = service.getById(id);
		if(medicine == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		return new ResponseEntity<Medicine>(medicine, HttpStatus.OK);
	}
	
//	method to delete medicine
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> deleteMedicine(@RequestParam("id") int id)
	{
		Medicine medicine = service.getById(id);
		if(medicine == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		service.delete(id);
		
		return new ResponseEntity<Void>(HttpStatus.OK);
	}
	
}
