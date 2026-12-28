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
          collapsed: false,
          items: [
            {
              text: bi('Giới thiệu thống kê sinh học', 'Introduction to biostatistics'),
              link: '/ch01/gioi-thieu-thong-ke-sinh-hoc',
              collapsed: false,
              items: [
                { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#tong-quan-chuong' },
                { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#muc-tieu-hoc-tap' },
                { text: bi('1.1 Giới thiệu', '1.1 Introduction'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#gioi-thieu' },
                { text: bi('1.2 Một số khái niệm cơ bản', '1.2 Some Basic Concepts'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#mot-so-khai-niem-co-ban' },
                { text: bi('1.3 Phép đo và các thang đo', '1.3 Measurement and Measurement Scales'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#phep-do-va-thang-do' },
                { text: bi('1.4 Chọn mẫu và suy luận thống kê', '1.4 Sampling and Statistical Inference'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#chon-mau-va-suy-luan' },
                { text: bi('1.5 Phương pháp khoa học và thiết kế thí nghiệm', '1.5 Scientific Method and Experiments'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#phuong-phap-khoa-hoc' },
                { text: bi('1.6 Máy tính và phân tích thống kê sinh học', '1.6 Computers and Biostatistical Analysis'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#may-tinh-va-phan-tich' },
                { text: bi('1.7 Tóm tắt', '1.7 Summary'), link: '/ch01/gioi-thieu-thong-ke-sinh-hoc#tom-tat' },
              ],
            },
          ],
        },
      ],
      '/ch04/': [
      {
        text: bi('Chương 4 · Phân phối xác suất', 'Chapter 4 · Probability Distributions'),
        collapsed: false,
        items: [
          {
            text: bi('Phân phối xác suất', 'Probability distributions'),
            link: '/ch04/phan-phoi-xac-suat',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch04/phan-phoi-xac-suat#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch04/phan-phoi-xac-suat#muc-tieu-hoc-tap' },
              { text: bi('4.1 Giới thiệu', '4.1 Introduction'), link: '/ch04/phan-phoi-xac-suat#gioi-thieu' },
              { text: bi('4.2 Phân phối của biến rời rạc', '4.2 Distributions of Discrete Variables'), link: '/ch04/phan-phoi-xac-suat#bien-roi-rac' },
              { text: bi('4.3 Phân phối nhị thức', '4.3 The Binomial Distribution'), link: '/ch04/phan-phoi-xac-suat#phan-phoi-nhi-thuc' },
              { text: bi('4.4 Phân phối Poisson', '4.4 The Poisson Distribution'), link: '/ch04/phan-phoi-xac-suat#phan-phoi-poisson' },
              { text: bi('4.5 Phân phối xác suất liên tục', '4.5 Continuous Probability Distributions'), link: '/ch04/phan-phoi-xac-suat#lien-tuc' },
              { text: bi('4.6 Phân phối chuẩn', '4.6 The Normal Distribution'), link: '/ch04/phan-phoi-xac-suat#phan-phoi-chuan' },
              { text: bi('4.7 Ứng dụng phân phối chuẩn', '4.7 Normal Distribution Applications'), link: '/ch04/phan-phoi-xac-suat#ung-dung-chuan' },
              { text: bi('4.8 Tóm tắt', '4.8 Summary'), link: '/ch04/phan-phoi-xac-suat#tom-tat' },
            ],
          },
        ],
      },
    ],
    '/ch05/': [
      {
        text: bi('Chương 5 · Phân phối chọn mẫu', 'Chapter 5 · Sampling Distributions'),
        collapsed: false,
        items: [
          {
            text: bi('Phân phối mẫu', 'Sampling distributions'),
            link: '/ch05/phan-phoi-mau',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch05/phan-phoi-mau#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch05/phan-phoi-mau#muc-tieu-hoc-tap' },
              { text: bi('5.1 Giới thiệu', '5.1 Introduction'), link: '/ch05/phan-phoi-mau#gioi-thieu' },
              { text: bi('5.2 Phân phối chọn mẫu', '5.2 Sampling Distributions'), link: '/ch05/phan-phoi-mau#phan-phoi-chon-mau' },
              { text: bi('5.3 Phân phối của số trung bình mẫu', '5.3 Distribution of the Sample Mean'), link: '/ch05/phan-phoi-mau#phan-phoi-trung-binh-mau' },
              { text: bi('Định lý giới hạn trung tâm', 'Central Limit Theorem'), link: '/ch05/phan-phoi-mau#dinh-ly-gioi-han-trung-tam' },
              { text: bi('5.4 Hiệu hai số trung bình mẫu', '5.4 Difference Between Two Sample Means'), link: '/ch05/phan-phoi-mau#hieu-hai-trung-binh' },
              { text: bi('Bài tập 5.3–5.4 (trích)', 'Exercises 5.3–5.4'), link: '/ch05/phan-phoi-mau#bai-tap-5-3-5-4' },
            ],
          },
          {
            text: bi('Tỷ lệ & tóm tắt', 'Proportions & summary'),
            link: '/ch05/phan-phoi-ty-le-va-tom-tat',
            collapsed: false,
            items: [
              { text: bi('5.5 Phân phối của tỷ lệ mẫu', '5.5 Distribution of the Sample Proportion'), link: '/ch05/phan-phoi-ty-le-va-tom-tat#phan-phoi-ty-le-mau' },
              { text: bi('5.6 Hiệu hai tỷ lệ mẫu', '5.6 Difference Between Two Sample Proportions'), link: '/ch05/phan-phoi-ty-le-va-tom-tat#hieu-hai-ty-le' },
              { text: bi('5.7 Tóm tắt', '5.7 Summary'), link: '/ch05/phan-phoi-ty-le-va-tom-tat#tom-tat-chuong' },
              { text: bi('Bài tập 5.5–5.6 và Ôn tập (trích)', 'Exercises 5.5–5.6 and Review'), link: '/ch05/phan-phoi-ty-le-va-tom-tat#bai-tap-5-5-5-6' },
            ],
          },
        ],
      },
    ],
    '/ch06/': [
      {
        text: bi('Chương 6 · Ước lượng', 'Chapter 6 · Estimation'),
        collapsed: false,
        items: [
          {
            text: bi('Ước lượng', 'Estimation'),
            link: '/ch06/uoc-luong',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch06/uoc-luong#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch06/uoc-luong#muc-tieu-hoc-tap' },
              { text: bi('6.1 Giới thiệu', '6.1 Introduction'), link: '/ch06/uoc-luong#gioi-thieu-6-1' },
              { text: bi('6.2 Khoảng tin cậy cho trung bình một quần thể', '6.2 CI for a Population Mean'), link: '/ch06/uoc-luong#khoang-tin-cay-trung-binh-6-2' },
              { text: bi('6.3 Phân phối t', '6.3 The t Distribution'), link: '/ch06/uoc-luong#phan-phoi-t-6-3' },
              { text: bi('6.4 Khoảng tin cậy cho hiệu hai trung bình', '6.4 CI for Difference Between Two Means'), link: '/ch06/uoc-luong#hieu-hai-trung-binh-6-4' },
              { text: bi('6.5 Khoảng tin cậy cho tỷ lệ một quần thể', '6.5 CI for a Population Proportion'), link: '/ch06/uoc-luong#ty-le-mot-quan-the-6-5' },
              { text: bi('6.6 Khoảng tin cậy cho hiệu hai tỷ lệ', '6.6 CI for Difference Between Two Proportions'), link: '/ch06/uoc-luong#hieu-hai-ty-le-6-6' },
              { text: bi('6.7 Cỡ mẫu để ước lượng số trung bình', '6.7 Sample Size for Estimating Means'), link: '/ch06/uoc-luong#co-mau-trung-binh-6-7' },
              { text: bi('6.8 Cỡ mẫu để ước lượng tỷ lệ', '6.8 Sample Size for Estimating Proportions'), link: '/ch06/uoc-luong#co-mau-ty-le-6-8' },
              { text: bi('6.9 Khoảng tin cậy cho phương sai', '6.9 CI for the Variance'), link: '/ch06/uoc-luong#phuong-sai-6-9' },
              { text: bi('6.10 Khoảng tin cậy cho tỷ số hai phương sai', '6.10 CI for the Ratio of Two Variances'), link: '/ch06/uoc-luong#ty-so-phuong-sai-6-10' },
              { text: bi('6.11 Tóm tắt', '6.11 Summary'), link: '/ch06/uoc-luong#tom-tat-6-11' },
            ],
          },
        ],
      },
    ],
    '/ch07/': [
      {
        text: bi('Chương 7 · Kiểm định giả thuyết', 'Chapter 7 · Hypothesis Testing'),
        collapsed: false,
        items: [
          {
            text: bi('Trung bình & so sánh cặp (7.1–7.4)', 'Means & paired comparisons (7.1–7.4)'),
            link: '/ch07/kiem-dinh-gia-thuyet',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch07/kiem-dinh-gia-thuyet#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch07/kiem-dinh-gia-thuyet#muc-tieu-hoc-tap' },
              { text: bi('7.1 Giới thiệu', '7.1 Introduction'), link: '/ch07/kiem-dinh-gia-thuyet#gioi-thieu' },
              { text: bi('7.2 Trung bình một quần thể', '7.2 A Single Population Mean'), link: '/ch07/kiem-dinh-gia-thuyet#mot-trung-binh' },
              { text: bi('7.3 Hiệu hai trung bình quần thể', '7.3 Difference Between Two Population Means'), link: '/ch07/kiem-dinh-gia-thuyet#hieu-hai-trung-binh' },
              { text: bi('7.4 So sánh cặp', '7.4 Paired Comparisons'), link: '/ch07/kiem-dinh-gia-thuyet#so-sanh-cap' },
            ],
          },
          {
            text: bi('Tỷ lệ, phương sai & lực kiểm định (7.5–7.11)', 'Proportions, variances & power (7.5–7.11)'),
            link: '/ch07/kiem-dinh-gia-thuyet-2',
            collapsed: false,
            items: [
              { text: bi('7.5 Tỷ lệ một quần thể', '7.5 A Single Population Proportion'), link: '/ch07/kiem-dinh-gia-thuyet-2#ty-le-mot-quan-the' },
              { text: bi('7.6 Hiệu hai tỷ lệ quần thể', '7.6 Difference Between Two Population Proportions'), link: '/ch07/kiem-dinh-gia-thuyet-2#hieu-hai-ty-le' },
              { text: bi('7.7 Phương sai một quần thể', '7.7 A Single Population Variance'), link: '/ch07/kiem-dinh-gia-thuyet-2#phuong-sai-mot-quan-the' },
              { text: bi('7.8 Tỷ số hai phương sai quần thể', '7.8 Ratio of Two Population Variances'), link: '/ch07/kiem-dinh-gia-thuyet-2#ty-so-hai-phuong-sai' },
              { text: bi('7.9 Sai lầm loại II và lực kiểm định', '7.9 Type II Error and Power'), link: '/ch07/kiem-dinh-gia-thuyet-2#sai-lam-loai-ii-va-luc-kiem-dinh' },
              { text: bi('7.10 Cỡ mẫu để kiểm soát sai lầm loại II', '7.10 Sample Size to Control Type II Errors'), link: '/ch07/kiem-dinh-gia-thuyet-2#co-mau-kiem-soat-sai-lam-loai-ii' },
              { text: bi('7.11 Tóm tắt chương', '7.11 Chapter Summary'), link: '/ch07/kiem-dinh-gia-thuyet-2#tom-tat-chuong' },
              { text: bi('Ghi chú phạm vi', 'Coverage Note'), link: '/ch07/kiem-dinh-gia-thuyet-2#pham-vi-bao-phu' },
            ],
          },
        ],
      },
    ],
    '/ch08/': [
      {
        text: bi('Chương 8 · Phân tích phương sai', 'Chapter 8 · Analysis of Variance'),
        collapsed: false,
        items: [
          {
            text: bi('Phân tích phương sai (ANOVA)', 'Analysis of variance (ANOVA)'),
            link: '/ch08/phan-tich-phuong-sai',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch08/phan-tich-phuong-sai#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch08/phan-tich-phuong-sai#muc-tieu-hoc-tap' },
              { text: bi('8.1 Giới thiệu', '8.1 Introduction'), link: '/ch08/phan-tich-phuong-sai#gioi-thieu' },
              { text: bi('8.2 Thiết kế hoàn toàn ngẫu nhiên', '8.2 Completely Randomized Design'), link: '/ch08/phan-tich-phuong-sai#thiet-ke-hoan-toan-ngau-nhien' },
              { text: bi('8.3 Thiết kế khối đầy đủ ngẫu nhiên', '8.3 Randomized Complete Block Design'), link: '/ch08/phan-tich-phuong-sai#khoi-day-du-ngau-nhien' },
              { text: bi('8.4 Thiết kế đo lặp lại', '8.4 Repeated Measures Design'), link: '/ch08/phan-tich-phuong-sai#do-lap-lai' },
              { text: bi('8.5 Thí nghiệm giai thừa', '8.5 Factorial Experiment'), link: '/ch08/phan-tich-phuong-sai#thi-nghiem-giai-thua' },
              { text: bi('8.6 Tóm tắt', '8.6 Summary'), link: '/ch08/phan-tich-phuong-sai#tom-tat' },
            ],
          },
        ],
      },
    ],
    '/ch09/': [
      {
        text: bi('Chương 9 · Hồi quy & tương quan tuyến tính', 'Chapter 9 · Linear Regression & Correlation'),
        collapsed: false,
        items: [
          {
            text: bi('Hồi quy tuyến tính đơn', 'Simple linear regression'),
            link: '/ch09/hoi-quy-tuyen-tinh',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch09/hoi-quy-tuyen-tinh#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch09/hoi-quy-tuyen-tinh#muc-tieu-hoc-tap' },
              { text: bi('9.1 Giới thiệu', '9.1 Introduction'), link: '/ch09/hoi-quy-tuyen-tinh#gioi-thieu-9-1' },
              { text: bi('9.2 Mô hình hồi quy', '9.2 The Regression Model'), link: '/ch09/hoi-quy-tuyen-tinh#mo-hinh-hoi-quy-9-2' },
              { text: bi('9.3 Phương trình hồi quy mẫu', '9.3 Sample Regression Equation'), link: '/ch09/hoi-quy-tuyen-tinh#phuong-trinh-mau-9-3' },
              { text: bi('9.4 Đánh giá phương trình hồi quy', '9.4 Evaluating the Regression Equation'), link: '/ch09/hoi-quy-tuyen-tinh#danh-gia-9-4' },
              { text: bi('9.5 Sử dụng phương trình hồi quy', '9.5 Using the Regression Equation'), link: '/ch09/hoi-quy-tuyen-tinh#su-dung-9-5' },
            ],
          },
          {
            text: bi('Mô hình & hệ số tương quan', 'Correlation model & coefficient'),
            link: '/ch09/he-so-tuong-quan',
            collapsed: false,
            items: [
              { text: bi('9.6 Mô hình tương quan', '9.6 The Correlation Model'), link: '/ch09/he-so-tuong-quan#mo-hinh-tuong-quan-9-6' },
              { text: bi('9.7 Hệ số tương quan', '9.7 The Correlation Coefficient'), link: '/ch09/he-so-tuong-quan#he-so-tuong-quan-9-7' },
              { text: bi('9.8 Một số lưu ý', '9.8 Some Precautions'), link: '/ch09/he-so-tuong-quan#luu-y-9-8' },
              { text: bi('9.9 Tóm tắt', '9.9 Summary'), link: '/ch09/he-so-tuong-quan#tom-tat-9-9' },
            ],
          },
        ],
      },
    ],
    '/ch10/': [
      {
        text: bi('Chương 10 · Hồi quy & tương quan bội', 'Chapter 10 · Multiple Regression & Correlation'),
        collapsed: false,
        items: [
          {
            text: bi('Hồi quy bội', 'Multiple regression'),
            link: '/ch10/hoi-quy-boi',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch10/hoi-quy-boi#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch10/hoi-quy-boi#muc-tieu-hoc-tap' },
              { text: bi('10.1 Giới thiệu', '10.1 Introduction'), link: '/ch10/hoi-quy-boi#gioi-thieu-10-1' },
              { text: bi('10.2 Mô hình hồi quy tuyến tính bội', '10.2 Multiple Linear Regression Model'), link: '/ch10/hoi-quy-boi#mo-hinh-hoi-quy-boi-10-2' },
              { text: bi('10.3 Ước lượng phương trình hồi quy bội', '10.3 Obtaining the Multiple Regression Equation'), link: '/ch10/hoi-quy-boi#uoc-luong-phuong-trinh-10-3' },
              { text: bi('Bài tập 10.3 (chọn lọc)', 'Exercises 10.3 (selection)'), link: '/ch10/hoi-quy-boi#bai-tap-10-3' },
              { text: bi('10.4 Đánh giá phương trình hồi quy bội', '10.4 Evaluating the Multiple Regression Equation'), link: '/ch10/hoi-quy-boi#danh-gia-phuong-trinh-10-4' },
              { text: bi('Bảng ANOVA cho hồi quy bội', 'ANOVA Table for Multiple Regression'), link: '/ch10/hoi-quy-boi#bang-anova-hoi-quy-boi' },
              { text: bi('10.5 Sử dụng phương trình hồi quy bội', '10.5 Using the Multiple Regression Equation'), link: '/ch10/hoi-quy-boi#su-dung-phuong-trinh-10-5' },
              { text: bi('Bài tập 10.4–10.5 (chọn lọc)', 'Exercises 10.4–10.5 (selection)'), link: '/ch10/hoi-quy-boi#bai-tap-10-4-10-5' },
            ],
          },
          {
            text: bi('Tương quan bội & tóm tắt', 'Multiple correlation & summary'),
            link: '/ch10/tuong-quan-boi-tom-tat',
            collapsed: false,
            items: [
              { text: bi('10.6 Mô hình tương quan bội', '10.6 Multiple Correlation Model'), link: '/ch10/tuong-quan-boi-tom-tat#mo-hinh-tuong-quan-boi-10-6' },
              { text: bi('Tương quan riêng phần', 'Partial Correlation'), link: '/ch10/tuong-quan-boi-tom-tat#tuong-quan-rieng-phan' },
              { text: bi('Bài tập 10.6 (chọn lọc)', 'Exercises 10.6 (selection)'), link: '/ch10/tuong-quan-boi-tom-tat#bai-tap-10-6' },
              { text: bi('10.7 Tóm tắt', '10.7 Summary'), link: '/ch10/tuong-quan-boi-tom-tat#tom-tat-10-7' },
              { text: bi('Tóm tắt công thức Chương 10', 'Summary of Formulas for Chapter 10'), link: '/ch10/tuong-quan-boi-tom-tat#cong-thuc-chuong-10' },
              { text: bi('Câu hỏi và bài tập ôn tập', 'Review Questions and Exercises'), link: '/ch10/tuong-quan-boi-tom-tat#on-tap-chuong-10' },
            ],
          },
        ],
      },
    ],
    '/ch11/': [
      {
        text: bi('Chương 11 · Kỹ thuật hồi quy bổ sung', 'Chapter 11 · Additional Regression Techniques'),
        collapsed: false,
        items: [
          {
            text: bi('Kỹ thuật hồi quy bổ sung', 'Additional regression techniques'),
            link: '/ch11/hoi-quy-mo-rong',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch11/hoi-quy-mo-rong#tong-quan-chuong' },
              { text: bi('11.1 Giới thiệu (ôn giả định)', '11.1 Introduction'), link: '/ch11/hoi-quy-mo-rong#gioi-thieu' },
              { text: bi('11.2 Biến độc lập định tính', '11.2 Qualitative Independent Variables'), link: '/ch11/hoi-quy-mo-rong#bien-dinh-tinh' },
              { text: bi('11.3 Thủ tục chọn biến', '11.3 Variable Selection Procedures'), link: '/ch11/hoi-quy-mo-rong#chon-bien' },
            ],
          },
          {
            text: bi('Hồi quy logistic & tóm tắt', 'Logistic regression & summary'),
            link: '/ch11/hoi-quy-logistic',
            collapsed: false,
            items: [
              { text: bi('11.4 Hồi quy logistic', '11.4 Logistic Regression'), link: '/ch11/hoi-quy-logistic#hoi-quy-logistic' },
              { text: bi('11.5 Tóm tắt', '11.5 Summary'), link: '/ch11/hoi-quy-logistic#tom-tat' },
            ],
          },
        ],
      },
    ],
    '/ch12/': [
      {
        text: bi('Chương 12 · Phân phối chi-bình phương', 'Chapter 12 · Chi-Square Distributions'),
        collapsed: false,
        items: [
          {
            text: bi('Kiểm định chi-bình phương', 'Chi-square tests'),
            link: '/ch12/kiem-dinh-chi-binh-phuong',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch12/kiem-dinh-chi-binh-phuong#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch12/kiem-dinh-chi-binh-phuong#muc-tieu-hoc-tap' },
              { text: bi('12.1 Giới thiệu', '12.1 Introduction'), link: '/ch12/kiem-dinh-chi-binh-phuong#gioi-thieu-12-1' },
              { text: bi('12.2 Tính chất toán học của phân phối chi-bình phương', '12.2 Properties of Chi-Square Distribution'), link: '/ch12/kiem-dinh-chi-binh-phuong#tinh-chat-chi-binh-phuong-12-2' },
              { text: bi('12.3 Kiểm định độ phù hợp', '12.3 Tests of Goodness-of-Fit'), link: '/ch12/kiem-dinh-chi-binh-phuong#kiem-dinh-phu-hop-12-3' },
              { text: bi('12.4 Kiểm định độc lập', '12.4 Tests of Independence'), link: '/ch12/kiem-dinh-chi-binh-phuong#kiem-dinh-doc-lap-12-4' },
            ],
          },
          {
            text: bi('Đồng nhất, nguy cơ & sống còn', 'Homogeneity, risk & survival'),
            link: '/ch12/dong-nhat-nguy-co-song-con',
            collapsed: false,
            items: [
              { text: bi('12.5 Kiểm định đồng nhất', '12.5 Tests of Homogeneity'), link: '/ch12/dong-nhat-nguy-co-song-con#kiem-dinh-dong-nhat-12-5' },
              { text: bi('12.6 Kiểm định chính xác Fisher', '12.6 Fisher Exact Test'), link: '/ch12/dong-nhat-nguy-co-song-con#kiem-dinh-fisher-12-6' },
              { text: bi('12.7 Nguy cơ tương đối, odds & Mantel–Haenszel', '12.7 Relative Risk, Odds Ratio, Mantel–Haenszel'), link: '/ch12/dong-nhat-nguy-co-song-con#nguy-co-odds-mantel-12-7' },
              { text: bi('12.8 Phân tích sống còn', '12.8 Survival Analysis'), link: '/ch12/dong-nhat-nguy-co-song-con#phan-tich-song-con-12-8' },
              { text: bi('12.9 Tóm tắt', '12.9 Summary'), link: '/ch12/dong-nhat-nguy-co-song-con#tom-tat-12-9' },
            ],
          },
        ],
      },
    ],
    '/ch13/': [
      {
        text: bi('Chương 13 · Thống kê phi tham số', 'Chapter 13 · Nonparametric Statistics'),
        collapsed: false,
        items: [
          {
            text: bi('Dấu, hạng & trung vị (13.1–13.6)', 'Sign, rank & median tests (13.1–13.6)'),
            link: '/ch13/thong-ke-phi-tham-so',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch13/thong-ke-phi-tham-so#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch13/thong-ke-phi-tham-so#muc-tieu-hoc-tap' },
              { text: bi('13.1 Giới thiệu', '13.1 Introduction'), link: '/ch13/thong-ke-phi-tham-so#gioi-thieu-13-1' },
              { text: bi('13.2 Thang đo', '13.2 Measurement Scales'), link: '/ch13/thong-ke-phi-tham-so#thang-do-13-2' },
              { text: bi('13.3 Kiểm định dấu', '13.3 The Sign Test'), link: '/ch13/thong-ke-phi-tham-so#kiem-dinh-dau-13-3' },
              { text: bi('13.4 Kiểm định hạng có dấu Wilcoxon', '13.4 Wilcoxon Signed-Rank Test'), link: '/ch13/thong-ke-phi-tham-so#wilcoxon-hang-co-dau-13-4' },
              { text: bi('13.5 Kiểm định trung vị', '13.5 The Median Test'), link: '/ch13/thong-ke-phi-tham-so#kiem-dinh-trung-vi-13-5' },
              { text: bi('13.6 Kiểm định Mann-Whitney', '13.6 The Mann-Whitney Test'), link: '/ch13/thong-ke-phi-tham-so#kiem-dinh-mann-whitney-13-6' },
            ],
          },
          {
            text: bi('K-S, Kruskal-Wallis, Friedman & Spearman (13.7–13.12)', 'K-S, Kruskal-Wallis, Friedman & Spearman (13.7–13.12)'),
            link: '/ch13/thong-ke-phi-tham-so-tiep',
            collapsed: false,
            items: [
              { text: bi('13.7 Kiểm định Kolmogorov-Smirnov', '13.7 Kolmogorov-Smirnov Test'), link: '/ch13/thong-ke-phi-tham-so-tiep#kiem-dinh-ks-13-7' },
              { text: bi('13.8 Kruskal-Wallis', '13.8 Kruskal-Wallis ANOVA by Ranks'), link: '/ch13/thong-ke-phi-tham-so-tiep#kruskal-wallis-13-8' },
              { text: bi('13.9 Friedman', '13.9 Friedman Two-Way ANOVA by Ranks'), link: '/ch13/thong-ke-phi-tham-so-tiep#friedman-13-9' },
              { text: bi('13.10 Hệ số tương quan hạng Spearman', '13.10 Spearman Rank Correlation'), link: '/ch13/thong-ke-phi-tham-so-tiep#spearman-13-10' },
              { text: bi('13.11 Hồi quy phi tham số', '13.11 Nonparametric Regression'), link: '/ch13/thong-ke-phi-tham-so-tiep#hoi-quy-phi-tham-so-13-11' },
              { text: bi('13.12 Tóm tắt', '13.12 Summary'), link: '/ch13/thong-ke-phi-tham-so-tiep#tom-tat-13-12' },
            ],
          },
        ],
      },
    ],
    '/ch14/': [
      {
        text: bi('Chương 14 · Thống kê sinh tử', 'Chapter 14 · Vital Statistics'),
        collapsed: false,
        items: [
          {
            text: bi('Thống kê sinh tử', 'Vital statistics'),
            link: '/ch14/thong-ke-sinh-tu',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch14/thong-ke-sinh-tu#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch14/thong-ke-sinh-tu#muc-tieu-hoc-tap' },
              { text: bi('14.1 Giới thiệu', '14.1 Introduction'), link: '/ch14/thong-ke-sinh-tu#gioi-thieu-14-1' },
              { text: bi('14.2 Tỷ suất và tỷ số tử vong', '14.2 Death Rates and Ratios'), link: '/ch14/thong-ke-sinh-tu#ty-suat-tu-vong-14-2' },
              { text: bi('14.3 Các đo lường sinh sản', '14.3 Measures of Fertility'), link: '/ch14/thong-ke-sinh-tu#do-luong-sinh-san-14-3' },
              { text: bi('14.4 Các đo lường bệnh tật', '14.4 Measures of Morbidity'), link: '/ch14/thong-ke-sinh-tu#do-luong-benh-tat-14-4' },
              { text: bi('14.5 Tóm tắt', '14.5 Summary'), link: '/ch14/thong-ke-sinh-tu#tom-tat-14-5' },
            ],
          },
        ],
      },
    ],
    '/ch03/': [
      {
        text: bi('Chương 3 · Xác suất cơ bản', 'Chapter 3 · Some Basic Probability Concepts'),
        collapsed: false,
        items: [
          {
            text: bi('Xác suất cơ bản', 'Basic probability'),
            link: '/ch03/xac-suat-co-ban',
            collapsed: false,
            items: [
              { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch03/xac-suat-co-ban#tong-quan-chuong' },
              { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch03/xac-suat-co-ban#muc-tieu-hoc-tap' },
              { text: bi('3.1 Giới thiệu', '3.1 Introduction'), link: '/ch03/xac-suat-co-ban#gioi-thieu' },
              { text: bi('3.2 Hai quan điểm về xác suất', '3.2 Two Views of Probability'), link: '/ch03/xac-suat-co-ban#hai-quan-diem' },
              { text: bi('3.3 Tính chất cơ bản của xác suất', '3.3 Elementary Properties of Probability'), link: '/ch03/xac-suat-co-ban#tinh-chat-co-ban' },
              { text: bi('3.4 Tính xác suất của một biến cố', '3.4 Calculating the Probability of an Event'), link: '/ch03/xac-suat-co-ban#tinh-xac-suat' },
              { text: bi('3.5 Định lý Bayes, test sàng lọc, độ nhạy, độ đặc hiệu', '3.5 Bayes Theorem, Screening, Sensitivity, Specificity'), link: '/ch03/xac-suat-co-ban#dinh-ly-bayes' },
              { text: bi('3.6 Tóm tắt', '3.6 Summary'), link: '/ch03/xac-suat-co-ban#tom-tat' },
            ],
          },
        ],
      },
    ],
    '/ch02/': [
        {
          text: bi('Chương 2 · Thống kê mô tả', 'Chapter 2 · Descriptive Statistics'),
          collapsed: false,
          items: [
            {
              text: bi('Mở đầu & phân phối tần số', 'Intro & frequency distributions'),
              link: '/ch02/mo-dau-thong-ke-mo-ta',
              collapsed: false,
              items: [
                { text: bi('Tổng quan chương', 'Chapter Overview'), link: '/ch02/mo-dau-thong-ke-mo-ta#tong-quan-chuong' },
                { text: bi('Mục tiêu học tập', 'Learning Outcomes'), link: '/ch02/mo-dau-thong-ke-mo-ta#muc-tieu-hoc-tap' },
                { text: bi('2.1 Giới thiệu', '2.1 Introduction'), link: '/ch02/mo-dau-thong-ke-mo-ta#gioi-thieu' },
                { text: bi('2.2 Dãy đã sắp xếp', '2.2 The Ordered Array'), link: '/ch02/mo-dau-thong-ke-mo-ta#day-da-sap-xep' },
                { text: bi('2.3 Dữ liệu gộp nhóm: Phân phối tần số', '2.3 Grouped Data: Frequency Distribution'), link: '/ch02/mo-dau-thong-ke-mo-ta#du-lieu-gop-nhom' },
              ],
            },
            {
              text: bi('Số đo mô tả', 'Descriptive measures'),
              link: '/ch02/do-luong-mo-ta',
              collapsed: false,
              items: [
                { text: bi('2.4 Khuynh hướng trung tâm', '2.4 Measures of Central Tendency'), link: '/ch02/do-luong-mo-ta#do-khuynh-huong-trung-tam' },
                { text: bi('2.5 Độ phân tán', '2.5 Measures of Dispersion'), link: '/ch02/do-luong-mo-ta#do-do-phan-tan' },
                { text: bi('2.6 Tóm tắt', '2.6 Summary'), link: '/ch02/do-luong-mo-ta#tom-tat' },
              ],
            },
          ],
        },
      ],
    },
  },
});
