import React from "react";
import styled from "styled-components";

/* 상단 배너: 제목 + 카테고리 태그 */
const Container = styled.section`
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  margin: 0 auto;
  background-color: #f5f8fb;
  border-radius: 16px;
  padding: 32px 40px;

  @media (max-width: 640px) {
    padding: 24px 20px;
  }
`;

const LeftSection = styled.div`
  flex: 1;
  min-width: 0;
  text-align: left;
`;

const Label = styled.p`
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: #799fc4;
`;

const Title = styled.h2`
  max-width: 100%;
  font-size: 30px;
  line-height: 1.35;
  margin: 0 0 16px;
  color: #262323;
  word-break: keep-all;
  overflow-wrap: anywhere;

  @media (max-width: 640px) {
    font-size: 24px;
  }
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.span`
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #e4eef7;
  color: #4a6a8a;
  font-size: 14px;
  font-weight: 600;
`;

export default function PostContent({ data = {} }) {
  const { title, categoryTags } = data || {};

  // categoryTags 는 "신발,편안" 같은 문자열 또는 배열로 올 수 있음
  const tags = Array.isArray(categoryTags)
    ? categoryTags
    : String(categoryTags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

  return (
    <Container>
      <LeftSection>
        <Label>의뢰 제목</Label>
        <Title>{title || "청바지 무릎부분 센스있게 작성하실 분 구합니다!"}</Title>
        {tags.length > 0 && (
          <TagList>
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagList>
        )}
      </LeftSection>
    </Container>
  );
}
