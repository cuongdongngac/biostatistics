import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'Biostatistics — Sách Song ngữ Anh–Việt',
  description: 'Biostatistics: A Foundation for Analysis in the Health Sciences — Wayne W. Daniel (song ngữ)',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0d7a5f' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Biostatistics' }],
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    [
      'script',
      {},
      `(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();`,
    ],
  ],

  markdown: {
    math: true,
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    siteTitle: 'Biostatistics',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm nội dung sách',
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'Chọn',
              navigateText: 'Di chuyển',
              closeText: 'Đóng',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: 'Trong trang này',
    },

    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },

    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    sidebar: {
      '/ch01/': [
        {
          text: bi('Chương 1 · Giới thiệu thống kê sinh học', 'Chapter 1 · Introduction to Biostatistics'),
          items: [
            { text: bi('Giới thiệu & khái niệm cơ bản', 'Intro & basic concepts'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc' },
          ],
        },
      ],
      '/ch04/': [
      {
        text: bi('Chương 4 · Phân phối xác suất', 'Chapter 4 · Probability Distributions'),
        items: [
          { text: bi('Phân phối xác suất', 'Probability distributions'), link: '/ch04/phan-phoi-xac-suat' },
        ],
      },
    ],
    '/ch05/': [
      {
        text: bi('Chương 5 · Phân phối chọn mẫu', 'Chapter 5 · Sampling Distributions'),
        items: [
          { text: bi('Phân phối mẫu', 'Sampling distributions'), link: '/ch05/phan-phoi-mau' },
          { text: bi('Tỷ lệ & tóm tắt', 'Proportions & summary'), link: '/ch05/phan-phoi-ty-le-va-tom-tat' },
        ],
      },
    ],
    '/ch06/': [
      {
        text: bi('Chương 6 · Ước lượng', 'Chapter 6 · Estimation'),
        items: [
          { text: bi('Ước lượng', 'Estimation'), link: '/ch06/uoc-luong' },
        ],
      },
    ],
    '/ch07/': [
      {
        text: bi('Chương 7 · Kiểm định giả thuyết', 'Chapter 7 · Hypothesis Testing'),
        items: [
          { text: bi('Kiểm định giả thuyết (1)', 'Hypothesis testing (1)'), link: '/ch07/kiem-dinh-gia-thuyet' },
          { text: bi('Kiểm định giả thuyết (2)', 'Hypothesis testing (2)'), link: '/ch07/kiem-dinh-gia-thuyet-2' },
        ],
      },
    ],
    '/ch08/': [
      {
        text: bi('Chương 8 · Phân tích phương sai', 'Chapter 8 · Analysis of Variance'),
        items: [
          { text: bi('Phân tích phương sai', 'Analysis of variance'), link: '/ch08/phan-tich-phuong-sai' },
        ],
      },
    ],
    '/ch09/': [
      {
        text: bi('Chương 9 · Hồi quy tuyến tính', 'Chapter 9 · Linear Regression'),
        items: [
          { text: bi('Hồi quy tuyến tính', 'Linear regression'), link: '/ch09/hoi-quy-tuyen-tinh' },
          { text: bi('Hệ số tương quan', 'Correlation'), link: '/ch09/he-so-tuong-quan' },
        ],
      },
    ],
    '/ch10/': [
      {
        text: bi('Chương 10 · Hồi quy bội', 'Chapter 10 · Multiple Regression'),
        items: [
          { text: bi('Hồi quy bội', 'Multiple regression'), link: '/ch10/hoi-quy-boi' },
          { text: bi('Tương quan bội & tóm tắt', 'Multiple correlation & summary'), link: '/ch10/tuong-quan-boi-tom-tat' },
        ],
      },
    ],
    '/ch11/': [
      {
        text: bi('Chương 11 · Kỹ thuật hồi quy bổ sung', 'Chapter 11 · Additional Regression Techniques'),
        items: [
          { text: bi('Hồi quy mở rộng', 'Extended regression'), link: '/ch11/hoi-quy-mo-rong' },
          { text: bi('Hồi quy logistic', 'Logistic regression'), link: '/ch11/hoi-quy-logistic' },
        ],
      },
    ],
    '/ch12/': [
      {
        text: bi('Chương 12 · Chi-square & tần số', 'Chapter 12 · Chi-Square & Frequencies'),
        items: [
          { text: bi('Kiểm định chi-bình phương', 'Chi-square tests'), link: '/ch12/kiem-dinh-chi-binh-phuong' },
          { text: bi('Đồng nhất, nguy cơ, sống còn', 'Homogeneity, risk, survival'), link: '/ch12/dong-nhat-nguy-co-song-con' },
        ],
      },
    ],
    '/ch13/': [
      {
        text: bi('Chương 13 · Phi tham số', 'Chapter 13 · Nonparametric'),
        items: [
          { text: bi('Phi tham số (1)', 'Nonparametric (1)'), link: '/ch13/thong-ke-phi-tham-so' },
          { text: bi('Phi tham số (2)', 'Nonparametric (2)'), link: '/ch13/thong-ke-phi-tham-so-tiep' },
        ],
      },
    ],
    '/ch14/': [
      {
        text: bi('Chương 14 · Thống kê sinh tử', 'Chapter 14 · Vital Statistics'),
        items: [
          { text: bi('Thống kê sinh tử', 'Vital statistics'), link: '/ch14/thong-ke-sinh-tu' },
        ],
      },
    ],
    '/ch03/': [
      {
        text: bi('Chương 3 · Xác suất cơ bản', 'Chapter 3 · Basic Probability'),
        items: [
          { text: bi('Khái niệm & định lý Bayes', 'Concepts & Bayes'), link: '/ch03/xac-suat-co-ban' },
        ],
      },
    ],
    '/ch02/': [
        {
          text: bi('Chương 2 · Thống kê mô tả', 'Chapter 2 · Descriptive Statistics'),
          items: [
            { text: bi('Mở đầu & mảng đã sắp xếp', 'Intro & ordered array'), link: '/ch02/mo-dau-thong-ke-mo-ta' },
          { text: bi('Số đo mô tả', 'Descriptive measures'), link: '/ch02/do-luong-mo-ta' },
          ],
        },
      ],
    },
  },
});
