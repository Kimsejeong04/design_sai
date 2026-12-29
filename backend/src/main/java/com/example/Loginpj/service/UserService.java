package com.example.Loginpj.service;

import com.example.Loginpj.mapper.UserMapper;
import com.example.Loginpj.model.User;

import java.util.List;
import java.util.regex.Pattern;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    @Autowired
    private UserMapper userMapper;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
	public boolean isTelDuplicate(String tel) {
		return userMapper.findByTel(tel) != null;
	}
	
	// 개인정보 수정 시 전화번호 중복 검사
	public boolean isTelDuplicateExceptUsername(
	        String tel,
	        String username) {

	    return userMapper.findByTelExceptUsername(tel, username) != null;
	}
	
	public boolean isUsernameDuplicate(String username) {
		return userMapper.findByUsername(username) != null;
	}
	
	public boolean isValidPassword(String password) {
		if(password == null || password.trim().isEmpty()) {
			return false;
		}
		
		String regx = "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]{8,16}$";
		return Pattern.matches(regx, password);
	}
	
	public boolean isValidTel(String tel) {
	    if (tel == null || tel.trim().isEmpty()) {
	        return false;
	    }

	    String regex = "^010-\\d{4}-\\d{4}$";

	    return Pattern.matches(regex, tel);
	}
	
    public boolean createUser(User user) {
    	if (!isValidTel(user.getTel())) {
    	    return false;
    	}
    	
        try {
        	String encodedPassword = passwordEncoder.encode(user.getPassword());
        	
        	user.setPassword(encodedPassword);
        	
        	userMapper.insertUser(user);
        	return true;
        } catch(Exception e) {
        	e.printStackTrace();
        	return false;
        }
    }
    
    public User login(String username, String password) {
        User user = userMapper.findByUsername(username); // findById 사용

        if (user != null && passwordEncoder.matches(password, user.getPassword())) {
            return user; // 로그인 성공
        }
        return null; // 로그인 실패
    }
    
    public User getUserByUsername(String username) {
    	return userMapper.findByUsername(username);
    }
    
    public void updateDesignerProfile(User user) {
    	userMapper.updateDesignerProfile(user);
    }
	
    public void updatePersonalInfo(User user) {
    	userMapper.updatePersonalInfo(user);
    }
    
    // 비밀번호 변경
    public String changePassword(
            String username,
            String currentPassword,
            String newPassword) {

        User user = userMapper.findByUsername(username);

        if (user == null) {
            return "NOT_FOUND";
        }

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            return "WRONG_PASSWORD";
        }

        if (!isValidPassword(newPassword)) {
            return "INVALID_PASSWORD";
        }

        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            return "SAME_PASSWORD";
        }

        // 새 비밀번호 암호화 후 DB 업데이트
        String encodedPassword = passwordEncoder.encode(newPassword);

        userMapper.updatePassword(username, encodedPassword);

        return "SUCCESS";
    }
    
    public void updateProfileImage(String username, String profileImageUrl) {
        userMapper.updateProfileImage(username, profileImageUrl);
    }
    
    public List<String> getSpecialties(String username) {
        return userMapper.findSpecialtiesByUsername(username);
    }

    @Transactional
    public void updateSpecialties(String username, List<String> specialties) {
        userMapper.deleteSpecialtiesByUsername(username);

        if (specialties != null) {
            for (String specialty : specialties) {
                userMapper.insertSpecialty(username, specialty);
            }
        }
    }
    
}