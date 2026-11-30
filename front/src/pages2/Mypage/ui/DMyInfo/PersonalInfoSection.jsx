import React, { useState, useEffect } from "react";
import axios from "axios";

export default function PersonalInfoSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    birth: "",
    gender: "",
    businessNumber: "",
    accountType: "",
    accountName: "",
    bank: "",
    accountFront: "",
    accountBack: "",
  });

  const [hasBusinessInfo, setHasBusinessInfo] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const fetchPersonalInfo = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8081/api/personal-info",
          { withCredentials: true }
        );

        setForm((prev) => ({
          ...prev,
          name: response.data.name || "",
          email: response.data.email || "",
          phone: response.data.tel || "",
          birth: response.data.birthdate || "",
          gender:
            response.data.gender === "female"
              ? "여성"
              : response.data.gender === "male"
              ? "남성"
              : "",
        }));

        console.log("개인정보 조회 성공:", response.data);
      } catch (error) {
        console.error("개인정보 조회 실패:", error);
      }
    };

    fetchPersonalInfo();
  }, []);

  useEffect(() => {
    const fetchBusinessInfo = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8081/api/designer-business-info",
          { withCredentials: true }
        );

        setHasBusinessInfo(
          !!response.data.username
        );

        const accountNumber = response.data.accountNumber || "";
        const [accountFront, accountBack = ""] = accountNumber.split("-");

        setForm((prev) => ({
          ...prev,
          businessNumber: response.data.businessNumber || "",
          accountType: response.data.accountType || "",
          accountName: response.data.accountHolder || "",
          bank: response.data.bankName || "",
          accountFront,
          accountBack,
        }));

        console.log("사업자 및 계좌 정보 조회 성공:", response.data);
      } catch (error) {
        console.error("사업자 및 계좌 정보 조회 실패:", error);
      }
    };

    fetchBusinessInfo();
  }, []);

  
  const handleSave = async () => {
    try {
      // 1. 개인정보 수정
      const response = await axios.put(
        "http://localhost:8081/api/personal-info",
        {
          name: form.name,
          email: form.email,
          tel: form.phone,
          birthdate: form.birth,
          gender:
            form.gender === "여성"
              ? "female"
              : form.gender === "남성"
              ? "male"
              : "",
        },
        { withCredentials: true }
      );

      // 2. 사업자 및 계좌 정보
      const businessInfo = {
        businessNumber: form.businessNumber,
        accountType: form.accountType,
        accountHolder: form.accountName,
        bankName: form.bank,
        accountNumber: [form.accountFront, form.accountBack]
          .filter(Boolean)
          .join("-"),
      };

      const businessResponse = hasBusinessInfo
        ? await axios.put(
            "http://localhost:8081/api/designer-business-info",
            businessInfo,
            { withCredentials: true }
          )
        : await axios.post(
            "http://localhost:8081/api/designer-business-info",
            businessInfo,
            { withCredentials: true }
          );

      setHasBusinessInfo(true);

      alert(businessResponse.data.message);
    } catch (error) {
      console.error("정보 저장 실패:", error);
      alert("정보 저장에 실패했습니다.");
    }
  };


  
  const handleCancel = async () => {
    const isConfirmed = window.confirm(
      "변경한 내용을 취소하시겠습니까?"
    );

    if (!isConfirmed) {
      return;
    }

    try {
      // 1. 개인정보 다시 조회
      const personalResponse = await axios.get(
        "http://localhost:8081/api/personal-info",
        { withCredentials: true }
      );

      const personalData = personalResponse.data;

      // 2. 정보 다시 조회
      const businessResponse = await axios.get(
        "http://localhost:8081/api/designer-business-info",
        { withCredentials: true }
      );

      const businessData = businessResponse.data || {};
      const accountNumber = businessData.accountNumber || "";
      const [accountFront, accountBack = ""] =
        accountNumber.split("-");

      // 3. DB에 저장된 값으로 복원
      setForm({
        name: personalData.name || "",
        email: personalData.email || "",
        password: "",
        phone: personalData.tel || "",
        birth: personalData.birthdate || "",
        gender:
          personalData.gender === "female"
            ? "여성"
            : personalData.gender === "male"
            ? "남성"
            : "",
        businessNumber: businessData.businessNumber || "",
        accountType: businessData.accountType || "",
        accountName: businessData.accountHolder || "",
        bank: businessData.bankName || "",
        accountFront,
        accountBack,
      });

      setHasBusinessInfo(!!businessData.username);
      alert("변경 사항이 취소되었습니다.")

    } catch (error) {
      console.error("정보 복원 실패:", error);
      alert("저장된 정보를 불러오지 못했습니다.");
    }
  };

  return (
    <div className="form-section">
      <h3>개인정보</h3>

      {/* 성명 */}
      <div className="input-group">
        <label className="input-label">성명<span style={{ color: "red" }}>*</span></label>
        <input
          type="text"
          className="input-field short"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      {/* 이메일 */}
      <div className="input-group">
        <label className="input-label">이메일 주소<span style={{ color: "red" }}>*</span></label>
        <input
          type="email"
          className="input-field short"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      {/* 비밀번호 + 수정 버튼 */}
      <div className="input-group horizontal">
        <label className="input-label">비밀번호<span style={{ color: "red" }}>*</span></label>
        <input
          type="password"
          className="input-field short"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="새 비밀번호 입력"
        />
        <button className="sub-button">수정</button>
      </div>

      {/* 전화번호 + 재인증 버튼 */}
      <div className="input-group horizontal">
        <label className="input-label">전화번호<span style={{ color: "red" }}>*</span></label>
        <input
          type="tel"
          className="input-field short"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
        <button className="sub-button">재인증</button>
      </div>

      {/* 생년월일 */}
      <div className="input-group">
        <label className="input-label">생년월일<span style={{ color: "red" }}>*</span></label>
        <input
          type="date"
          className="input-field short"
          name="birth"
          value={form.birth}
          onChange={handleChange}
        />
      </div>

      {/* 성별 */}
      <div className="input-group center">
        <label className="input-label">성별</label>
        <div className="radio-group">
          <label className="radio-label">
            남성
            <input
              type="radio"
              name="gender"
              value="남성"
              checked={form.gender === "남성"}
              onChange={handleChange}
            />
          </label>
          <label className="radio-label">
            여성
            <input
              type="radio"
              name="gender"
              value="여성"
              checked={form.gender === "여성"}
              onChange={handleChange}
            />
          </label>
        </div>
      </div>

      {/* 사업자번호 */}
      <div className="input-group">
        <label className="input-label">사업자번호<span style={{ color: "red" }}>*</span></label>
        <input
          type="text"
          className="input-field short"
          name="businessNumber"
          value={form.businessNumber}
          onChange={handleChange}
        />
      </div>

      {/* 계좌 유형 */}
      <div className="input-group center">
        <label className="input-label">계좌 유형<span style={{ color: "red" }}>*</span></label>
        <div className="radio-group">
          <label className="radio-label">
            개인계좌
            <input
              type="radio"
              name="accountType"
              value="개인계좌"
              checked={form.accountType === "개인계좌"}
              onChange={handleChange}
            />
          </label>
          <label className="radio-label">
            사업자계좌
            <input
              type="radio"
              name="accountType"
              value="사업자계좌"
              checked={form.accountType === "사업자계좌"}
              onChange={handleChange}
            />
          </label>
        </div>
      </div>

      {/* 계좌 성명 + 은행 */}
      <div className="input-group horizontal">
        <label className="input-label">계좌 정보<span style={{ color: "red" }}>*</span></label>
        <input
          type="text"
          className="input-field short"
          name="accountName"
          placeholder="성명"
          value={form.accountName}
          onChange={handleChange}
        />
        <select
          className="input-field short"
          name="bank"
          value={form.bank}
          onChange={handleChange}
        >
          <option value="">은행 선택</option>
          <option value="국민은행">국민은행</option>
          <option value="신한은행">신한은행</option>
          <option value="카카오뱅크">카카오뱅크</option>
          <option value="토스뱅크">토스뱅크</option>
          <option value="농협">농협</option>
          <option value="우리은행">우리은행</option>
          <option value="하나은행">하나은행</option>
        </select>
      </div>

      {/* 계좌번호 */}
      <div className="input-group">
        <label className="input-label">계좌번호<span style={{ color: "red" }}>*</span></label>
        <div style={{ display: "flex", gap: "8px" }}>
          <input
            type="text"
            className="input-field short"
            name="accountFront"
            placeholder="앞자리"
            value={form.accountFront}
            onChange={handleChange}
          />
          <span>-</span>
          <input
            type="text"
            className="input-field short"
            name="accountBack"
            placeholder="뒷자리"
            value={form.accountBack}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 버튼 */}
      <div className="action-buttons">
        <button type="button" className="save-button" onClick={handleSave}>
          저장
        </button>
        <button type="button" className="cancel-button" onClick={handleCancel}>
          취소
        </button>
      </div>
    </div>
  );
}
