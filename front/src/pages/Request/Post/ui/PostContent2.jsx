import React from "react";
import styled from "styled-components";

/* 의뢰 기본 정보: 라벨(작게) + 값(크게) 카드 4개 */
const List = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  background-color: white;
  border: 1px solid #E5E0E0;
  border-radius: 12px;
  box-sizing: border-box;
  padding: 16px 20px;
`;

const Label = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #799fc4;
`;

const Value = styled.p`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: #262323;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

const Empty = styled(Value)`
  font-weight: 400;
  color: #b4afaf;
`;

const items = [
  { label: "카테고리", key: "categoryTags" },
  { label: "원하는 스타일", key: "style" },
  { label: "희망 금액", key: "amount" },
  { label: "희망 마감기한", key: "deadline" },
];

export default function PostContent2({ data = {} }) {
  return (
    <List>
      {items.map(({ label, key }) => {
        const raw = data?.[key];
        const value = Array.isArray(raw) ? raw.join(", ") : raw;
        return (
          <Container key={key}>
            <Label>{label}</Label>
            {value ? <Value>{value}</Value> : <Empty>미입력</Empty>}
          </Container>
        );
      })}
    </List>
  );
}
