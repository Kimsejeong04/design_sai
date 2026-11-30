package com.example.Loginpj.model;

import java.sql.Date;

public class Certification {
	private int certificationId;
	private String username;
	private String certificationName;
    private String issuingAgency;
    private Date acquiredDate;
    private String evidenceFileUrl;

    public int getCertificationId() {
        return certificationId;
    }
    public void setCertificationId(int certificationId) {
        this.certificationId = certificationId;
    }

    
    public String getUsername() {
        return username;
    }
    public void setUsername(String username) {
        this.username = username;
    }

    
    public String getCertificationName() {
        return certificationName;
    }
    public void setCertificationName(String certificationName) {
        this.certificationName = certificationName;
    }

    
    public String getIssuingAgency() {
        return issuingAgency;
    }
    public void setIssuingAgency(String issuingAgency) {
        this.issuingAgency = issuingAgency;
    }

    
    public Date getAcquiredDate() {
        return acquiredDate;
    }
    public void setAcquiredDate(Date acquiredDate) {
        this.acquiredDate = acquiredDate;
    }
    
    
    public String getEvidenceFileUrl() {
        return evidenceFileUrl;
    }
    public void setEvidenceFileUrl(String evidenceFileUrl) {
        this.evidenceFileUrl = evidenceFileUrl;
    }
}
