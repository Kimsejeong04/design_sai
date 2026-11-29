package com.example.Loginpj.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.Loginpj.model.Certification;

@Mapper
public interface CertificationMapper {
	void insertCertification(Certification certification);
	
	List<Certification> findCertificationsByUsername(String usernmae);
}
