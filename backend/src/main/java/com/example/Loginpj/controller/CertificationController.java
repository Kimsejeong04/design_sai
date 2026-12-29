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

import com.example.Loginpj.model.Certification;
import com.example.Loginpj.service.CertificationService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/certifications")
public class CertificationController {
	@Autowired
    private CertificationService certificationService;

    // 자격증 등록
    @PostMapping
    public ResponseEntity<?> addCertification(
            @RequestBody Certification certification,
            HttpSession session) {

        String username = (String) session.getAttribute("username");

        // 로그인 여부 확인
        if (username == null) {
            return ResponseEntity.status(401).body("로그인이 필요합니다.");
        }

        // 세션의 username을 사용
        certification.setUsername(username);

        certificationService.insertCertification(certification);

        return ResponseEntity.ok("자격증 등록이 완료되었습니다.");
    }

    // 자격증 삭제
    @DeleteMapping("/{certificationId}")
    public ResponseEntity<?> deleteCertification(
            @PathVariable int certificationId,
            HttpSession session) {

        String username = (String) session.getAttribute("username");

        // 로그인 여부 확인
        if (username == null) {
            return ResponseEntity.status(401).body("로그인이 필요합니다.");
        }

        certificationService.deleteCertification(certificationId, username);

        return ResponseEntity.ok("자격증 삭제가 완료되었습니다.");
    }
    
    // 로그인한 사용자의 자격증 조회
    @GetMapping
    public ResponseEntity<?> getCertifications(HttpSession session) {

        String username = (String) session.getAttribute("username");

        // 로그인 여부 확인
        if (username == null) {
            return ResponseEntity.status(401).body("로그인이 필요합니다.");
        }

        List<Certification> certifications =
                certificationService.findCertificationsByUsername(username);

        return ResponseEntity.ok(certifications);
    }
}
