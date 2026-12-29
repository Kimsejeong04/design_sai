import {useState, useEffect} from "react";
import ContentHeader from "../ui/ContentHeader";
import PostContent from "./ui/PostContent";
import PostContent2 from "./ui/PostContent2";
import PostCotent3 from "./ui/PostContent3";
import styled from "styled-components";
import { useLocation } from 'react-router-dom';
import axios from "axios";

const PageWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 60px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-sizing: border-box;
`;

export default function RequestPost({ onUpdateDescription }) {
  const location = useLocation();
  const { requestData } = location.state || {};
const [data, setData] = useState([]);

  useEffect(() => {
    // axios.get("/mock-request-writing.json") //의뢰생성에서 나오는 테스트 json데이터 public/mock-request-writing.json
    axios.get("http://localhost:8081/api/requests", {withCredentials: true})
    //벡엔드에서 의뢰생성에서 디자인옷 json 데이터 필요해요 
    .then(res => {
      console.log("📦 게시물 응답 데이터:", res.data);
      setData(res.data);
    })
    .catch(err => {
      console.error('❌ 찜한 의뢰 목록 불러오기 실패:', err);
      if (err.response && err.response.status === 401) {
        alert("게시물 실패 .");
      } else {
        alert("게시물 목록 을 불러오는 데 실패했습니다.");
      }
    });
  }, []);

  const {
    requestId = "",
    title = "",
    categoryTags = "",
    style = "",
    amount = "",
    deadline = "",
    description = "",
    image1Url = "",
    image2Url = "", // 오타 수정
    image3Url = "",
    selectedItem = null
  } = data;

  return (
    <PageWrapper>
      <PostContent data={requestData} />

      {requestData && (
        <>
          <PostContent2 data={requestData} />
          <PostCotent3 data={requestData} onUpdateDescription={onUpdateDescription} />
        </>
      )}
    </PageWrapper>
  );
}