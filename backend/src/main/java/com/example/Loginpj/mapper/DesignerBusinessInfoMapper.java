package com.example.Loginpj.mapper;

import com.example.Loginpj.model.DesignerBusinessInfo;

public interface DesignerBusinessInfoMapper {
	DesignerBusinessInfo findByUsername(String username);
	
	void insertBusinessInfo(DesignerBusinessInfo info);
	void updateBusinessInfo(DesignerBusinessInfo info);
}
