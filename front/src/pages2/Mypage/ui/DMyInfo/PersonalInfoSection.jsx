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

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "phone") {
      setPhoneError("");
    }
  };

  const validatePasswordForm = () => {
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("모든 비밀번호 항목을 입력해 주세요.");
      return false;
    }

    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,16}$/;

    if (!passwordRegex.test(newPassword)) {
      setPasswordError(
        "비밀번호는 영문, 숫자, 특수문자를 포함한 8~16자로 입력해 주세요."
      );
      return false;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("새 비밀번호가 일치하지 않습니다.");
      return false;
    }

    if (currentPassword === newPassword) {
      setPasswordError("현재 비밀번호와 다른 비밀번호를 입력해 주세요.");
      return false;
    }

    return true;
  };

  const handlePasswordSubmit = async () => {
    if (!validatePasswordForm()) return;

    try {
      const response = await axios.put(
        "http://localhost:8081/api/password",
        {
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        },
        { withCredentials: true }
      );

      setPasswordMessage(response.data.message);
      setPasswordError("");

      // 입력값 초기화
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } catch (error) {
      console.error("비밀번호 변경 실패:", error);

      setPasswordError(
        error.response?.data?.message ||
        "비밀번호 변경 중 오류가 발생했습니다."
      );

      setPasswordMessage("");
    }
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
    const telRegex = /^010-\d{4}-\d{4}$/;

    if (!telRegex.test(form.phone)) {
      setPhoneError("휴대폰 번호는 010-0000-0000 형식으로 입력해 주세요.");
      return;
    }

    setPhoneError("");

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

      const errorMessage = error.response?.data?.message;

      if (
        errorMessage === "이미 사용 중인 전화번호입니다." ||
        errorMessage === "휴대폰 번호는 010-0000-0000 형식으로 입력해 주세요."
      ) {
        setPhoneError(errorMessage);
        return;
      }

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

      {/* 비밀번호 변경 + 수정버튼 */}
      <div className="input-group">
        <label className="input-label">현재 비밀번호</label>
        <input
          type="password"
          className="input-field short"
          name="currentPassword"
          value={passwordForm.currentPassword}
          onChange={(e) => {
            const { name, value } = e.target;

            setPasswordForm((prev) => ({
              ...prev,
              [name]: value,
            }));

            setPasswordError("");
            setPasswordMessage("");
          }}
          placeholder="현재 비밀번호 입력"
        />
      </div>

      <div className="input-group">
        <label className="input-label">새 비밀번호</label>
        <input
          type="password"
          className="input-field short"
          name="newPassword"
          value={passwordForm.newPassword}
          onChange={(e) => {
            const { name, value } = e.target;

            setPasswordForm((prev) => ({
              ...prev,
              [name]: value,
            }));

            setPasswordError("");
            setPasswordMessage("");
          }}
          placeholder="새 비밀번호 입력"
        />
      </div>

      <div className="input-group">
        <button
          type="button"
          className="sub-button"
          onClick={handlePasswordSubmit}
        >
          비밀번호 변경
        </button>

        {passwordError && (
          <p style={{ color: "red", fontSize: "13px", marginTop: "8px" }}>
            {passwordError}
          </p>
        )}

        {passwordMessage && (
          <p style={{ color: "green", fontSize: "13px", marginTop: "8px" }}>
            {passwordMessage}
          </p>
        )}
      </div>

      {/* 전화번호 + 재인증 버튼 */}
      <div className="input-group horizontal">
        <label className="input-label">
          전화번호<span style={{ color: "red" }}>*</span>
        </label>

        <input
          type="tel"
          className="input-field short"
          name="phone"
          placeholder="010-0000-0000"
          maxLength={13}
          value={form.phone}
          onChange={handleChange}
        />

        <button type="button" className="sub-button">
          재인증
        </button>
      </div>

      {phoneError && (
        <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
          {phoneError}
        </p>
      )}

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
