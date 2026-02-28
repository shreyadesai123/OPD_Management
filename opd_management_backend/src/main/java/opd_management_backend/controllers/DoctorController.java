package opd_management_backend.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import opd_management_backend.DTOs.DoctorDTO;
import opd_management_backend.entities.Doctor;
import opd_management_backend.services.DoctorService;

@RestController
@CrossOrigin
@RequestMapping("/doctor")
public class DoctorController {
	@Autowired
	private DoctorService service;
	
//	method to save doctor
	@PostMapping("/register")
	public ResponseEntity<Doctor> saveDoctor(@Valid @RequestBody DoctorDTO dto)
	{
		Doctor doctor = new Doctor();
		doctor.setName(dto.getName());
		doctor.setEmail(dto.getEmail());
		doctor.setAge(dto.getAge());
		doctor.setPassword(dto.getPassword());
		doctor.setSpecialization(dto.getSpecialization());
		doctor.setQualification(dto.getQualification());
		doctor.setClinic_name(dto.getClinic_name());
		doctor.setAddress(dto.getAddress());
		doctor.setMobileno(dto.getMobileno());
//		doctor.setGender(dto.getGender());
		doctor.setStatus(dto.getStatus());
		doctor.setCreated_at(dto.getCreated_at());
		
		Doctor savedDoctor = service.save(doctor);
		
		return new ResponseEntity<Doctor>(savedDoctor, HttpStatus.OK);
		
	}
	
//	method to get all doctors list
	@GetMapping("/list")
	public ResponseEntity<List<Doctor>> getAllDoctors()
	{
		List<Doctor> doctors = service.getAll();
		if(doctors == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		return new ResponseEntity<List<Doctor>>(doctors, HttpStatus.OK);
	}
	
// method to get doctor by id
	@GetMapping("/{id}")
	public ResponseEntity<Doctor> getDoctorById(@RequestParam("id") int id)
	{
		Doctor doctor = service.getById(id);
		if(doctor == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		return new ResponseEntity<Doctor>(doctor, HttpStatus.OK);
	}
	
//	method to delete doctor
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> deleteDoctorById(@RequestParam("id") int id)
	{
		Doctor doctor = service.getById(id);
		if(doctor == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		service.delete(id);
		return new ResponseEntity<>(HttpStatus.OK);
	}
	
//	method to update doctor 
	@PutMapping("/update/{id}")
	public ResponseEntity<Doctor> getDoctorById(@RequestParam("id") int id, @Valid @RequestBody DoctorDTO dto)
	{
		Doctor doctor = service.getById(id);
		if(doctor == null)
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		doctor.setName(dto.getName());
		doctor.setEmail(dto.getEmail());
		doctor.setAge(dto.getAge());
		doctor.setPassword(dto.getPassword());
		doctor.setSpecialization(dto.getSpecialization());
		doctor.setClinic_name(dto.getClinic_name());
		doctor.setAddress(dto.getAddress());
		doctor.setMobileno(dto.getMobileno());
//		doctor.setGender(dto.getGender());
		doctor.setStatus(dto.getStatus()); 
		doctor.setUpdated_at(dto.getUpdated_at());
		Doctor updatedDoctor = service.save(doctor);
		
		return new ResponseEntity<Doctor>(updatedDoctor, HttpStatus.OK);
	}
	
	

}
