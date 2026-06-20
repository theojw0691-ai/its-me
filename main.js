<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UniMarket - 대학생 중고 가구 거래 플랫폼 (DEMO)</title>
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
  <!-- Lucide Icons (CDN) -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <!-- Main CSS -->
  <link rel="stylesheet" href="./style.css">
</head>
<body>
  <div id="app" class="app-container">
    <!-- 네비게이션 바 -->
    <header class="main-header glass">
      <div class="header-container">
        <a href="#home" class="logo">
          <span class="logo-icon"><i data-lucide="sofa"></i></span>
          <span class="logo-text">Uni<span>Market</span> <small style="font-size: 11px; background: var(--primary-light); color: var(--primary); padding: 2px 6px; border-radius: 10px; margin-left: 5px; font-weight: 600;">DEMO</small></span>
        </a>
        
        <nav class="nav-menu">
          <a href="#home" class="nav-link active" id="nav-home">
            <i data-lucide="home"></i> 홈
          </a>
          <a href="#chats" class="nav-link" id="nav-chats">
            <i data-lucide="message-square"></i> 채팅방
            <span class="chat-badge" id="chat-count-badge" style="display: none;">0</span>
          </a>
          <a href="#write" class="btn btn-primary btn-icon" id="btn-header-write">
            <i data-lucide="plus-circle"></i> 글쓰기
          </a>
        </nav>

        <div class="auth-status-container">
          <span id="user-status-text" class="status-email">로그인이 필요합니다</span>
          <button id="btn-auth-action" class="btn btn-outline btn-sm">로그인</button>
        </div>
      </div>
    </header>

    <!-- 메인 뷰포트 (SPA 라우팅용) -->
    <main class="main-content">
      
      <!-- ================= HOME VIEW ================= -->
      <section id="view-home" class="app-view">
        <div class="hero-section">
          <h1>캠퍼스 내에서 안전하고 가벼운<br><span>중고 가구 직거래</span>를 경험해보세요</h1>
          <p>학교 인증 이메일을 보유한 대학생들끼리 신뢰할 수 있는 매너 거래를 진행합니다. (현재 모의 데모 모드로 작동 중입니다.)</p>
        </div>

        <div class="filter-layout">
          <!-- 왼쪽 필터 사이드바 -->
          <aside class="filter-sidebar glass">
            <div class="sidebar-header">
              <h3><i data-lucide="sliders-horizontal"></i> 상세 필터</h3>
              <button id="btn-reset-filters" class="btn-text">초기화</button>
            </div>

            <!-- 카테고리 필터 -->
            <div class="filter-group">
              <h4>카테고리</h4>
              <div class="category-options" id="category-filter-list">
                <label class="custom-checkbox">
                  <input type="checkbox" name="category" value="의자">
                  <span class="checkmark"></span>
                  의자
                </label>
                <label class="custom-checkbox">
                  <input type="checkbox" name="category" value="책상">
                  <span class="checkmark"></span>
                  책상
                </label>
                <label class="custom-checkbox">
                  <input type="checkbox" name="category" value="침대">
                  <span class="checkmark"></span>
                  침대
                </label>
                <label class="custom-checkbox">
                  <input type="checkbox" name="category" value="소파">
                  <span class="checkmark"></span>
                  소파
                </label>
                <label class="custom-checkbox">
                  <input type="checkbox" name="category" value="기타">
                  <span class="checkmark"></span>
                  기타
                </label>
              </div>
            </div>

            <!-- 가격대 필터 -->
            <div class="filter-group">
              <h4>가격 범위 설정</h4>
              <div class="price-inputs">
                <input type="number" id="filter-min-price" placeholder="최소 금액 (₩)" min="0">
                <span class="price-separator">~</span>
                <input type="number" id="filter-max-price" placeholder="최대 금액 (₩)" min="0">
              </div>
            </div>

            <!-- 정렬 필터 -->
            <div class="filter-group">
              <h4>정렬 조건</h4>
              <div class="sort-options">
                <label class="custom-radio">
                  <input type="radio" name="sortBy" value="latest" checked>
                  <span class="radiomark"></span>
                  최신 등록순
                </label>
                <label class="custom-radio">
                  <input type="radio" name="sortBy" value="price_asc">
                  <span class="radiomark"></span>
                  가격 낮은순
                </label>
                <label class="custom-radio">
                  <input type="radio" name="sortBy" value="price_desc">
                  <span class="radiomark"></span>
                  가격 높은순
                </label>
              </div>
            </div>

            <button id="btn-apply-filters" class="btn btn-primary w-100">필터 적용하기</button>
          </aside>

          <!-- 오른쪽 상품 그리드 리스트 -->
          <div class="products-container">
            <div class="products-header">
              <span class="results-count" id="results-count-text">검색 결과 0개</span>
            </div>

            <!-- 로딩 상태 -->
            <div id="products-loading" class="loading-state" style="display: none;">
              <div class="spinner"></div>
              <p>매물을 가져오는 중입니다...</p>
            </div>

            <!-- 상품 목록 그리드 -->
            <div class="products-grid" id="posts-grid-container">
              <!-- JS에서 동적 렌더링 -->
            </div>

            <!-- 상품 없음 상태 -->
            <div id="products-empty" class="empty-state" style="display: none;">
              <i data-lucide="package-open"></i>
              <p>조건에 부합하는 중고 가구 매물이 없습니다.</p>
              <button id="btn-clear-filters-empty" class="btn btn-outline btn-sm">필터 초기화</button>
            </div>
          </div>
        </div>
      </section>

      <!-- ================= AUTH VIEW (로그인 / 회원가입) ================= -->
      <section id="view-auth" class="app-view" style="display: none;">
        <div class="auth-card glass">
          <div class="auth-tabs">
            <button class="auth-tab active" id="tab-login">로그인</button>
            <button class="auth-tab" id="tab-register">이메일 인증 회원가입</button>
          </div>

          <!-- 로그인 폼 -->
          <form id="form-login" class="auth-form-panel">
            <h2>다시 오신 것을 환영합니다</h2>
            <p class="auth-subtitle">대학생 이메일 계정으로 안전하게 로그인하세요. <br><span style="color: var(--primary);">데모 체험 계정: seller@snu.ac.kr (비밀번호: password123)</span></p>
            
            <div class="input-group">
              <label for="login-email">이메일 주소</label>
              <div class="input-wrapper">
                <i data-lucide="mail"></i>
                <input type="email" id="login-email" placeholder="example@snu.ac.kr" required>
              </div>
            </div>

            <div class="input-group">
              <label for="login-password">비밀번호</label>
              <div class="input-wrapper">
                <i data-lucide="lock"></i>
                <input type="password" id="login-password" placeholder="••••••••" required>
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-100 btn-lg">로그인하기</button>
          </form>

          <!-- 회원가입 및 메일 인증 폼 -->
          <div id="panel-register" class="auth-form-panel" style="display: none;">
            <h2>학교 이메일 인증</h2>
            <p class="auth-subtitle">대학 소속 확인을 위해 메일 인증이 필수입니다. (@*.ac.kr)</p>

            <!-- 1단계: 이메일 입력 및 인증코드 발송 -->
            <div id="register-step-1">
              <div class="input-group">
                <label for="register-email">학교 이메일</label>
                <div class="input-row">
                  <div class="input-wrapper flex-grow">
                    <i data-lucide="graduation-cap"></i>
                    <input type="email" id="register-email" placeholder="student@snu.ac.kr" required>
                  </div>
                  <button type="button" id="btn-send-code" class="btn btn-primary">인증번호 받기</button>
                </div>
                <small class="helper-text">*.ac.kr 도메인 이메일만 가입을 지원합니다.</small>
              </div>
            </div>

            <!-- 2단계: 인증코드 검증 및 3분 타이머 -->
            <div id="register-step-2" style="display: none;">
              <div class="input-group">
                <label for="verification-code">인증코드 6자리 입력</label>
                <div class="input-row">
                  <div class="input-wrapper flex-grow code-input-wrapper">
                    <i data-lucide="key-round"></i>
                    <input type="text" id="verification-code" placeholder="6자리 숫자 입력" maxlength="6" required>
                    <span class="timer-badge" id="timer-text">03:00</span>
                  </div>
                  <button type="button" id="btn-verify-code" class="btn btn-success">인증하기</button>
                </div>
              </div>
              <button type="button" id="btn-resend-code" class="btn-text btn-resend">인증번호 재전송</button>

              <!-- 가상 메일함 시뮬레이터 (사용자 편의성 제고) -->
              <div class="mock-mailbox-alert glass" id="mock-mailbox" style="display: none; margin-top: 20px;">
                <div class="mailbox-header">
                  <span><i data-lucide="inbox"></i> 임시 메일 수신 알림 (테스트용)</span>
                  <button class="btn-close-box" id="btn-close-mailbox">×</button>
                </div>
                <div class="mailbox-body">
                  <p>이메일 발송 완료! [받는사람] <strong id="mock-mail-to"></strong></p>
                  <p>전송된 6자리 인증 코드: <strong class="mock-code" id="mock-mail-code">000000</strong></p>
                  <span class="subtext">실제 메일 발급 과정을 모사한 디버그 도구입니다.</span>
                </div>
              </div>
            </div>

            <!-- 3단계: 비밀번호 입력 및 가입 완료 -->
            <form id="register-step-3" style="display: none;">
              <div class="input-group">
                <label for="register-password">비밀번호 설정</label>
                <div class="input-wrapper">
                  <i data-lucide="lock"></i>
                  <input type="password" id="register-password" placeholder="최소 6자리 이상" minlength="6" required>
                </div>
              </div>
              <div class="input-group">
                <label for="register-password-confirm">비밀번호 확인</label>
                <div class="input-wrapper">
                  <i data-lucide="check-circle-2"></i>
                  <input type="password" id="register-password-confirm" placeholder="동일하게 한 번 더 입력" required>
                </div>
              </div>
              <button type="submit" class="btn btn-success w-100 btn-lg">회원가입 완료하기</button>
            </form>
          </div>
        </div>
      </section>

      <!-- ================= POST DETAIL VIEW (상세조회) ================= -->
      <section id="view-post-detail" class="app-view" style="display: none;">
        <div class="detail-container">
          <button id="btn-detail-back" class="btn btn-outline btn-icon-only back-btn">
            <i data-lucide="arrow-left"></i>
          </button>
          
          <div class="detail-layout">
            <!-- 상세 이미지 -->
            <div class="detail-image-wrapper glass">
              <img id="detail-image" src="" alt="가구 이미지">
            </div>

            <!-- 상세 정보 설명 -->
            <div class="detail-info glass">
              <div class="info-header">
                <span class="category-badge" id="detail-category">카테고리</span>
                <span class="post-date" id="detail-date">작성일시</span>
              </div>

              <h1 id="detail-title">게시글 제목</h1>
              
              <div class="price-row">
                <span class="price-label">희망 양도가</span>
                <h2 class="price-value" id="detail-price">₩0</h2>
              </div>

              <div class="seller-box">
                <div class="seller-avatar">
                  <i data-lucide="user"></i>
                </div>
                <div class="seller-meta">
                  <span class="seller-title">인증된 판매자</span>
                  <strong class="seller-email" id="detail-seller">seller@snu.ac.kr</strong>
                </div>
              </div>

              <hr class="divider">

              <div class="content-box">
                <h3>상품 설명</h3>
                <p id="detail-content">상품의 상세 정보가 여기에 표시됩니다.</p>
              </div>

              <button id="btn-chat-with-seller" class="btn btn-primary btn-lg w-100 btn-icon-text">
                <i data-lucide="message-circle"></i> 판매자와 채팅하기
              </button>
              <button id="btn-delete-post" class="btn btn-outline btn-lg w-100 btn-icon-text" style="display:none; margin-top: 12px; border-color: var(--danger); color: var(--danger);">
                <i data-lucide="trash-2"></i> 내 게시글 삭제하기
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- ================= WRITE VIEW (글쓰기) ================= -->
      <section id="view-write" class="app-view" style="display: none;">
        <div class="write-card glass">
          <h2>🛋 중고 가구 양도 글쓰기</h2>
          <p class="write-subtitle">양도할 가구의 상세한 내용과 사진을 공유해 주세요.</p>
          
          <form id="form-write">
            <div class="input-group">
              <label for="write-title">게시글 제목</label>
              <div class="input-wrapper">
                <input type="text" id="write-title" placeholder="물품명을 포함하여 간결하게 입력해 주세요" required>
              </div>
            </div>

            <div class="form-row">
              <div class="input-group">
                <label for="write-category">가구 카테고리</label>
                <select id="write-category" class="custom-select" required>
                  <option value="" disabled selected>선택해 주세요</option>
                  <option value="의자">의자</option>
                  <option value="책상">책상</option>
                  <option value="침대">침대</option>
                  <option value="소파">소파</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div class="input-group">
                <label for="write-price">희망 가격 (₩)</label>
                <div class="input-wrapper">
                  <input type="number" id="write-price" placeholder="무료 나눔은 0 입력" min="0" required>
                </div>
              </div>
            </div>

            <!-- 이미지 드래그앤드롭 업로드 영역 -->
            <div class="input-group">
              <label>가구 사진 첨부 (최대 1장)</label>
              <div class="image-upload-zone" id="image-upload-zone">
                <input type="file" id="write-image-file" accept="image/*" style="display: none;">
                <div class="upload-zone-content" id="upload-zone-prompt">
                  <i data-lucide="image-plus" class="upload-icon"></i>
                  <p class="upload-text">사진을 이곳에 드래그하거나 클릭하여 업로드하세요</p>
                  <span class="upload-subtext">JPEG, PNG, WEBP (최대 10MB)</span>
                </div>
                <div class="image-preview-container" id="image-preview-container" style="display: none;">
                  <img id="image-preview" src="" alt="업로드 이미지 미리보기">
                  <button type="button" class="btn-remove-preview" id="btn-remove-image">
                    <i data-lucide="x"></i>
                  </button>
                </div>
              </div>
            </div>

            <div class="input-group">
              <label for="write-content">상품 설명 및 거래 방법</label>
              <textarea id="write-content" rows="6" placeholder="구입 시기, 사용 상태, 눈에 띄는 하자 여부 및 기숙사/학과 건물 등 거래 장소를 상세히 작성하면 판매 확률이 높아집니다." required></textarea>
            </div>

            <div class="write-actions">
              <button type="button" id="btn-write-cancel" class="btn btn-outline">취소</button>
              <button type="submit" class="btn btn-primary btn-icon-text">
                <i data-lucide="send"></i> 가구 등록하기
              </button>
            </div>
          </form>
        </div>
      </section>

      <!-- ================= CHATS VIEW (채팅방 목록 및 1:1 채팅방) ================= -->
      <section id="view-chats" class="app-view" style="display: none;">
        <div class="chat-layout">
          
          <!-- 왼쪽: 채팅방 목록 -->
          <div class="chat-sidebar glass">
            <div class="sidebar-title">
              <h3><i data-lucide="message-square"></i> 내 채팅 목록</h3>
            </div>
            
            <div class="chat-rooms-list" id="chat-rooms-list-container">
              <!-- JS에서 동적 로드 -->
            </div>
            
            <div class="chat-rooms-empty" id="chat-rooms-empty-state" style="display: none;">
              <i data-lucide="messages-square"></i>
              <p>활성화된 대화방이 없습니다.</p>
            </div>
          </div>

          <!-- 오른쪽: 1:1 실시간 대화방 -->
          <div class="chat-main glass" id="chat-main-area">
            
            <!-- 방이 선택되지 않았을 때 -->
            <div class="chat-no-selection" id="chat-unselected-state">
              <div class="no-selection-content">
                <i data-lucide="message-square-dashed"></i>
                <h2>실시간 거래 채팅</h2>
                <p>왼쪽 목록에서 채팅방을 선택하거나,<br>가구 매물 상세에서 판매자와 채팅을 시작하세요. <br><span style="color: var(--primary);">데모 모드에서는 상대방 AI 챗봇이 1.5초 후에 실시간으로 응답합니다!</span></p>
              </div>
            </div>

            <!-- 활성화된 채팅방 -->
            <div class="chat-active-room" id="chat-selected-state" style="display: none;">
              <!-- 채팅방 헤더 (거래 물건 정보 표시) -->
              <div class="chat-room-header">
                <div class="partner-info">
                  <span class="status-indicator online"></span>
                  <strong class="partner-email-text" id="chat-partner-email">partner@snu.ac.kr</strong>
                </div>
                
                <div class="chat-post-card" id="chat-item-banner">
                  <img id="chat-item-image" src="" alt="가구">
                  <div class="chat-post-meta">
                    <span id="chat-item-title" class="title">의자 팝니다</span>
                    <span id="chat-item-price" class="price">₩0</span>
                  </div>
                  <button id="btn-chat-item-link" class="btn btn-xs btn-outline">상세보기</button>
                </div>
              </div>

              <!-- 메시지 목록 영역 -->
              <div class="chat-messages-container" id="chat-messages-scroller">
                <!-- JS에서 동적 렌더링 -->
              </div>

              <!-- 메시지 입력창 -->
              <form id="form-chat-send" class="chat-input-bar">
                <input type="text" id="chat-message-input" placeholder="메시지를 입력해 주세요..." required autocomplete="off">
                <button type="submit" class="btn btn-primary btn-send">
                  <i data-lucide="send"></i>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  </div>

  <!-- Toast 알림 (메시지 통보 등) -->
  <div id="toast-container" class="toast-container"></div>

  <!-- 메인 스크립트 연결 (Standalone 버전) -->
  <script src="./main.js"></script>
</body>
</html>
