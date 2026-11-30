package com.example.Loginpj.model;


public class User {
	private String username;
	private String password;
	private String email;
	private String gender;
	private String name;
	private String tel;
	private String birthdate;
	private String usertype;
	private String profileImageUrl;
	private String introduction;
	private String careerPeriod;
	private String region;
	
	//getter
	public String getUsername() {
		return username;
	}
	
	public String getPassword() {
		return password;
	}

	public String getEmail() {
		return email;
	}	
	
	public String getGender() {
		return gender;
	}
	
	public String getName() {
		return name;
	}

	public String getTel() {
		return tel;
	}
	
	public String getBirthdate() {
		return birthdate;
	}
	
	public String getUsertype() {
		return usertype;
	}
	
	public String getProfileImageUrl() {
		return profileImageUrl;
	}
	
	public String getIntroduction() {
		return introduction;
	}
	
	public String getCareerPeriod() {
		return careerPeriod;
	}
	
	public String getRegion() {
		return region;
	}
	

	//setter
	public void setUsername(String username) {
		this.username= username;
	}
	
	public void setPassword(String password) {
		this.password= password;
	}
	
	public void setEmail(String email) {
		this.email= email;
	}
	
	public void setGender(String gender) {
		this.gender = gender;
	}
	
	public void setName(String name) {
		this.name = name;
	}
	
	public void setTel(String tel) {
		this.tel = tel;
	}

	public void setBirthdate(String birthdate) {
		this.birthdate = birthdate;
	}
	
	public void setUserType(String usertype) {
		this.usertype= usertype;
	}
	
	public void setProfileImageUrl(String profileImageUrl) {
		this.profileImageUrl = profileImageUrl;
	}

	public void setIntroduction(String introduction) {
		this.introduction = introduction;
	}
	
	public void setCareerPeriod(String careerPeriod) {
		this.careerPeriod = careerPeriod;
	}
	
	public void setRegion(String region) {
		this.region = region;
	}
	
	@Override
	public String toString() {
	    return "User{" +
	            "username='" + username + '\'' +
	            ", password='" + password + '\'' +
	            ", email='" + email + '\'' +
	            ", usertype='" + usertype + '\'' +
	            ", birthdate='" + birthdate + '\'' +
	            ", tel='" + tel + '\'' +
	            ", name='" + name + '\'' +
	            ", gender='" + gender + '\'' +
	            '}';
	}
}