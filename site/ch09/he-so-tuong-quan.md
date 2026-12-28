---
title: "Chapter 9: Correlation, Precautions, and Summary"
description: "Chương 9 (tiếp): Mô hình tương quan, hệ số tương quan, các lưu ý và tóm tắt"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy tuyến tính</span><span class=\"nav-en\">Linear Regression</span></span>"
  link: "/ch09/hoi-quy-tuyen-tinh"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy bội</span><span class=\"nav-en\">Multiple Regression</span></span>"
  link: "/ch10/hoi-quy-boi"
---

<BiHeading :level="1" anchor="tuong-quan" en="Chapter 9 (continued): The Correlation Model and Coefficient" vi="Chương 9 (tiếp): Mô hình và hệ số tương quan" />

<BiHeading anchor="mo-hinh-tuong-quan-9-6" en="9.6 The Correlation Model" vi="9.6 Mô hình tương quan" />

<Parallel>
<template #en>

In the regression model of Section 9.2, X is fixed and only Y is random. In the correlation model both X and Y are random variables, and we are interested in the strength of the relationship between them rather than in predicting one from the other. The classic model is the bivariate normal distribution: for each X there is a normally distributed subpopulation of Y values, and for each Y there is a normally distributed subpopulation of X values, with common structure illustrated in <FigRef figs="9.6.1">Fig. 9.6.1</FigRef>.

The population correlation coefficient $\rho$ measures the linear association between X and Y ($-1 \le \rho \le 1$). Under the bivariate normal model, inferences about $\rho$ (tests and confidence intervals via Fisher's $z$ transformation) are valid. The distinction matters in practice: use regression when one variable is fixed or when prediction is the goal; use correlation when both variables are random and the goal is to quantify association.

</template>
<template #vi>

Trong mô hình hồi quy ở Mục 9.2, X cố định và chỉ Y là ngẫu nhiên. Trong mô hình tương quan (correlation model), cả X và Y đều là biến ngẫu nhiên (random variable), và ta quan tâm đến độ mạnh của mối liên hệ giữa chúng hơn là dự báo biến này từ biến kia. Mô hình kinh điển là phân phối chuẩn hai biến (bivariate normal distribution): ứng với mỗi X có một tiểu quần thể Y phân phối chuẩn, và ứng với mỗi Y có một tiểu quần thể X phân phối chuẩn, với cấu trúc chung minh họa trong <FigRef figs="9.6.1">Hình 9.6.1</FigRef>.

Hệ số tương quan quần thể $\rho$ đo liên hệ tuyến tính giữa X và Y ($-1 \le \rho \le 1$). Dưới mô hình chuẩn hai biến, các suy luận về $\rho$ (kiểm định và khoảng tin cậy qua phép biến đổi $z$ của Fisher) có giá trị. Sự phân biệt này quan trọng trong thực hành: dùng hồi quy khi một biến cố định hoặc khi mục tiêu là dự báo; dùng tương quan khi cả hai biến đều ngẫu nhiên và mục tiêu là lượng hóa mức độ liên hệ.

</template>
</Parallel>

<figure id="fig-9-6-1" data-figs="9.6.1">
  <img src="/figs/ch09/fig-9-6-1.png" alt="Fig. 9.6.1 A bivariate normal distribution" />
  <figcaption><strong>Fig. 9.6.1</strong> A bivariate normal distribution: (a) the joint surface; (b) normally distributed Y given X; (c) normally distributed X given Y.<br><strong>Hình 9.6.1</strong> Phân phối chuẩn hai biến: (a) mặt phân phối đồng thời; (b) Y phân phối chuẩn khi X cho trước; (c) X phân phối chuẩn khi Y cho trước.</figcaption>
</figure>

<BiHeading anchor="he-so-tuong-quan-9-7" en="9.7 The Correlation Coefficient" vi="9.7 Hệ số tương quan" />

<Parallel>
<template #en>

The sample correlation coefficient computed from $n$ pairs $(x_i, y_i)$ is:

$$r = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^{n}(x_i - \bar{x})^2 \sum_{i=1}^{n}(y_i - \bar{y})^2}}, \qquad -1 \le r \le 1$$

It is closely related to the regression slope: $r^2$ is exactly the coefficient of determination of Section 9.4, and $b_1 = r (s_y / s_x)$. The sign of $r$ gives the direction of the linear relationship; $|r|$ near 1 indicates a strong linear association.

Example 9.7.1 (height vs. peak spinal latency of the somatosensory evoked potential, 155 subjects; Table 9.7.1 in the textbook): $r = .71$. Testing $H_0: \rho = 0$ with:

$$t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}$$

on $n - 2$ degrees of freedom gives $t = 12.47$ ($p < .0001$), so the correlation is highly significant. A $100(1-\alpha)$% confidence interval for $\rho$ uses Fisher's $z$ transformation, $z_r = \tanh^{-1}(r) = \frac{1}{2}\ln\frac{1+r}{1-r}$, with standard error $1/\sqrt{n-3}$; transforming the interval for $\tanh^{-1}(\rho)$ back gives the interval for $\rho$.

</template>
<template #vi>

Hệ số tương quan mẫu (sample correlation coefficient) tính từ $n$ cặp $(x_i, y_i)$ là:

$$r = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^{n}(x_i - \bar{x})^2 \sum_{i=1}^{n}(y_i - \bar{y})^2}}, \qquad -1 \le r \le 1$$

Nó liên hệ chặt chẽ với độ dốc hồi quy: $r^2$ chính là hệ số xác định ở Mục 9.4, và $b_1 = r (s_y / s_x)$. Dấu của $r$ cho hướng của liên hệ tuyến tính; $|r|$ gần 1 cho thấy liên hệ tuyến tính mạnh.

Ví dụ 9.7.1 (chiều cao so với độ trễ đỉnh tủy của điện thế gợi cảm giác thân thể, 155 đối tượng; Bảng 9.7.1 trong sách): $r = .71$. Kiểm định $H_0: \rho = 0$ với:

$$t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}$$

với $n - 2$ bậc tự do (degrees of freedom) cho $t = 12.47$ ($p < .0001$) nên tương quan có ý nghĩa cao. Khoảng tin cậy $100(1-\alpha)$% cho $\rho$ dùng phép biến đổi $z$ của Fisher, $z_r = \tanh^{-1}(r) = \frac{1}{2}\ln\frac{1+r}{1-r}$, với sai số chuẩn (standard error) $1/\sqrt{n-3}$; biến đổi ngược khoảng của $\tanh^{-1}(\rho)$ sẽ cho khoảng của $\rho$.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

Example 9.7.1: $r = .71$ between height and spinal SEP latency ($n = 155$). About $r^2 = 50$% of the variation in latency is linearly associated with height. The 95% confidence interval for $\rho$ via Fisher's $z$ is approximately $(.62, .78)$.

</template>
<template #vi>

Ví dụ 9.7.1: $r = .71$ giữa chiều cao và độ trễ SEP tủy ($n = 155$). Khoảng $r^2 = 50$% biến thiên của độ trễ liên hệ tuyến tính với chiều cao. Khoảng tin cậy 95% cho $\rho$ qua phép biến đổi $z$ của Fisher xấp xỉ $(.62, .78)$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="luu-y-9-8" en="9.8 Some Precautions" vi="9.8 Một số lưu ý" />

<Parallel>
<template #en>

1. Correlation does not imply causation: a large $|r|$ alone never proves that changing X causes Y to change.
2. A correlation (or regression) fitted to one population or range of X need not apply elsewhere; extrapolation is dangerous.
3. A relationship that is strong but nonlinear gives a small $|r|$; always inspect the scatter diagram before summarizing with $r$.
4. Unusual observations (outliers) can dominate $r$, $b_0$, and $b_1$; consider resistant procedures (Section 9.5) and report sensitivity.
5. Choose regression vs. correlation deliberately: regression predicts Y from X (X may be fixed); correlation quantifies association between two random variables.

</template>
<template #vi>

1. Tương quan không đồng nghĩa nhân quả: $|r|$ lớn tự nó không bao giờ chứng minh thay đổi X gây ra thay đổi Y.
2. Một tương quan (hay hồi quy) khớp trên một quần thể hay một khoảng X không nhất thiết đúng ở nơi khác; ngoại suy (extrapolation) rất nguy hiểm.
3. Liên hệ mạnh nhưng phi tuyến cho $|r|$ nhỏ; luôn xem biểu đồ phân tán trước khi tóm tắt bằng $r$.
4. Các quan sát bất thường (giá trị ngoại lai, outlier) có thể chi phối $r$, $b_0$ và $b_1$; nên xét thủ tục kháng nhiễu (Mục 9.5) và báo cáo độ nhạy.
5. Chọn hồi quy hay tương quan một cách chủ đích: hồi quy dự báo Y từ X (X có thể cố định); tương quan lượng hóa mức độ liên hệ giữa hai biến ngẫu nhiên.

</template>
</Parallel>

<BiHeading anchor="tom-tat-9-9" en="9.9 Summary" vi="9.9 Tóm tắt" />

<Parallel>
<template #en>

- The simple linear regression model $y = \beta_0 + \beta_1 x + \varepsilon$ represents means of normal Y subpopulations with common variance lying on a straight line; the least-squares line $\hat{y} = b_0 + b_1 x$ is the objective best fit.
- $SST = SSR + SSE$ partitions variation; $r^2 = SSR/SST$ measures the fraction explained by the regression; $F = MSR/MSE$ (equivalently the $t$ test on $b_1$) tests $H_0: \beta_1 = 0$.
- Residual plots validate linearity and equal variances; confidence intervals estimate the mean of Y while prediction intervals cover an individual Y; resistant lines protect against unusual observations.
- When X and Y are both random, the correlation coefficient $r$ (estimate of $\rho$) measures linear association; test $H_0: \rho = 0$ with the $t$ statistic and build intervals via Fisher's $z$.
- Full end-of-chapter review exercises (9.2–9.8 sets, computer-oriented) remain in the textbook and are not translated in full; the worked examples above (9.3.1, 9.7.1) and the selected section exercises preserve all textbook numerical values.

</template>
<template #vi>

- Mô hình hồi quy tuyến tính đơn $y = \beta_0 + \beta_1 x + \varepsilon$ biểu diễn các số trung bình của các tiểu quần thể Y chuẩn có phương sai chung nằm trên một đường thẳng; đường bình phương tối thiểu $\hat{y} = b_0 + b_1 x$ là đường khớp tối ưu khách quan.
- $SST = SSR + SSE$ phân hoạch biến thiên; $r^2 = SSR/SST$ đo phần biến thiên được hồi quy giải thích; $F = MSR/MSE$ (tương đương kiểm định $t$ trên $b_1$) kiểm định $H_0: \beta_1 = 0$.
- Biểu đồ phần dư (residual plot) kiểm tra tính tuyến tính và phương sai bằng nhau; khoảng tin cậy ước lượng số trung bình của Y trong khi khoảng dự báo bao phủ một Y cá thể; đường kháng nhiễu (resistant line) bảo vệ trước quan sát bất thường.
- Khi X và Y đều ngẫu nhiên, hệ số tương quan $r$ (ước lượng của $\rho$) đo mức độ liên hệ tuyến tính; kiểm định $H_0: \rho = 0$ bằng thống kê $t$ và xây dựng khoảng qua phép biến đổi $z$ của Fisher.
- Các bài ôn cuối chương đầy đủ (bộ 9.2–9.8, dùng máy tính) giữ trong sách và không dịch toàn bộ; các ví dụ đã làm (9.3.1, 9.7.1) và bài tập chọn lọc các mục giữ đúng mọi số liệu của sách.

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises (§§9.6–9.8): 9.7.1 — correlation of nurse/physician assessments; 9.7.2 — correlation of age and auditory threshold; 9.8 conceptual questions (causation, extrapolation, nonlinearity, outliers). Coverage note: end-of-chapter review exercises are summarized, not fully translated.

</template>
<template #vi>

Bài tập chọn lọc (§§9.6–9.8): 9.7.1 — tương quan điểm đánh giá điều dưỡng/bác sĩ; 9.7.2 — tương quan tuổi và ngưỡng thính lực; 9.8 các câu hỏi khái niệm (nhân quả, ngoại suy, phi tuyến, ngoại lai). Ghi chú coverage: các bài ôn cuối chương được tóm tắt, không dịch toàn bộ.

</template>
</Parallel>

</CalloutBox>
