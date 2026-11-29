package com.example.Loginpj.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Loginpj.model.Education;
import com.example.Loginpj.service.EducationService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/educations")
public class EducationController {

	@Autowired
	private EducationService educationService;
	
	@PostMapping
	public ResponseEntity<?> addEducation(
			@RequestBody Education education, HttpSession session){
		
	String username = (String)session.getAttribute("username");
	
	if(username == null) {
		return ResponseEntity.status(401).body("로그인이 필요합니다.");
	}
	
	education.setUsername(username);
	educationService.insertEducation(education);
	
	return ResponseEntity.ok("학력 등록이 완료되었습니다.");
	}
	
	@GetMapping
	public ResponseEntity<?> getEducations(HttpSession session){
		String username = (String) session.getAttribute("username");
		
		if(username == null) {
			return ResponseEntity.status(401).body("로그인이 필요합니다.");
		}
		
		List<Education> educations = educationService.findEducationsByUsername(username);
		
		return ResponseEntity.ok(educations);
	}
	
	@DeleteMapping("/{educationId}")
	public ResponseEntity<?> deleteEducation(@PathVariable int educationId, HttpSession session){
		String username = (String) session.getAttribute("username");
		
		if(username == null) {
			return ResponseEntity.status(401).body("로그인이 필요합니다.");
		}
		
		educationService.deleteEducation(educationId, username);
		
		return ResponseEntity.ok("학력 삭제가 완료되었습니다.");
	}		
}
