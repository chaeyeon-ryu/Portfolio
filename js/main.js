document.addEventListener('DOMContentLoaded', () => {

  /* ───────── 상단 메뉴 스크롤 표시 ───────── */
  const menu = document.querySelector('.top-menu');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) menu.classList.add('show');
    else menu.classList.remove('show');
  });

  /* ───────── 부드러운 스크롤 ───────── */
  document.querySelectorAll('.menu-item, .top-menu-item').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (!id || !id.startsWith('#')) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /*  그래픽 슬라이더  */
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  const slideImage = document.querySelector('.slide-image');
  const detailLink = document.querySelector('.detail-link');

  const slides = [
    { image: './images/detail_page1.jpg', detailImages: ['./images/detail_page1_process.jpg'] },
    { image: './images/detail_page2.jpg', detailImages: ['./images/detail_page2_process.jpg'] },
    { image: './images/card_news1.jpg' },
    { image: './images/card_news2.jpg' },
    { image: './images/card_news3.jpg' },
    { image: './images/card_news4.jpg' },
    { image: './images/event_banner1.jpg' },
    { image: './images/promotion_banner.jpg' },
    { image: './images/event_banner2.jpg' },
    { image: './images/poster.jpg' }
  ];

  let currentSlide = 0;

  function updateSlide() {
    slideImage.src = slides[currentSlide].image;
    detailLink.style.display = slides[currentSlide].detailImages ? 'block' : 'none';
  }

  prevBtn.onclick = () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
  };

  nextBtn.onclick = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
  };
  
  slideImage.addEventListener('click', () => {
  if (!slideImage.src) return;

  const modal = document.createElement('div');
  modal.className = 'image-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close">&times;</span>
      <img src="${slideImage.src}">
    </div>
  `;
  document.body.appendChild(modal);
});

  updateSlide();

  /*  상세 과정 모달 */
  document.addEventListener('click', e => {
    const link = e.target.closest('.detail-link');
    if (!link) return;
    e.preventDefault();

    const slide = slides[currentSlide];
    if (!slide.detailImages) return;

    const modal = document.createElement('div');
    modal.className = 'detail-modal';
    modal.innerHTML = `
      <div class="detail-modal-content">
        <span class="modal-close">&times;</span>
        <div class="detail-images-container">
          ${slide.detailImages.map(img => `<img src="${img}">`).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  });

  document.addEventListener('click', e => {
  if (
    e.target.classList.contains('modal-close') ||
    e.target.classList.contains('image-modal')
  ) {
    document.querySelector('.image-modal')?.remove();
    document.querySelector('.detail-modal')?.remove();
  }
});

  /* Web 프로젝트 전환 */
  const projectBtns = document.querySelectorAll('.project-btn');
  const projectDetails = document.querySelector('.project-details');
  const monitorImg = document.querySelector('.monitor-view img');

  const projects = {
    vuddy: {
      title: 'Web: ReDesign {Vuddy}',
      overview: '크리에이터와 팬과의 연결 공간인 버디의 사이트를 리디자인을 진행하였습니다.',
      description: '웹 환경에 맞게 정보 구조를 재정비하고, 웹 접근성과 사용성을 중심으로 개선하였습니다.',
      period: '2주',
      pages: '메인, 크리에이터-버츄얼, 크리에이터 상점, 로그인',
      icon: './images/program-icon1.png',
      pdf: './pdf/process-vuddy.pdf',
      monitor: './images/monitor-frame.png'
    },
    okura: {
      title: 'Web: ReDesign {The Okura Tokyo Hotel}',
      overview: '한국 사용자 접근성 개선을 위한 리디자인입니다.',
      description: '브랜드 아이덴티티를 유지하며 정보 구조를 재정비하였습니다.',
      period: '2주',
      pages: '메인, 객실, 로그인',
      icon: './images/program-icon2.png',
      pdf: './pdf/process-okura.pdf',
      monitor: './images/monitor-frame2.png'
    },
    canmake: {
      title: 'Mobile App: Design {CANMAKE}',
      overview: 'CANMAKE 앱의 한국 사용자 접근성 개선 리디자인입니다.',
      description: '귀엽고 산뜻한 브랜드 이미지를 유지하며 탐색 구조를 개선했습니다.',
      period: '4일',
      pages: '',
      icon: './images/program-icon3.png',
      pdf: './pdf/process-canmake.pdf',
      monitor: './images/monitor-frame3.png'
    }
  };

  projectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projectBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const p = projects[btn.dataset.project];
      if (!p) return;

      let pageLinks = '';

      if (btn.dataset.project === 'canmake') {
        pageLinks = `
          <li><a href="#" class="page-link process-link">작업 과정</a></li>
        `;
      }

      if (btn.dataset.project === 'vuddy') {
        pageLinks = `
          <li><a href="#" class="page-link process-link">작업 과정</a></li>
          <li><a href="./vuddy project/index.html" class="page-link" target="_blank" rel="noopener noreferrer">메인 페이지</a></li>
          <li><a href="./vuddy project/virtual.html" class="page-link" target="_blank" rel="noopener noreferrer">서브 페이지</a></li>
          <li><a href="./vuddy project/mypage.html" class="page-link" target="_blank" rel="noopener noreferrer">로그인 페이지</a></li>
        `;
      }

      if (btn.dataset.project === 'okura') {
        pageLinks = `
          <li><a href="#" class="page-link process-link">작업 과정</a></li>
          <li><a href="./The Okura Tokyo project/index.html" class="page-link" target="_blank" rel="noopener noreferrer">메인 페이지</a></li>
          <li><a href="./The Okura Tokyo project/parlor.html" class="page-link" target="_blank" rel="noopener noreferrer">객실 페이지</a></li>
          <li><a href="./The Okura Tokyo project/mypage.html" class="page-link" target="_blank" rel="noopener noreferrer">로그인 페이지</a></li>
        `;
      }


      projectDetails.innerHTML = `
        <div class="detail-section">
          <h4>${p.title}</h4>
          <p class="overview-text">Over View</p>
          <p class="description">${p.overview}<br>${p.description}</p>
        </div>
        <div class="detail-section">
          <p><strong>제작기간</strong> ${p.period}</p>
          ${p.pages ? `<p><strong>Site Page</strong> ${p.pages}</p>` : ''}
          <p><strong>Program</strong> <span class="program-icons"><img src="${p.icon}"></span></p>
        </div>
        <div class="page-links"><ul>${pageLinks}</ul></div>
      `;

      monitorImg.src = p.monitor;
    });
  });

  document.addEventListener('click', e => {
    const link = e.target.closest('.process-link');
    if (!link) return;
    e.preventDefault();

    const active = document.querySelector('.project-btn.active');
    if (!active) return;

    const pdf = projects[active.dataset.project]?.pdf;
    if (pdf) window.open(pdf, '_blank');
  });

  document.addEventListener('click', e => {
  const email = e.target.closest('.copy-email');
  if (!email) return;

  const text = email.dataset.copy || email.textContent;

  navigator.clipboard.writeText(text).then(() => {
    const original = email.textContent;
    email.textContent = '복사 완료!';
    email.classList.add('copied');

    setTimeout(() => {
      email.textContent = original;
      email.classList.remove('copied');
    }, 1200);
  });
});

/* ───── 모바일 스와이프 슬라이드 (Graphic) ───── */

let touchStartX = 0;
let touchEndX = 0;

const graphicView = document.querySelector('.graphic-view');

graphicView.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
});

graphicView.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) < 40) return; // 살짝 스치면 무시

  if (diff > 0) {
    // 왼쪽으로 스와이프 → 다음
    currentSlide = (currentSlide + 1) % slides.length;
  } else {
    // 오른쪽으로 스와이프 → 이전
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  }

  updateSlide();
}
/* ───── 슬라이더 점 인디케이터 ───── */

const dotsContainer = document.querySelector('.slider-dots');

slides.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.className = 'slider-dot';
  if (i === currentSlide) dot.classList.add('active');

  dot.addEventListener('click', () => {
    currentSlide = i;
    updateSlide();
    updateDots();
  });

  dotsContainer.appendChild(dot);
});

function updateDots() {
  document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

/* updateSlide 안에 updateDots 호출 추가 */
const originalUpdateSlide = updateSlide;
updateSlide = function () {
  originalUpdateSlide();
  updateDots();
};

document.querySelectorAll('.has-sub > a').forEach(subLink => {
  subLink.addEventListener('click', e => {
    // 화면 너비 1024px 이하(모바일+태블릿)
    if (window.innerWidth <= 1100) {
      e.preventDefault(); // 사이트 이동 방지

      const parent = subLink.parentElement;

      // 클릭한 메뉴가 이미 열려있으면 닫기
      const isActive = parent.classList.contains('active');

      // 모든 메뉴 닫기
      document.querySelectorAll('.has-sub').forEach(el => el.classList.remove('active'));

      // 기존에 열려있지 않았다면 토글해서 열기
      if (!isActive) parent.classList.add('active');
    }
  });
});

document.querySelector('.back-to-top').addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

});
