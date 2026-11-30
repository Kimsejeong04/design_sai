package com.example.Loginpj.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Loginpj.mapper.EducationMapper;
import com.example.Loginpj.model.Education;

@Service
public class EducationService {
	@Autowired
	private EducationMapper educationMapper;
	
	public void insertEducation(Education education) {
		educationMapper.insertEducation(education);
	}
	
	public List<Education> findEducationsByUsername(String username){
		return educationMapper.findEducationsByUsername(username);
	}
	
	public void deleteEducation(int educationId, String username) {
		educationMapper.deleteEducation(educationId, username);
	}
}
