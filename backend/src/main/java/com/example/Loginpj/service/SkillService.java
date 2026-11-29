
package com.example.Loginpj.service;

import com.example.Loginpj.mapper.SkillMapper;
import com.example.Loginpj.model.Skill;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SkillService {

    @Autowired
    private SkillMapper skillMapper;

    public void insertSkill(Skill skill) {
        skillMapper.insertSkill(skill);
    }

    public List<Skill> findSkillsByUsername(String username) {
        return skillMapper.findSkillsByUsername(username);
    }

    @Transactional
    public void updateSkills(String username, List<String> skillNames) {

        skillMapper.deleteSkillsByUsername(username);

        for (String skillName : skillNames) {
            Skill skill = new Skill();
            skill.setUsername(username);
            skill.setSkillName(skillName);

            skillMapper.insertSkill(skill);
        }
    }
}
