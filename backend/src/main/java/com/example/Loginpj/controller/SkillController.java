
package com.example.Loginpj.controller;

import com.example.Loginpj.model.Skill;
import com.example.Loginpj.service.SkillService;

import java.util.List;

import jakarta.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/skills")
public class SkillController {

    @Autowired
    private SkillService skillService;

    // 기술 등록
    @PostMapping
    public ResponseEntity<?> addSkill(
            @RequestBody Skill skill,
            HttpSession session) {

        String username = (String) session.getAttribute("username");

        if (username == null) {
            return ResponseEntity.status(401).body("로그인이 필요합니다.");
        }

        skill.setUsername(username);

        skillService.insertSkill(skill);

        return ResponseEntity.ok("기술 등록이 완료되었습니다.");
    }

    // 기술 조회
    @GetMapping
    public ResponseEntity<?> getSkills(HttpSession session) {

        String username = (String) session.getAttribute("username");

        if (username == null) {
            return ResponseEntity.status(401).body("로그인이 필요합니다.");
        }

        List<Skill> skills =
                skillService.findSkillsByUsername(username);

        return ResponseEntity.ok(skills);
    }
    
    
    @PutMapping
    public ResponseEntity<?> updateSkills(
    		@RequestBody List<String> skillNames,
    		HttpSession session) {
    	String username = (String) session.getAttribute("username");
    	
    	if(username == null) {
    		return ResponseEntity.status(401).body("로그인이 필요합니다.");
    	}
    	
    	skillService.updateSkills(username, skillNames);
  
    	return ResponseEntity.ok("보유기숧 수정이 완료되었습니다.");
    }
}
