package com.example.Loginpj.model;

public class DesignerBusinessInfo {
	private String username;
    private String businessNumber;
    private String accountType;
    private String accountHolder;
    private String bankName;
    private String accountNumber;

    // getter
    public String getUsername() {
        return username;
    }

    public String getBusinessNumber() {
        return businessNumber;
    }

    public String getAccountType() {
        return accountType;
    }

    public String getAccountHolder() {
        return accountHolder;
    }

    public String getBankName() {
        return bankName;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    
    // setter
    public void setUsername(String username) {
        this.username = username;
    }

    public void setBusinessNumber(String businessNumber) {
        this.businessNumber = businessNumber;
    }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }

    public void setAccountHolder(String accountHolder) {
        this.accountHolder = accountHolder;
    }

    public void setBankName(String bankName) {
        this.bankName = bankName;
    }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }
}

