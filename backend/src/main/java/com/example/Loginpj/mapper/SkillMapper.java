package com.example.Loginpj.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.Loginpj.model.Skill;

@Mapper
public interface SkillMapper {
	void insertSkill(Skill skill);
	
	List<Skill> findSkillsByUsername(String username);
	
	void deleteSkillsByUsername(String username);
}
