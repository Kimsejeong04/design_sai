import React, { useState, useEffect } from "react";
import styled from "styled-components";
import axios from "axios";

/* 넓은 화면: 이미지 | 상세설명 2단, 좁은 화면: 위아래 */
const Container = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 24px;
  align-items: stretch;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const DescColumn = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const SectionTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #262323;
`;

const DetailBox = styled.div`
  width: 100%;
  flex: 1;
  min-height: 200px;
  box-sizing: border-box;
  background-color: #ffffff;
  border: 1px solid #e5e0e0;
  border-radius: 12px;
  padding: 20px;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.7;
  color: #333;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-y: auto;
`;

const TextArea = styled.textarea`
  width: 100%;
  flex: 1;
  min-height: 200px;
  box-sizing: border-box;
  background-color: white;
  border: 2px solid #799fc4;
  border-radius: 12px;
  padding: 16px;
  font-size: 16px;
  line-height: 1.7;
  font-family: inherit;
  resize: vertical;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(121, 159, 196, 0.25);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 8px;
`;

const ButtonDetailContainer = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #799fc4;
  min-width: 84px;
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: 999px;
  font-weight: 600;
  font-size: 15px;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: #6890b5;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const CancelButton = styled(ButtonDetailContainer)`
  background-color: #eee;
  color: #444;

  &:hover {
    background-color: #ddd;
  }
`;

const Text = styled.div`
  margin: 0;
`;

const ImgItem = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  background: #f0f0f0;
`;

const ImgContainer1 = styled.div`
  min-width: 0;
  min-height: 240px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: 2px dashed #ccc;
  border-radius: 12px;
  background-color: #fafafa;
  color: #B4AFAF;
  position: relative;
`;

export default function PostCotent3({ data = {} }) {
  const { requestId = "", description = "", image1Url = "" } = data;

  const [editMode, setEditMode] = useState(false);
  const [editedDescription, setEditedDescription] = useState(description || "");
  const [isSaving, setIsSaving] = useState(false);

  // 파일명만 추출하는 함수
  const getFileNameFromUrl = (url) => url.split("/").pop();

  // 이미지 URL 생성
  const firstImageUrl = image1Url
    ? `http://localhost:8081/api/requests/files/view/${getFileNameFromUrl(image1Url)}`
    : null;

  const handleEditToggle = () => {
    setEditMode(true);
    setEditedDescription(description || "");
  };

  const handleSave = async () => {
    if (!editedDescription.trim()) {
      alert("상세설명을 입력해주세요.");
      return;
    }
    if (!requestId) {
      alert("요청 ID가 없습니다.");
      return;
    }

    setIsSaving(true);
    try {
      const updatedPost = { description: editedDescription };

      const response = await axios.patch(
        `http://localhost:8081/api/requests/${requestId}/description`,
        updatedPost,
        { withCredentials: true }
      );

      setEditMode(false);
      setIsSaving(false);
      alert("수정 완료!");
    } catch (error) {
      setIsSaving(false);
      alert("수정에 실패했습니다.");
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setEditedDescription(description || "");
  };

  return (
    <Container>
      <ImgContainer1>
        {firstImageUrl ? (
          <ImgItem src={firstImageUrl} alt="요청 이미지" />
        ) : (
          <div>이미지가 없습니다.</div>
        )}
      </ImgContainer1>

      <DescColumn>
      <SectionHeader>
        <SectionTitle>상세설명</SectionTitle>
        <ButtonContainer>
          {editMode ? (
            <>
              <ButtonDetailContainer disabled={isSaving} onClick={handleSave}>
                {isSaving ? "저장 중..." : "저장"}
              </ButtonDetailContainer>
              <CancelButton onClick={handleCancel}>취소</CancelButton>
            </>
          ) : (
            <ButtonDetailContainer onClick={handleEditToggle}>수정하기</ButtonDetailContainer>
          )}
        </ButtonContainer>
      </SectionHeader>

      {editMode ? (
        <TextArea
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
          placeholder="상세설명을 입력하세요"
        />
      ) : (
        <DetailBox>
          <Text>{description || "등록된 상세설명이 없습니다."}</Text>
        </DetailBox>
      )}
      </DescColumn>
    </Container>
  );
}