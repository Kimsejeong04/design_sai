import React from "react";
import ClientMypageLayout from "../../layouts/ClientMypageLayout";
import './MyPage.css'
import WrittenReviewContent from "./WrittenReview/WrittenReviewContent";
import { MessageSquare } from "lucide-react";

const WrittenReviewPage = () => {

  return (
    <ClientMypageLayout
      title="작성한 후기"
      breadcrumb="마이페이지 > 작성한 후기"
      description="내가 작성한 후기를 확인하고 수정할 수 있어요."
      icon={MessageSquare}
    >
      <WrittenReviewContent/>
    </ClientMypageLayout>
  );
};

export default WrittenReviewPage;
