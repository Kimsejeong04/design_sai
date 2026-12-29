package com.example.Loginpj.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Loginpj.mapper.CertificationMapper;
import com.example.Loginpj.model.Certification;

@Service
public class CertificationService {
	@Autowired
    private CertificationMapper certificationMapper;

    // 자격증 등록
    public void insertCertification(Certification certification) {
        certificationMapper.insertCertification(certification);
    }

    // 사용자별 자격증 조회
    public List<Certification> findCertificationsByUsername(String username) {
        return certificationMapper.findCertificationsByUsername(username);
    }
    
    // 자격증 삭제
    public void deleteCertification(int certificationId, String username) {
        certificationMapper.deleteCertification(certificationId, username);
    }
}
