---
title: "Chapter 11: Regression Analysis — Some Additional Techniques"
description: "Chương 11: Phân tích hồi quy — một số kỹ thuật bổ sung: ôn giả định, biến độc lập định tính và biến giả, chọn biến từng bước"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy bội</span><span class=\"nav-en\">Multiple Regression</span></span>"
  link: "/ch10/tuong-quan-boi-tom-tat"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy logistic</span><span class=\"nav-en\">Logistic Regression</span></span>"
  link: "/ch11/hoi-quy-logistic"
---

<BiHeading :level="1" anchor="chuong-11" en="Chapter 11: Regression Analysis — Some Additional Techniques" vi="Chương 11: Phân tích hồi quy — một số kỹ thuật bổ sung" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter extends Chapters 9–10 with three additional topics: revisiting regression assumptions (non-normality, unequal error variances, multicollinearity), qualitative independent variables coded as dummy variables (without and with interaction), and stepwise procedures for selecting variables. Logistic regression continues on the next page.

- 11.1 Introduction (assumptions revisited)
- 11.2 Qualitative independent variables (dummy variables)
- 11.3 Variable selection procedures (stepwise, forward, backward)

</template>
<template #vi>

Chương này mở rộng Chương 9–10 với ba chủ đề bổ sung: ôn lại các giả định hồi quy (không chuẩn, phương sai sai số không đều, đa cộng tuyến), biến độc lập định tính (qualitative independent variable) được mã hóa bằng biến giả (dummy variable) — khi không và khi có tương tác (interaction) — và các thủ tục chọn biến (variable selection). Hồi quy logistic (logistic regression) nằm ở trang sau.

- 11.1 Giới thiệu (ôn lại giả định)
- 11.2 Biến độc lập định tính (biến giả)
- 11.3 Thủ tục chọn biến (từng bước, tiến, lùi)

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="11.1 Introduction" vi="11.1 Giới thiệu" />

<Parallel>
<template #en>

Chapters 9 and 10 covered prediction equations with one or several quantitative predictors. Regression remains a powerful tool in health sciences research, but its proper use rests on assumptions. Three common problems are non-normal data (often handled by transformations such as the square root or logarithm), unequal error variances (also eased by transformations), and multicollinearity — a high correlation among independent variables that makes coefficient solutions unstable and non-unique.

</template>
<template #vi>

Chương 9 và 10 đã trình bày phương trình dự báo với một hoặc nhiều biến dự báo định lượng. Hồi quy vẫn là công cụ mạnh trong nghiên cứu khoa học sức khỏe, nhưng việc dùng đúng phụ thuộc vào các giả định. Ba vấn đề thường gặp là dữ liệu không chuẩn (thường xử lý bằng phép biến đổi như căn bậc hai hay logarit), phương sai sai số không đều (cũng giảm nhẹ bằng biến đổi), và đa cộng tuyến (multicollinearity) — tương quan cao giữa các biến độc lập khiến nghiệm hệ số thiếu ổn định và không duy nhất.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 11.1.1.** Blood concentrations of delta-9-THC in 25 subjects were heavily skewed with one outlier (observation 25). A $\log_{10}$ transformation removed the outlier's dominance and produced a distribution nearly symmetric about the median (see <FigRef figs="11.1.1">Fig. 11.1.1</FigRef>), so the transformed data are preferable for modelling. Formal normality tests should still precede analysis.

</template>
<template #vi>

**Ví dụ 11.1.1.** Nồng độ delta-9-THC trong máu của 25 đối tượng lệch mạnh kèm một giá trị ngoại lai (quan sát 25). Phép biến đổi $\log_{10}$ đã khử sự chi phối của ngoại lai và cho phân phối gần đối xứng quanh số trung vị (xem <FigRef figs="11.1.1">Hình 11.1.1</FigRef>), nên dữ liệu đã biến đổi phù hợp hơn để mô hình hóa. Dù vậy vẫn phải kiểm định chuẩn tắc hình thức trước khi phân tích.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-11-1" data-figs="11.1.1">
  <img src="/figs/ch11/fig-11-1.png" alt="Fig. 11.1.1 Box-and-whisker plots of raw and log10 THC data" />
  <figcaption><strong>Fig. 11.1.1</strong> Box-and-whisker plots of the raw and log10-transformed THC concentrations (Example 11.1.1).<br><strong>Hình 11.1.1</strong> Biểu đồ hộp–râu của nồng độ THC thô và sau biến đổi log10 (Ví dụ 11.1.1).</figcaption>
</figure>

<Parallel>
<template #en>

**Example 11.1.2.** In 15 students, systolic blood pressure (SBP), weight, and body mass index (BMI) were recorded. MINITAB correlations show weight and BMI correlated at $r = 0.962$ ($p = 0.000$), while neither correlates significantly with SBP. Because BMI is a function of weight, including both predictors is redundant; one should be dropped. A practical rule is to remove variables tied to others by a significant correlation above 0.7.

| Case | SBP | Weight (lbs) | BMI |
|---|---|---|---|
| 1 | 126 | 125 | 24.41 |
| 4 | 123 | 200 | 27.12 |
| 5 | 124 | 321 | 39.07 |
| 12 | 126 | 251 | 31.37 |
| 15 | 125 | 125 | 23.62 |

(Full $n = 15$ data as in Table 11.1.2 of the book; shown here are 5 illustrative rows.)

</template>
<template #vi>

**Ví dụ 11.1.2.** Ở 15 sinh viên, huyết áp tâm thu (SBP), cân nặng và chỉ số khối cơ thể (BMI) được ghi nhận. Tương quan MINITAB cho thấy cân nặng và BMI tương quan $r = 0{,}962$ ($p = 0{,}000$), trong khi không biến nào tương quan có ý nghĩa với SBP. Vì BMI là hàm của cân nặng, đưa cả hai biến dự báo vào mô hình là dư thừa; nên giữ một biến. Quy tắc thực hành là loại biến có tương quan có ý nghĩa trên 0,7 với biến khác.

| Ca | SBP | Cân nặng (lbs) | BMI |
|---|---|---|---|
| 1 | 126 | 125 | 24,41 |
| 4 | 123 | 200 | 27,12 |
| 5 | 124 | 321 | 39,07 |
| 12 | 126 | 251 | 31,37 |
| 15 | 125 | 125 | 23,62 |

(Toàn bộ dữ liệu $n = 15$ như Bảng 11.1.2 trong sách; ở đây trích 5 hàng minh họa.)

</template>
</Parallel>

<BiHeading anchor="bien-dinh-tinh" en="11.2 Qualitative Independent Variables" vi="11.2 Biến độc lập định tính" />

<Parallel>
<template #en>

Quantitative predictors carry counts or measurements (age, porosity). Qualitative variables carry categories expressing an attribute: marital status, sex, diagnosis, race, occupation. To enter a multiple regression, a qualitative variable with $k$ categories is quantified with $k-1$ dummy variables taking values 0 or 1 (also called indicator variables; two-category cases are dichotomous variables). For example, sex (male/female) needs one dummy $x_1 = 1$ for male, $0$ otherwise; place of residence (urban/rural/suburban) needs two dummies; smoking status with four levels needs three dummies.

</template>
<template #vi>

Biến dự báo định lượng mang giá trị đếm hoặc đo (tuổi, độ xốp). Biến định tính (qualitative variable) mang các phạm trù thể hiện thuộc tính: tình trạng hôn nhân, giới tính, chẩn đoán, chủng tộc, nghề nghiệp. Để đưa vào hồi quy bội, một biến định tính có $k$ phạm trù được lượng hóa bằng $k-1$ biến giả (dummy variable) nhận giá trị 0 hoặc 1 (còn gọi là biến chỉ báo; trường hợp hai phạm trù gọi là biến nhị phân). Ví dụ, giới tính (nam/nữ) cần một biến giả $x_1 = 1$ nếu nam, $0$ nếu ngược lại; nơi cư trú (thành thị/nông thôn/ngoại ô) cần hai biến giả; tình trạng hút thuốc bốn mức cần ba biến giả.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 11.2.1 (no interaction).** Birth weight (grams, $y$) was regressed on gestation length (weeks, $x_1$) and maternal smoking ($x_2 = 1$ smoker, $0$ nonsmoker) for $n = 100$ births. MINITAB gives $\hat{y} = -1724.4 + 130.05x_1 - 294.4x_2$, $R^2 = 46.4\%$ (see <FigRef figs="11.2.1">Figs. 11.2.1</FigRef>–<FigRef figs="11.2.3">11.2.3</FigRef>). Setting $x_2 = 1$ and $x_2 = 0$ yields two parallel lines:

$$\hat{y} = -2018.8 + 130.05x_1 \quad \text{(smokers)}$$

$$\hat{y} = -1724.4 + 130.05x_1 \quad \text{(nonsmokers)}$$

Babies of nonsmokers weighed on average 294 g more at equal gestation. Testing $H_0: \beta_2 = 0$ gives $t = -2.17$ ($df = 97$, $p = .033$), so smoking status matters; a 95% interval for the mean difference runs about 25–564 g.

</template>
<template #vi>

**Ví dụ 11.2.1 (không tương tác).** Cân nặng lúc sinh (gram, $y$) được hồi quy theo tuổi thai (tuần, $x_1$) và tình trạng hút thuốc của mẹ ($x_2 = 1$ nếu hút, $0$ nếu không) với $n = 100$ ca sinh. MINITAB cho $\hat{y} = -1724{,}4 + 130{,}05x_1 - 294{,}4x_2$, $R^2 = 46{,}4\%$ (xem <FigRef figs="11.2.1">Hình 11.2.1</FigRef>–<FigRef figs="11.2.3">11.2.3</FigRef>). Đặt $x_2 = 1$ và $x_2 = 0$ ta được hai đường thẳng song song:

$$\hat{y} = -2018{,}8 + 130{,}05x_1 \quad \text{(mẹ hút thuốc)}$$

$$\hat{y} = -1724{,}4 + 130{,}05x_1 \quad \text{(mẹ không hút thuốc)}$$

Trẻ của mẹ không hút thuốc nặng hơn trung bình 294 g khi cùng tuổi thai. Kiểm định $H_0: \beta_2 = 0$ cho $t = -2{,}17$ ($df = 97$, $p = 0{,}033$), nên tình trạng hút thuốc có ảnh hưởng; khoảng 95% cho chênh lệch trung bình khoảng 25–564 g.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-11-2-1" data-figs="11.2.1">
  <img src="/figs/ch11/fig-11-2-1.png" alt="Fig. 11.2.1 Scatter of birth weight by gestation for smokers and nonsmokers" />
  <figcaption><strong>Fig. 11.2.1</strong> Birth weights versus gestation: smoking (●) and nonsmoking (▲) mothers.<br><strong>Hình 11.2.1</strong> Cân nặng lúc sinh theo tuổi thai: mẹ hút thuốc (●) và mẹ không hút thuốc (▲).</figcaption>
</figure>

<figure id="fig-11-2-3" data-figs="11.2.3">
  <img src="/figs/ch11/fig-11-2-3.png" alt="Fig. 11.2.3 Fitted parallel regression lines for smokers and nonsmokers" />
  <figcaption><strong>Fig. 11.2.3</strong> Scatter with the two fitted parallel regression lines (Example 11.2.1).<br><strong>Hình 11.2.3</strong> Đám mây điểm cùng hai đường hồi quy song song đã khớp (Ví dụ 11.2.1).</figcaption>
</figure>

<Parallel>
<template #en>

**Example 11.2.3 (interaction present).** Thirty-six depression patients were randomized to treatments A, B, or C; effectiveness ($y$) was modelled on age ($x_1$) with dummies $x_2, x_3$ for A and B (C is the reference) plus interactions $x_1x_2$, $x_1x_3$ (see <FigRef figs="11.2.4">Fig. 11.2.4</FigRef>–<FigRef figs="11.2.5">11.2.5</FigRef>):

$$\hat{y} = 6.21 + 1.03x_1 + 41.30x_2 + 22.71x_3 - 0.70x_1x_2 - 0.51x_1x_3$$

so that treatment A: $\hat{y} = 47.51 + 0.33x_1$; B: $\hat{y} = 28.92 + 0.52x_1$; C: $\hat{y} = 6.21 + 1.03x_1$. All $t$ ratios for $x_2$–$x_5$ exceed the critical value (all $p < .001$), hence intercepts and slopes differ: age interacts with treatment.

</template>
<template #vi>

**Ví dụ 11.2.3 (có tương tác).** Ba mươi sáu bệnh nhân trầm cảm được ngẫu nhiên hóa vào các liệu pháp A, B hoặc C; hiệu quả ($y$) được mô hình hóa theo tuổi ($x_1$) với các biến giả $x_2, x_3$ cho A và B (C là mức tham chiếu) cộng các số hạng tương tác $x_1x_2$, $x_1x_3$ (xem <FigRef figs="11.2.4">Hình 11.2.4</FigRef>–<FigRef figs="11.2.5">11.2.5</FigRef>):

$$\hat{y} = 6{,}21 + 1{,}03x_1 + 41{,}30x_2 + 22{,}71x_3 - 0{,}70x_1x_2 - 0{,}51x_1x_3$$

tức là liệu pháp A: $\hat{y} = 47{,}51 + 0{,}33x_1$; B: $\hat{y} = 28{,}92 + 0{,}52x_1$; C: $\hat{y} = 6{,}21 + 1{,}03x_1$. Mọi tỉ số $t$ của $x_2$–$x_5$ đều vượt giá trị tới hạn (mọi $p < 0{,}001$), nên tung độ gốc và độ dốc đều khác nhau: tuổi tương tác với liệu pháp.

</template>
</Parallel>

<figure id="fig-11-2-4" data-figs="11.2.4">
  <img src="/figs/ch11/fig-11-2-4.png" alt="Fig. 11.2.4 Scatter of effectiveness by age for treatments A B C" />
  <figcaption><strong>Fig. 11.2.4</strong> Scatter of effectiveness by age: treatments A, B, C (Example 11.2.3).<br><strong>Hình 11.2.4</strong> Đám mây điểm hiệu quả theo tuổi: các liệu pháp A, B, C (Ví dụ 11.2.3).</figcaption>
</figure>

<figure id="fig-11-2-5" data-figs="11.2.5">
  <img src="/figs/ch11/fig-11-2-5.png" alt="Fig. 11.2.5 MINITAB printout with interaction model" />
  <figcaption><strong>Fig. 11.2.5</strong> MINITAB printout for the interaction model (Example 11.2.3).<br><strong>Hình 11.2.5</strong> Kết quả MINITAB của mô hình có tương tác (Ví dụ 11.2.3).</figcaption>
</figure>

<BiHeading anchor="chon-bien" en="11.3 Variable Selection Procedures" vi="11.3 Thủ tục chọn biến" />

<Parallel>
<template #en>

With many candidate predictors, adding another variable always raises $R^2$, so variables should enter only with justification (cost of data collection matters). Stepwise regression is the most used strategy: at each step every variable in the model is checked against an $F$ criterion (MINITAB default $F = 4$); the worst offender leaves, the equation is refitted, and variables outside may re-enter. Forward selection starts empty and adds the variable with the highest (partial) correlation meeting the criterion; backward elimination starts full and deletes the variable with the smallest partial correlation failing the criterion.

</template>
<template #vi>

Khi có nhiều biến dự báo ứng viên, thêm biến luôn làm tăng $R^2$, nên chỉ đưa biến vào khi có lý do chính đáng (chi phí thu thập dữ liệu cũng quan trọng). Hồi quy từng bước (stepwise regression) là chiến lược phổ biến nhất: ở mỗi bước, mọi biến trong mô hình được kiểm tra theo tiêu chí $F$ (mặc định MINITAB $F = 4$); biến vi phạm nặng nhất bị loại, khớp lại phương trình, và biến ngoài mô hình có thể được đưa vào lại. Chọn tiến (forward selection) xuất phát từ mô hình rỗng và thêm biến có tương quan (riêng phần) cao nhất đạt tiêu chí; loại lùi (backward elimination) xuất phát từ mô hình đầy và loại biến có tương quan riêng phần nhỏ nhất không đạt tiêu chí.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 11.3.1.** Job performance (JOBPER) of 30 nurses was modelled from assertiveness, enthusiasm, ambition (AMB), communication, problem-solving, and initiative (INIT). With $F$-to-enter $= F$-to-remove $= 4$, AMB entered first ($F = 94.87$), then INIT ($F = 19.74$); no other variable could enter or leave. Final model ($R^2 \approx 82\%$):

$$\widehat{\text{JOBPER}} = -26.9 + 0.79\,\text{AMB} + 0.71\,\text{INIT}$$

(see <FigRef figs="11.3.1">Fig. 11.3.1</FigRef>). Forward and backward procedures select the same two predictors here.

</template>
<template #vi>

**Ví dụ 11.3.1.** Hiệu quả công việc (JOBPER) của 30 điều dưỡng được mô hình hóa từ tính quyết đoán, nhiệt tình, hoài bão (AMB), giao tiếp, giải quyết vấn đề và chủ động (INIT). Với $F$-vào $= F$-ra $= 4$, AMB vào trước ($F = 94{,}87$), rồi INIT ($F = 19{,}74$); không biến nào khác vào hay ra được. Mô hình cuối ($R^2 \approx 82\%$):

$$\widehat{\text{JOBPER}} = -26{,}9 + 0{,}79\,\text{AMB} + 0{,}71\,\text{INIT}$$

(xem <FigRef figs="11.3.1">Hình 11.3.1</FigRef>). Thủ tục tiến và lùi ở đây cũng chọn đúng hai biến dự báo này.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-11-3-1" data-figs="11.3.1">
  <img src="/figs/ch11/fig-11-3-1.png" alt="Fig. 11.3.1 MINITAB stepwise procedure and output" />
  <figcaption><strong>Fig. 11.3.1</strong> MINITAB stepwise procedure and output (Example 11.3.1).<br><strong>Hình 11.3.1</strong> Thủ tục từng bước và kết quả MINITAB (Ví dụ 11.3.1).</figcaption>
</figure>

<CalloutBox type="note" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

End-of-section exercises 11.2.1–11.2.4 (dummy-variable regressions on DC2 mobilizers, MDA/cytochrome-P-450, methadone/QTc, and CoaguChek vs. hospital aPTT by medication group) and 11.3.1–11.3.3 (stepwise regressions on caregiver burden, mouth opening, and reactive aggression) use large data tables retained in the printed book; students should run them with statistical software at $\alpha = .05$ following the (a)–(d) protocol (scatter, dummy coding, tests/intervals, $p$ values).

</template>
<template #vi>

Các bài tập cuối mục 11.2.1–11.2.4 (hồi quy biến giả cho DC2 theo chất huy động, MDA/cytochrome-P-450, methadone/QTc, và CoaguChek so với aPTT bệnh viện theo nhóm thuốc) và 11.3.1–11.3.3 (hồi quy từng bước cho gánh nặng chăm sóc, độ mở miệng, và gây hấn phản ứng) dùng bảng dữ liệu lớn giữ trong sách in; người học nên chạy bằng phần mềm thống kê ở $\alpha = 0{,}05$ theo quy trình (a)–(d) (vẽ phân tán, mã hóa biến giả, kiểm định/khoảng, trị số $p$).

</template>
</Parallel>

</CalloutBox>
