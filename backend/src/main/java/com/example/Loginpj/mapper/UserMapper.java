package com.example.Loginpj.mapper;

import com.example.Loginpj.model.User;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface UserMapper {
    User findByUsername(String username);
    void insertUser(User user);
	User findByTel(String tel);
	//Object findByUsername(String username);
    
	void updateDesignerProfile(User user);
	void updatePersonalInfo(User user);
	void updateProfileImage(
	    @Param("username") String username,
	    @Param("profileImageUrl") String profileImageUrl
	);
	
	List<String> findSpecialtiesByUsername(String username);

	void deleteSpecialtiesByUsername(String username);
	void insertSpecialty(
	    @Param("username") String username,
	    @Param("specialty") String specialty
	);
	
	void updatePassword(
		@Param("username") String username,
		@Param("password") String password
	);

	User findByTelExceptUsername(
	    @Param("tel") String tel,
	    @Param("username") String username
	);
};
