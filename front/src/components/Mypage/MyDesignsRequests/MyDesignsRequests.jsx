import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './MyDesignsRequests.css';
import axios from 'axios';

const MyDesignsRequests = ({ username: propUsername }) => {
  const [activeTab, setActiveTab] = useState('design');
  const [selectedCategory, setSelectedCategory] = useState('template');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedOrderItem, setSelectedOrderItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [username, setUsername] = useState(propUsername);
  const [designs, setDesigns] = useState([]);
  const [userFiles, setUserFiles] = useState([]);
  const [orderItems, setOrderItems] = useState([]);

  useEffect(() => {
    if (!propUsername) {
      const fetchSession = async () => {
        try {
          const res = await fetch("http://localhost:8081/api/user", { credentials: 'include' });
          if (!res.ok) throw new Error("세션 없음");
          const data = await res.json();
          if (data.username) setUsername(data.username);
        } catch (err) {
          console.warn("세션 정보 없음:", err);
        }
      };
      fetchSession();
    }
  }, [propUsername]);

  useEffect(() => {
    if (username) {
      fetchMyDesigns();
      fetchUserFiles();
      fetchUserOrders();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const fetchMyDesigns = () => {
    if (!username) return;
    axios.post('http://localhost:8081/api/designs/mydesigns', { username })
      .then((res) => setDesigns(res.data))
      .catch((err) => console.error('디자인 불러오기 실패', err));
  };

  const fetchUserFiles = async () => {
    if (!username) return;
    try {
      const response = await fetch(`http://localhost:8081/files/userimg?username=${username}`);
      if (response.ok) {
        const data = await response.json();
        setUserFiles(data);
        console.log(data);
      }
    } catch (error) {
      console.error('파일 가져오기 에러:', error);
    }
  };

  const fetchUserOrders = () => {
    if (!username) return;
    axios.get(`http://localhost:8081/api/requests/user?username=${username}`)
      .then((res) => {
        setOrderItems(res.data || []);
      })
      .catch((err) => {
        console.error('의뢰 불러오기 실패:', err);
      });
  };

  const closeModal = () => setIsModalOpen(false);
  const closeOrderModal = () => setIsOrderModalOpen(false);

  const parseColors = (colorJson, blendRatio) => {
    try {
      const colors = JSON.parse(colorJson);

      if (!Array.isArray(colors)) {
        return "색상 없음";
      }

      const ratioMap = {};

      if (blendRatio) {
        blendRatio.split(",").forEach(item => {
          const [fabric, ratio] = item.trim().split(" ");
          ratioMap[fabric] = ratio;
        });
      }

      return colors
        .map(color => {
          const ratio = ratioMap[color.fabricName] || "";
          return `${color.name}${ratio ? ` ${ratio}` : ""}`;
        })
        .join(", ");

    } catch (e) {
      return "색상 없음";
    }
  };

  const formatDateTime = (datetime) => {
    if (!datetime) return "";
    const date = new Date(datetime);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hours}시`;
  };

  const parseFabric = (json) => {
    try {
      const list = JSON.parse(json);
      return Array.isArray(list) ? list.join(', ') : '';
    } catch (e) {
      return '';
    }
  };

  const formatFileName = (fileName) => {
    if (!fileName) return "디자인";

    let cleanName = fileName.includes('_') ? fileName.substring(fileName.indexOf('_') + 1) : fileName;
    cleanName = cleanName.replace(/\.(png|jpe?g|gif|svg|webp)$/i, '');

    return cleanName;
  };

  const handleCardClick = (item) => {
    console.log(item);
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleOrderCardClick = (item) => {
    setSelectedOrderItem(item);
    setIsOrderModalOpen(true);
  };

  // 화면에서만 제거 (백엔드 삭제 API는 연결하지 않음)
  const handleDeleteOrder = (e, requestId) => {
    e.stopPropagation(); // 삭제 눌렀을 때 카드 클릭(모달 열림)이 같이 실행되지 않도록
    setOrderItems((prev) => prev.filter((item) => item.requestId !== requestId));
  };

  const handleTabClick = (tab) => setActiveTab(tab);

  const handleCategoryChange = async (event) => {
    const selected = event.target.value;
    setSelectedCategory(selected);
    if (selected === 'pattern') {
      await fetchUserFiles();
    } else {
      setUserFiles([]);
      fetchMyDesigns();
    }
  };

  // 업로드한 디자인 파일(pattern)은 템플릿 디자인과 달리 designName이 없고 fileName만 있음
  const isUploadedFile = !!selectedItem && !selectedItem.designName && !!selectedItem.fileName;

  const filteredDesigns = designs.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <div className="tabs">
        <button className={`tab-button ${activeTab === 'design' ? 'active' : ''}`} onClick={() => handleTabClick('design')}>디자인</button>
        <button className={`tab-button ${activeTab === 'order' ? 'active' : ''}`} onClick={() => handleTabClick('order')}>의뢰</button>
      </div>

      <div className="tab-content">
        {activeTab === 'design' && (
          <div className="tab">
            <div className="dropdown">
              <select onChange={handleCategoryChange} value={selectedCategory}>
                <option value="template">템플릿 디자인</option>
                <option value="pattern">디자인 파일 업로드</option>
              </select>
            </div>
            <div className="card-container">
              {selectedCategory === 'template' && filteredDesigns.map((item) => {
                return (
                  <div key={item.designId} className="card" onClick={() => handleCardClick(item)}>
                    {item.designImageUrl ? (
                      <img
                        src={`http://localhost:8081${item.designImageUrl}`}
                        alt={item.designName}
                        className="card-image"
                        style={{ width: "100%", height: "auto" }}
                      />
                    ) : (
                      <div>이미지 없음</div>
                    )}
                    <h3>{item.designName}</h3>
                    <p>{item.clothingType}</p>
                  </div>
                );
              })}

              {selectedCategory === 'pattern' && (
                userFiles.length > 0 ? (
                  <>
                    {userFiles.map((item) => (
                      <div key={item.fileName} className="card" onClick={() => handleCardClick(item)}>
                        <img src={`http://localhost:8081/files/view/${item.fileName}`} alt={item.fileName} className="card-image" />
                        <h3>{formatFileName(item.fileName)}</h3>
                        <p>
                          <strong>제작일:</strong>{" "}
                          {formatDateTime(item.createdAt || item.uploadedAt)}
                        </p>
                      </div>
                    ))}
                  </>
                ) : (
                  <p>해당 카테고리에 저장된 파일이 없습니다.</p>
                )
              )}
            </div>
          </div>
        )}

        {activeTab === 'order' && (
          <div className="tab">
            <div className="order-list">
              {orderItems.length > 0 ? orderItems.map((item) => (
                <div key={item.requestId} className="order-card" onClick={() => handleOrderCardClick(item)}>
                  <span className="delete-btn" onClick={(e) => handleDeleteOrder(e, item.requestId)}>
                    <i className="fas fa-trash-alt"></i>
                  </span>
                  <h3>{item.title}</h3>
                  <p>마감: {item.deadline}</p>
                </div>
              )) : (
                <p>작성한 의뢰가 없습니다.</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 디자인 상세 모달 */}
      {isModalOpen && selectedItem && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content design-modal" onClick={(e) => e.stopPropagation()}
          >
            <span
              className="close-btn" onClick={closeModal}
            >
              &times;
            </span>

            <h2>
              {selectedItem.designName
                ? selectedItem.designName
                : formatFileName(selectedItem.fileName)}
            </h2>

            <div className="design-modal-body">
            <div className="design-modal-image">
            {selectedItem.designImageUrl ? (
              <img
                src={`http://localhost:8081${selectedItem.designImageUrl}`}
                alt={selectedItem.designName}
                className="card-image"
              />
            ) : isUploadedFile ? (
              <img
                src={`http://localhost:8081/files/view/${selectedItem.fileName}`}
                alt={selectedItem.fileName}
                className="card-image"
              />
            ) : (
              <img
                src={`http://localhost:8081/image/${selectedItem.designId}`}
                alt={selectedItem.fileName}
                className="card-image"
              />
            )}
            </div>

            <div className="design-modal-info">
            {!isUploadedFile && (
              <>
                <p>
                  <strong>의류 종류:</strong> {selectedItem.clothingType || "없음"}
                </p>

                <p>
                  <strong>원단:</strong>{" "}
                  {selectedItem.blendRatio
                    ? selectedItem.blendRatio
                    : parseFabric(selectedItem.fabricJson)}
                </p>

                <p>
                  <strong>사이즈:</strong> {selectedItem.size || "없음"}
                </p>
              </>
            )}

            <p>
              <strong>{isUploadedFile ? "업로드일:" : "제작일:"}</strong>{" "}
              {formatDateTime(selectedItem.createdAt || selectedItem.uploadedAt)}
            </p>

            {!isUploadedFile && (
              <>
                <p>
                  <strong>색상:</strong>{" "}
                  {selectedItem.colorsJson
                    ? parseColors(
                        selectedItem.colorsJson,
                        selectedItem.blendRatio
                      )
                    : "없음"}
                </p>

                <p>
                  <strong>메모 또는 요청사항:</strong>{" "}{selectedItem.note || "없음"}
                </p>
              </>
            )}
            </div>
            </div>
          </div>
        </div>
      )}

      {/* 의뢰 상세 모달 */}
      {isOrderModalOpen && selectedOrderItem && (
        <div className="modal-overlay" onClick={closeOrderModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeOrderModal}>&times;</span>
            <h2>{selectedOrderItem.title}</h2>
            <p><strong>작성자(고객):</strong> {selectedOrderItem.username || "없음"}</p>
            <p><strong>카테고리:</strong> {selectedOrderItem.categoryTags || "없음"}</p>
            <p><strong>스타일:</strong> {selectedOrderItem.style || "없음"}</p>
            <p><strong>예상 금액:</strong> {selectedOrderItem.amount || "없음"}</p>
            <p><strong>마감일:</strong> {selectedOrderItem.deadline || "없음"}</p>
            <p><strong>설명:</strong> {selectedOrderItem.description || "없음"}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyDesignsRequests;