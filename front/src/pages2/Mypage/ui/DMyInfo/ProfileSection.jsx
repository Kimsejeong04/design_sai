import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function ProfileSection() {
  /* ---------------- 상태 ---------------- */
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState("/image/default-profile.png");
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [isProfileImageDeleted, setIsProfileImageDeleted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [nickname, setNickname] = useState("");
  const [bio, setBio] = useState("");
  const [region, setRegion] = useState("");
  const [specialties, setSpecialties] = useState([]); // 최대 3개

  /* ---------------- 프로필 이미지 ---------------- */
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImageFile(file);
      setIsProfileImageDeleted(false);

      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleImageDelete = () => {
    setPreview("/image/default-profile.png");
    setProfileImageFile(null);
    setIsProfileImageDeleted(true);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /* ---------------- 전문분야 선택 ---------------- */
  const addSpecialty = (value) => {
    if (!value) return;
    if (specialties.includes(value)) return; // 중복 금지
    if (specialties.length >= 3) return; // 최대 3개
    setSpecialties([...specialties, value]);
  };

  const removeSpecialty = (index) => {
    setSpecialties(specialties.filter((_, i) => i !== index));
  };

  /* ---------------- 저장 / 취소 ---------------- */
  const handleSave = async () => {
    if (!bio.trim()) {
      alert("자기소개를 입력해 주세요.");
      return;
    }

    try {
      // 프로필 이미지 업로드
      if (profileImageFile) {
        const formData = new FormData();
        formData.append("profileImage", profileImageFile);

        const imageResponse = await axios.post(
          "http://localhost:8081/api/profile-image",
          formData,
          { withCredentials: true }
        );

        setPreview(
          `http://localhost:8081${imageResponse.data.profileImageUrl}`
        );

        setProfileImageFile(null);
        setIsProfileImageDeleted(false);
      }

      else if(isProfileImageDeleted){
        await axios.delete(
          "http://localhost:8081/api/profile-image",
          { withCredentials: true }
        );
      }

      setPreview("/image/default-profile.png");
      setIsProfileImageDeleted(false);

      // 기존 프로필 정보 저장
      const payload = {
        introduction: bio,
        region: region,
      };

      await axios.put(
        "http://localhost:8081/api/profile",
        payload,
        { withCredentials: true }
      );

      await axios.put(
        "http://localhost:8081/api/profile/specialties",
        specialties,
        { withCredentials: true}
      );

      alert("프로필 수정이 완료되었습니다.");
    } catch (error) {
      console.error("프로필 수정 실패:", error);
      alert("프로필 수정에 실패했습니다.");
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
      const userResponse = await axios.get(
        "http://localhost:8081/api/user",
        { withCredentials: true }
      );

      const username = userResponse.data.username;


      // 저장된 프로필 정보 조회
      const profileResponse = await axios.get(
        `http://localhost:8081/api/profile/${username}`,
        { withCredentials: true }
      );

      const profileData = profileResponse.data;

      // 정보 다시 조회
      const specialtyResponse = await axios.get(
        "http://localhost:8081/api/profile/specialties",
        { withCredentials: true }
      );

      // 기존에 저장된 값으로 복원
      setBio(profileData.introduction || "");
      setRegion(profileData.region || "");
      setSpecialties(specialtyResponse.data || []);

      setPreview(
        profileData.profileImageUrl
          ? `http://localhost:8081${profileData.profileImageUrl}`
          : "/image/default-profile.png"
      );

      // 아직 저장하지 않은 이미지 초기화
      setProfileImageFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      alert("변경 사항이 취소되었습니다.")

    } catch (error) {
      console.error("정보 복원 실패:", error);
      alert("저장된 정보를 불러오지 못했습니다.");
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // 1. 현재 로그인한 사용자 정보 조회
        const userResponse = await axios.get(
          "http://localhost:8081/api/user",
          { withCredentials: true }
        );

        const username = userResponse.data.username;

        // 2. 로그인한 사용자의 프로필 조회
        const profileResponse = await axios.get(
          `http://localhost:8081/api/profile/${username}`,
          { withCredentials: true }
        );

        setBio(profileResponse.data.introduction || "");
        setRegion(profileResponse.data.region || "");

        setPreview(
          profileResponse.data.profileImageUrl
          ? `http://localhost:8081${profileResponse.data.profileImageUrl}`
          : "/image/default-profile.png"
        );

        const specialtyResponse = await axios.get(
          "http://localhost:8081/api/profile/specialties",
          { withCredentials: true }
        );

        setSpecialties(specialtyResponse.data || []);

      } catch (error) {
        console.error("프로필 조회 실패:", error);
      }
    };

    fetchProfile();
  }, []);

  /* ---------------- UI ---------------- */
  return (
    <div className="myinfo-container">
      <h3>프로필</h3>
      <div className="info-content">
        {/* 왼쪽 프로필 섹션 */}
        <div className="profile-section">
          <img
            src={preview || "/image/default-profile.png"}
            alt="프로필 사진"
            className="profile-image"
            onClick={() => setIsModalOpen(true)}
          />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageChange}
          />
          <button
            className="profile-change-button"
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
          >
            프로필 변경
          </button>
          <p className="profile-delete-text" onClick={handleImageDelete}>
            삭제
          </p>
        </div>

        {/* 오른쪽 폼 영역 */}
        <div className="form-section">
          {/* 닉네임 */}
          {/* <div className="input-group">
            <label className="input-label">
              디자이너 닉네임<span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="닉네임 입력"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </div> */}

          {/* 자기소개 */}
          <div className="input-group">
            <label className="input-label">
                자기소개<span style={{ color: "red" }}>*</span>
            </label>
            <textarea
                className="input-field"
                placeholder="자기소개를 입력하세요"
                maxLength={100}
                rows={7}             
                style={{ resize: "none" }}
                value={bio}
                onChange={(e) => {
                    if (e.target.value.length <= 100) {
                    setBio(e.target.value);
                    }
                }}
                />
            <div style={{ textAlign: "right", fontSize: "0.9rem", color: "#666" }}>
                {bio.length} / 100
            </div>
          </div>

          {/* 지역 */}
          <div className="input-group">
            <label className="input-label">지역</label>
            <select
              className="input-field"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            >
              <option value="">선택하세요</option>
              <option value="서울">서울</option>
              <option value="경기도">경기도</option>
              <option value="인천">인천</option>
              <option value="충청남도">충청남도</option>
              <option value="충청북도">충청북도</option>
            </select>
          </div>

          {/* 전문분야 선택 */}
          <div className="input-group">
            <label className="input-label">전문분야 (최대 3개)</label>
            <select
              className="input-field"
              onChange={(e) => {
                addSpecialty(e.target.value);
                e.target.value = ""; // 초기화
              }}
            >
              <option value="">선택하세요</option>
              <option value="상의">상의</option>
              <option value="아우터">아우터</option>
              <option value="바지">바지</option>
              <option value="원피스">원피스</option>
              <option value="스커트">스커트</option>
              <option value="스니커즈">스니커즈</option>
              <option value="신발">신발</option>
              <option value="가방">가방</option>
            </select>
          </div>

          {/* 선택된 전문분야 표시 */}
          {specialties.length > 0 && (
            <div className="input-group">
              <label className="input-label">전문분야 - 1 / 2 / 3</label>
              <div>
                {specialties.map((item, index) => (
                  <span
                    key={index}
                    style={{
                      display: "inline-block",
                      marginRight: "10px",
                      background: "#e0e7f1",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      fontSize: "14px",
                    }}
                  >
                    {`${index + 1}: ${item}`}
                    <button
                      type="button"
                      onClick={() => removeSpecialty(index)}
                      style={{
                        marginLeft: "6px",
                        background: "none",
                        border: "none",
                        color: "red",
                        cursor: "pointer",
                      }}
                    >
                      ❌
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 저장 / 취소 */}
          <div className="action-buttons">
            <button className="save-button" onClick={handleSave}>
              저장
            </button>
            <button className="cancel-button" onClick={handleCancel}>
              취소
            </button>
          </div>
        </div>
      </div>

      {/* 이미지 확대 모달 */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={preview} alt="확대된 프로필" className="modal-image" />
            <button
              className="modal-close-button"
              onClick={() => setIsModalOpen(false)}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}