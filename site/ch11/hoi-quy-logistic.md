---
title: "Chapter 11 (continued): Logistic Regression and Summary"
description: "Chương 11 (tiếp): hồi quy logistic với biến độc lập nhị phân và liên tục, hồi quy logistic bội, đa phân loại, tóm tắt và công thức"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy mở rộng</span><span class=\"nav-en\">Additional Techniques</span></span>"
  link: "/ch11/hoi-quy-mo-rong"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 12</span><span class=\"nav-en\">Chapter 12</span></span>"
  link: "/ch12/kiem-dinh-chi-binh-phuong"
---

<BiHeading :level="1" anchor="hoi-quy-logistic" en="11.4 Logistic Regression" vi="11.4 Hồi quy logistic" />

<Parallel>
<template #en>

So far the dependent variable has been continuous (weight, blood pressure). Often the outcome is dichotomous (dichotomous variable): died–survived, cured–not cured, disease–no disease, coded $Y = 1$ for success and $Y = 0$ for failure. The mean of $Y$ is then $p = P(Y = 1)$, confined to $[0, 1]$, so ordinary linear regression $\mu_{y|x} = \beta_0 + \beta_1 x$ is incompatible with the data. Instead we model the logit (logit transformation):

$$\ln\left(\frac{p}{1-p}\right) = \beta_0 + \beta_1 x \quad\text{(11.4.4)}$$

equivalently

$$p = \frac{\exp(\beta_0 + \beta_1 x)}{1 + \exp(\beta_0 + \beta_1 x)} \quad\text{(11.4.5)}$$

Epidemiologists use this as a model of risk: the probability of acquiring a disease given exposure to a risk factor.

</template>
<template #vi>

Cho đến nay biến phụ thuộc đều liên tục (cân nặng, huyết áp). Nhưng kết cục thường nhị phân (biến nhị phân): tử vong–sống, khỏi–không khỏi, mắc bệnh–không mắc bệnh, mã hóa $Y = 1$ nếu thành công và $Y = 0$ nếu thất bại. Khi đó trung bình của $Y$ là $p = P(Y = 1)$, bị giới hạn trong $[0, 1]$, nên hồi quy tuyến tính thông thường $\mu_{y|x} = \beta_0 + \beta_1 x$ không còn phù hợp. Thay vào đó ta mô hình hóa logit (phép biến đổi logit):

$$\ln\left(\frac{p}{1-p}\right) = \beta_0 + \beta_1 x \quad\text{(11.4.4)}$$

tương đương

$$p = \frac{\exp(\beta_0 + \beta_1 x)}{1 + \exp(\beta_0 + \beta_1 x)} \quad\text{(11.4.5)}$$

Các nhà dịch tễ học dùng mô hình này như mô hình nguy cơ: xác suất mắc bệnh khi phơi nhiễm với yếu tố nguy cơ.

</template>
</Parallel>

<Parallel>
<template #en>

The odds (odds) of success are $p/(1-p)$; the odds ratio (odds ratio) compares the odds for subjects with the risk factor to those without. Software reports $\hat{\beta}_0$, $\hat{\beta}_1$ with $\widehat{OR} = \exp(\hat{\beta}_1)$ (valid when the outcome is rare).

</template>
<template #vi>

Số chênh (odds) của thành công là $p/(1-p)$; tỉ số số chênh (odds ratio) so sánh số chênh của nhóm có yếu tố nguy cơ với nhóm không có. Phần mềm báo cáo $\hat{\beta}_0$, $\hat{\beta}_1$ cùng $\widehat{OR} = \exp(\hat{\beta}_1)$ (diễn giải này phù hợp khi kết cục hiếm).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 11.4.1 (dichotomous predictor).** Among 148 chest-pain patients (113 men, 35 women), obstructive coronary artery disease (OCAD) status was cross-classified by sex: 92/113 men and 15/35 women had OCAD. SAS PROC LOGISTIC gives $\hat{\beta}_0 = -1.4773$, $\hat{\beta}_1 = 1.7649$ (Wald $\chi^2 = 17.78$, $p < .0001$; see <FigRef figs="11.4.1">Fig. 11.4.1</FigRef>). Hence $\widehat{OR} = \exp(1.7649) = 5.84$: the odds of OCAD are estimated to be almost six times higher among men than women.

| Disease | Males | Females | Total |
|---|---|---|---|
| OCAD present | 92 | 15 | 107 |
| OCAD absent | 21 | 20 | 41 |
| Total | 113 | 35 | 148 |

</template>
<template #vi>

**Ví dụ 11.4.1 (biến dự báo nhị phân).** Trong 148 bệnh nhân đau ngực (113 nam, 35 nữ), tình trạng bệnh động mạch vành tắc nghẽn (OCAD) được phân loại chéo theo giới: 92/113 nam và 15/35 nữ mắc OCAD. SAS PROC LOGISTIC cho $\hat{\beta}_0 = -1{,}4773$, $\hat{\beta}_1 = 1{,}7649$ (Wald $\chi^2 = 17{,}78$, $p < 0{,}0001$; xem <FigRef figs="11.4.1">Hình 11.4.1</FigRef>). Do đó $\widehat{OR} = \exp(1{,}7649) = 5{,}84$: số chênh mắc OCAD ở nam cao gấp gần sáu lần ở nữ.

| Bệnh | Nam | Nữ | Tổng |
|---|---|---|---|
| Có OCAD | 92 | 15 | 107 |
| Không OCAD | 21 | 20 | 41 |
| Tổng | 113 | 35 | 148 |

</template>
</Parallel>

</CalloutBox>

<figure id="fig-11-4-1" data-figs="11.4.1">
  <img src="/figs/ch11/fig-11-4-1.png" alt="Fig. 11.4.1 SAS PROC LOGISTIC output for OCAD by sex" />
  <figcaption><strong>Fig. 11.4.1</strong> SAS PROC LOGISTIC output for Table 11.4.2 (Example 11.4.1).<br><strong>Hình 11.4.1</strong> Kết quả SAS PROC LOGISTIC cho Bảng 11.4.2 (Ví dụ 11.4.1).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 11.4.2 (continuous predictor).** For 185 Australian women, attendance at cardiac rehabilitation ($ATT = 1$ attended) was regressed on age. SAS gives intercept $1.8744$ and slope $-0.0379$ ($SE = 0.0146$, Wald $\chi^2 = 6.71$, $p = .0096$), i.e. $\ln[\hat{p}/(1-\hat{p})] = 1.8744 - 0.0379\,\text{age}$. With $z = -0.0379/0.0146 = -2.60$ ($p = .0094$) the model is adequate. For a 50-year-old woman, $\hat{p} = \exp(1.8744 - 0.0379 \times 50)/(1 + \cdots) \approx 0.49$. The negative slope means older women are less likely to attend (see <FigRef figs="11.4.3">Fig. 11.4.3</FigRef>).

</template>
<template #vi>

**Ví dụ 11.4.2 (biến dự báo liên tục).** Ở 185 phụ nữ Úc, việc tham gia phục hồi chức năng tim ($ATT = 1$ nếu tham gia) được hồi quy theo tuổi. SAS cho tung độ gốc $1{,}8744$ và độ dốc $-0{,}0379$ ($SE = 0{,}0146$, Wald $\chi^2 = 6{,}71$, $p = 0{,}0096$), tức là $\ln[\hat{p}/(1-\hat{p})] = 1{,}8744 - 0{,}0379\,\text{tuổi}$. Với $z = -0{,}0379/0{,}0146 = -2{,}60$ ($p = 0{,}0094$) mô hình là phù hợp. Với phụ nữ 50 tuổi, $\hat{p} = \exp(1{,}8744 - 0{,}0379 \times 50)/(1 + \cdots) \approx 0{,}49$. Độ dốc âm nghĩa là phụ nữ lớn tuổi ít có khả năng tham gia hơn (xem <FigRef figs="11.4.3">Hình 11.4.3</FigRef>).

</template>
</Parallel>

</CalloutBox>

<figure id="fig-11-4-3" data-figs="11.4.3">
  <img src="/figs/ch11/fig-11-4-3.png" alt="Fig. 11.4.3 Estimated probabilities of attendance by age" />
  <figcaption><strong>Fig. 11.4.3</strong> Estimated probabilities of attending rehabilitation by age (Example 11.4.2).<br><strong>Hình 11.4.3</strong> Xác suất tham gia phục hồi chức năng ước tính theo tuổi (Ví dụ 11.4.2).</figcaption>
</figure>

<Parallel>
<template #en>

**Example 11.4.3 (multiple logistic regression).** Early ($< 25$ y) versus late onset of excessive alcohol use was modelled on CSF 5-HIAA and tryptophan (TRYPT):

$$\ln\left(\frac{p}{1-p}\right) = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \cdots + \beta_k x_{kj} \quad\text{(11.4.6)}$$

SPSS gives $\hat{B}_{\text{5-HIAA}} = -0.013$ ($p = .015$, $\exp(B) = 0.987$), $\hat{B}_{\text{TRYPT}} \approx 0.000$ ($p = .983$), constant $2.076$ ($p = .048$). Only 5-HIAA is useful; TRYPT need not stay in the model. Probabilities follow from equation (11.4.7), the multi-predictor form of (11.4.5). Polytomous (including ordinal, e.g. BMI classes) logistic models extend the same idea; see Hosmer and Lemeshow.

</template>
<template #vi>

**Ví dụ 11.4.3 (hồi quy logistic bội).** Khởi phát sớm ($< 25$ tuổi) so với muộn của lạm dụng rượu quá mức được mô hình hóa theo 5-HIAA và tryptophan (TRYPT) trong dịch não tủy:

$$\ln\left(\frac{p}{1-p}\right) = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \cdots + \beta_k x_{kj} \quad\text{(11.4.6)}$$

SPSS cho $\hat{B}_{\text{5-HIAA}} = -0{,}013$ ($p = 0{,}015$, $\exp(B) = 0{,}987$), $\hat{B}_{\text{TRYPT}} \approx 0{,}000$ ($p = 0{,}983$), hằng số $2{,}076$ ($p = 0{,}048$). Chỉ 5-HIAA có ích; TRYPT không cần giữ trong mô hình. Xác suất tính từ phương trình (11.4.7), dạng nhiều biến dự báo của (11.4.5). Mô hình logistic đa phân loại (polytomous, kể cả thứ bậc như các nhóm BMI) mở rộng cùng ý tưởng; xem Hosmer và Lemeshow.

</template>
</Parallel>

<BiHeading anchor="tom-tat" en="11.5 Summary" vi="11.5 Tóm tắt" />

<Parallel>
<template #en>

- Check assumptions first: transform skewed data (e.g. $\log_{10}$), watch unequal error variances, and drop redundant predictors when multicollinearity appears ($r > 0.7$ rule of thumb).
- Code a $k$-category qualitative predictor with $k-1$ dummy (0/1) variables; without interaction the groups share one slope, with interaction each group gets its own slope and intercept.
- When many predictors compete, use stepwise (or forward/backward) selection with an $F \approx 4$ criterion.
- For a dichotomous outcome use logistic regression: model the logit, interpret $\exp(\hat{\beta})$ as the odds ratio, and test coefficients by Wald $\chi^2$ (or $z$).

</template>
<template #vi>

- Kiểm tra giả định trước: biến đổi dữ liệu lệch (ví dụ $\log_{10}$), lưu ý phương sai sai số không đều, và loại biến dự báo dư thừa khi xuất hiện đa cộng tuyến (ngưỡng thực hành $r > 0{,}7$).
- Mã hóa biến định tính $k$ phạm trù bằng $k-1$ biến giả (0/1); khi không tương tác các nhóm chung một độ dốc, khi có tương tác mỗi nhóm có độ dốc và tung độ gốc riêng.
- Khi nhiều biến dự báo cạnh tranh, dùng chọn biến từng bước (hoặc tiến/lùi) với tiêu chí $F \approx 4$.
- Với kết cục nhị phân dùng hồi quy logistic: mô hình hóa logit, diễn giải $\exp(\hat{\beta})$ là tỉ số số chênh, và kiểm định hệ số bằng Wald $\chi^2$ (hay $z$).

</template>
</Parallel>

<CalloutBox type="note" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Review coverage: Q1–Q13 (concepts: dummy coding, stepwise, odds/odds ratio, field examples) and exercises on victimization by gender (11.4.1), anxiety–depression scores versus rehabilitation attendance (11.4.2), plus Review 14 (stepwise for attention capacity CDA). Large data tables are retained in the printed book; run them in SAS/SPSS/MINITAB rather than by hand.

</template>
<template #vi>

Phạm vi ôn tập: câu hỏi 1–13 (khái niệm: mã hóa biến giả, từng bước, số chênh/tỉ số số chênh, ví dụ thực tế) và các bài tập về nạn bạo lực theo giới (11.4.1), điểm lo âu–trầm cảm so với tham gia phục hồi chức năng (11.4.2), cùng bài ôn 14 (từng bước cho năng lực chú ý CDA). Bảng dữ liệu lớn giữ trong sách in; nên chạy bằng SAS/SPSS/MINITAB thay vì tính tay.

</template>
</Parallel>

</CalloutBox>
