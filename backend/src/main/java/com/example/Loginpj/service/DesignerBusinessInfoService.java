package com.example.Loginpj.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Loginpj.mapper.DesignerBusinessInfoMapper;
import com.example.Loginpj.model.DesignerBusinessInfo;

@Service
public class DesignerBusinessInfoService {
	
	@Autowired
	private DesignerBusinessInfoMapper designerBusinessInfoMapper;
	
	public DesignerBusinessInfo getBusinessInfo(String username) {
		return designerBusinessInfoMapper.findByUsername(username);
	}
	
	public void createBusinessInfo(DesignerBusinessInfo info) {
		designerBusinessInfoMapper.insertBusinessInfo(info);
	}
	
	public void updateBusinessInfo(DesignerBusinessInfo info) {
		designerBusinessInfoMapper.updateBusinessInfo(info);
	}
}
