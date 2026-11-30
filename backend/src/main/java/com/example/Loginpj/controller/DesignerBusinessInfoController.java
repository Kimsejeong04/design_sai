
package com.example.Loginpj.controller;

import com.example.Loginpj.model.DesignerBusinessInfo;
import com.example.Loginpj.service.DesignerBusinessInfoService;

import jakarta.servlet.http.HttpSession;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/designer-business-info")
public class DesignerBusinessInfoController {

    @Autowired
    private DesignerBusinessInfoService designerBusinessInfoService;

    // 정보 조회
    @GetMapping
    public ResponseEntity<?> getBusinessInfo(HttpSession session) {

        String username = (String) session.getAttribute("username");

        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "로그인이 필요합니다."));
        }

        DesignerBusinessInfo info =
                designerBusinessInfoService.getBusinessInfo(username);

        if (info == null) {
            return ResponseEntity.ok(new HashMap<>());
        }

        return ResponseEntity.ok(info);
    }

    // 등록
    @PostMapping
    public ResponseEntity<?> createBusinessInfo(
            @RequestBody DesignerBusinessInfo info,
            HttpSession session) {

        String username = (String) session.getAttribute("username");

        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "로그인이 필요합니다."));
        }

        info.setUsername(username);

        if (designerBusinessInfoService.getBusinessInfo(username) != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "이미 등록된 정보입니다."));
        }

        designerBusinessInfoService.createBusinessInfo(info);

        return ResponseEntity.ok(
                Map.of("message", "정보가 등록되었습니다.")
        );
    }

    // 정보 수정
    @PutMapping
    public ResponseEntity<?> updateBusinessInfo(
            @RequestBody DesignerBusinessInfo info,
            HttpSession session) {

        String username = (String) session.getAttribute("username");

        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "로그인이 필요합니다."));
        }

        if (designerBusinessInfoService.getBusinessInfo(username) == null) {
            return ResponseEntity.notFound().build();
        }

        info.setUsername(username);

        designerBusinessInfoService.updateBusinessInfo(info);

        return ResponseEntity.ok(
                Map.of("message", "정보가 수정되었습니다.")
        );
    }
}
