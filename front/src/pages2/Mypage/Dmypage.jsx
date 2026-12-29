import React, {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom"

import styled from "styled-components";
import Sidebar from "./ui/Sidebar";
import Content from "./ui/Content";
import hoddi from '../../assets/후드집업.png';
import { NextButtonUI } from "../../components";
import axios from "axios";
// 전체 레이아웃
const Layout = styled.div`
  display: flex;
  min-height: 100vh;
  background: #fafafa;                        // 🔧 변경: 배경색 추가
`;

// 사이드바 영역 (고정 너비)
const Left = styled.div`
  width: 300px; flex-shrink: 0;                              // 🔧 변경: 너비 조정
  /* 사이드바 칸 자체의 흰 배경/그림자 제거: 사이드바 카드 뒤에 흰 띠로 보이던 문제 */
  transition: width 0.3s ease-in-out;
  @media (max-width: 768px) {                 // 🔧 변경: 모바일 반응형
    display: none;
  }
`;

// 콘텐츠 영역 (남은 공간 채움)
const Right = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;                             // 안쪽 상자가 남은 높이를 채우게
  flex-direction: column;
  box-sizing: border-box;
  margin: 2rem 2rem 2rem 0;                  // 사이드바와 위아래 맞춤
  background-color: #ffffff;
  padding: 2rem;                             // 🔧 변경: 패딩 확장
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.05); // 🔧 변경: 그림자 반전
  border-radius: 1rem;                       // 🔧 변경: 반경 축소
  font-family: 'Noto Sans KR', sans-serif;
`;

const Text = styled.p`
  margin: 0.5rem 0;                          // 🔧 변경: 여백 추가
  font-size: 1.125rem;                       // 🔧 변경: 가독성 크기
  color: #333333;                            // 🔧 변경: 텍스트 컬러
`;

const Portfolio = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  margin: 0.5rem 0 1.5rem;
  background: #ffffff;
  border: 1px solid #e3e9ef;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(121, 159, 196, 0.12);
`;

const Img = styled.img`
  width: 100%;
  max-width: 300px;
  height: auto;
  object-fit: cover;
`;

/* 섹션 제목 줄 ("내 포트폴리오" + 안내) */
const SectionHead = styled.div`
  margin-bottom: 0.75rem;
  h3 { margin: 0; font-size: 1.15rem; color: #2c2f31; }
  p { margin: 0.25rem 0 0; font-size: 0.9rem; color: #8a94a0; }
`;

/* 카드 안: 왼쪽 이미지 | 오른쪽 설명 */
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
  @media (max-width: 1150px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const InfoColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.75rem;
  min-width: 0;
`;

const InfoLabel = styled.span`
  align-self: flex-start;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: #eaf1f8;
  color: #799FC4;
  font-size: 0.8rem;
  font-weight: 700;
`;

const InfoText = styled.p`
  margin: 0;
  flex: 1;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #333333;
  white-space: pre-wrap;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
`;

/* 등록된 포트폴리오가 없을 때 */
const EmptyBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 3rem 1.5rem;
  margin: 0.5rem 0 1.5rem;
  border: 2px dashed #cfdbe8;
  border-radius: 1rem;
  background: #f8fafc;
  text-align: center;
  color: #8a94a0;
`;

const Button = styled(NextButtonUI)`
  display: inline-block;
  width: auto;                               // 고정 폭 때문에 글자가 잘리던 문제
  min-width: 120px;
  white-space: nowrap;
  padding: 0.75rem 1.5rem;                   // 🔧 변경: 내부 여백
  font-size: 1rem;
  border: 2px solid #799FC4;                 // 🔧 변경: 테두리 색상
  border-radius: 0.5rem;                     // 🔧 변경: 반경
  background: transparent;
  color: #799FC4;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  &:hover {
    background: #799FC4;                     // 🔧 변경: 호버 배경
    color: #ffffff;                         // 🔧 변경: 호버 텍스트
  }
`;

const EditButton = styled(Button)`
  background-color: #799FC4;
  color: #ffffff;
  border: none;
  &:hover {
    opacity: 0.9;                            // 🔧 변경: 호버 불투명도
  }
`;

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f1f5f9;
  @media (max-width: 1150px) {
    aspect-ratio: 16 / 10;
  }
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const NoImage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 200px;
  height: 100%;
  background: #f1f5f9;
  color: #a7b3c0;
  font-size: 0.95rem;
`;

const ImageCounter = styled.span`
  position: absolute;
  right: 0.6rem;
  bottom: 0.6rem;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 0.8rem;
`;

const ArrowButton = styled.button`
  all: unset;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  padding: 0.5rem;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: rgba(255, 255, 255, 1);
  }
`;

const PrevButton = styled(ArrowButton)`
  left: 0.5rem;
`;
const NextButton = styled(ArrowButton)`
  right: 0.5rem;
`;




export default function DMyPage() {

const [posts, setPosts] = useState([]);
const navigate = useNavigate();
const [currentImageIndex, setCurrentImageIndex] = useState(0); // 현재 이미지 인덱스 상태 추가

const fetchPosts = async () => {
  try {
    const { data } = await axios.get(
      //  ("/mock-portpolio.json"),
      "http://localhost:8081/api/posts",
      { withCredentials: true }
    );
    console.log("🚀 서버 응답 데이터:", data);
    // 1) 응답이 배열이 아니면 빈 배열로
    const rawPosts = Array.isArray(data) ? data : [];

    // 2) image1~4 필드를 files 배열로 통합
    const posts = rawPosts.map(post => {
      // image1~4를 배열에 담고, null·undefined·''인 항목은 걸러내기
      const files = [post.image1Url, post.image2Url, post.image3Url, post.image4Url]
        .filter(url => url);
      return { ...post, files };
    });

    // 3) 최신순 정렬
    posts.sort((a, b) => (b.postnum || 0) - (a.postnum || 0));

    // 4) 최신 글 1건만 상태 설정
    setPosts(posts.slice(0, 1));
  } catch (error) {
    console.error("글 목록 불러오기 실패:", error);
    setPosts([]);
  }
};

  useEffect(() => {
    fetchPosts();
  }, []);
  
  
  // 다음 이미지로 이동
  const handleNext = () => {
    if (posts[0]?.files?.length > 0) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === posts[0].files.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  // 이전 이미지로 이동
  const handlePrev = () => {
    if (posts[0]?.files?.length > 0) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? posts[0].files.length - 1 : prevIndex - 1
      );
    }
  };



   return (
    <Layout>
      <Left>
        <Sidebar/>
      </Left>
      <Right>
        
        {/* <Text>내 포트폴리오</Text>
          <Portfolio>
          <Text style={{opacity: '0.2'}}>포트폴리오를 등록해 나의 디자인을 노출시켜보세요</Text>
          <Img src={hoddi} alt="포트폴리오 아이콘" />
          <Button to='/designer/Portfolio'>포트폴리오 등록하기</Button>
          </Portfolio> */}
           <Content>
          <SectionHead>
            <h3>내 포트폴리오</h3>
            <p>등록한 포트폴리오는 의뢰인에게 노출돼요.</p>
          </SectionHead>
          {posts.length > 0 ? (
            <Portfolio key={posts[0].id || posts[0].postnum}>
              <CardGrid>
                {posts[0].files.length > 0 ? (
                  <CarouselContainer>
                    <img
                      src={posts[0].files[currentImageIndex]}
                      alt={`포트폴리오 이미지 ${currentImageIndex + 1}`}
                      onError={() => console.error(`이미지 로드 실패: ${posts[0].files[currentImageIndex]}`)}
                    />
                    {posts[0].files.length > 1 && (
                      <>
                        <PrevButton onClick={handlePrev}>&larr;</PrevButton>
                        <NextButton onClick={handleNext}>&rarr;</NextButton>
                        <ImageCounter>
                          {currentImageIndex + 1} / {posts[0].files.length}
                        </ImageCounter>
                      </>
                    )}
                  </CarouselContainer>
                ) : (
                  <NoImage>등록된 이미지가 없습니다</NoImage>
                )}
                <InfoColumn>
                  <InfoLabel>디자이너 설명</InfoLabel>
                  <InfoText>{posts[0].contents || "등록된 설명이 없습니다."}</InfoText>
                  <ButtonRow>
                    <EditButton
                      onClick={() =>
                        navigate("/designer/Portfolio", { state: { editPost: posts[0] } })
                      }
                    >
                      수정하기
                    </EditButton>
                  </ButtonRow>
                </InfoColumn>
              </CardGrid>
            </Portfolio>
          ) : (
            <EmptyBox>
              <Img src={hoddi} alt="포트폴리오 아이콘" style={{ maxWidth: 120, opacity: 0.85 }} />
              <p style={{ margin: 0 }}>
                포트폴리오를 등록해 나의 디자인을 노출시켜보세요
              </p>
              <EditButton to="/designer/Portfolio">포트폴리오 등록하기</EditButton>
            </EmptyBox>
          )}
        </Content>
      </Right>
    </Layout>
  );
}