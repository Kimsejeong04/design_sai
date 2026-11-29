package com.example.Loginpj.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.Loginpj.model.Education;

@Mapper
public interface EducationMapper {

	void insertEducation(Education education);
	List<Education> findEducationsByUsername(String username);
	void deleteEducation(@Param("educationId") int educationId, @Param("username") String username);
}
