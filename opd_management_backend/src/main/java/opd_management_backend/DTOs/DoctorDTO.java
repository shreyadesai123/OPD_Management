package opd_management_backend.DTOs;

import java.time.LocalDateTime;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class DoctorDTO {
	@NotBlank(message = "Name is required")
 	@Size(min = 3, max = 50, message = "Name must be between 3 and 50 characters")
	private String name;
	
	@NotBlank(message = "Email is required")
	@Email(message = "Invalid Email")
	private String email;
	
	@NotBlank(message = "Age is required")
	private int age;
	
	@NotBlank(message = "Password is required")
	private String password;
	
	@NotBlank(message = "Specialization is required")
	private String specialization;
	
	@NotBlank(message = "Qualification is required")
	private String qualification;
	
	@NotBlank(message = "Clinic Name is required")
	private String clinic_name;
	
	@NotBlank(message = "Address is required")
	private String address;
	
	@NotNull(message = "Mobile no is required")
	private String mobileno;
//	private String gender;
	private String status;
	private LocalDateTime created_at;
	private LocalDateTime updated_at;
}
