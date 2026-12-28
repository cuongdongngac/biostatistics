---
title: "Chapter 7: Hypothesis Testing (Part 2)"
description: "Chương 7: Kiểm định giả thuyết (Phần 2) — tỷ lệ, phương sai, sai lầm loại II, lực kiểm định, cỡ mẫu và tóm tắt"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiểm định giả thuyết (Phần 1)</span><span class=\"nav-en\">Hypothesis Testing (Part 1)</span></span>"
  link: "/ch07/kiem-dinh-gia-thuyet"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 8</span><span class=\"nav-en\">Chapter 8</span></span>"
  link: "/ch08/phan-tich-phuong-sai"
---

<BiHeading anchor="ty-le-mot-quan-the" en="7.5 Hypothesis Testing: A Single Population Proportion" vi="7.5 Kiểm định giả thuyết: tỷ lệ một quần thể" />

<Parallel>
<template #en>

Tests of a population proportion follow the same logic as tests of means whenever the normal approximation applies (Section 5.5 conditions). Both one- and two-sided tests are possible. With a sample large enough for the central limit theorem, the test statistic is

$$z = \frac{\hat{p} - p_0}{\sqrt{p_0q_0/n}} \tag{7.5.1}$$

approximately standard normal when $H_0$ is true. Note that the hypothesized $p_0$ (not $\hat{p}$) is used in the standard error, because the whole test assumes $H_0$ is true.

**Example 7.5.1 (impaired fasting glucose).** Wagenknecht et al. found 24 of 301 Hispanic women in San Antonio with impaired fasting glucose (IFG), $\hat{p} = 24/301 = .080$, against a cited population figure of 6.3%. Testing $H_0: p \le .063$ versus $H_A: p > .063$ at $\alpha = .05$ (critical value 1.645): $z = (.080 - .063)/\sqrt{.063(.937)/301} = 1.21 < 1.645$, so $H_0$ is not rejected — no evidence that prevalence exceeds 6.3% (hand $p \approx .113$; MINITAB reports $z = 1.19$, $p = .116$; NCSS with continuity correction reports $z = 1.0763$, $p = .1409$). The book's Figure 7.5.1 shows MINITAB and partial NCSS outputs reproduced as text tables, so no figure image is shown here.

</template>
<template #vi>

Kiểm định tỷ lệ quần thể (population proportion) tuân cùng logic như kiểm định số trung bình mỗi khi xấp xỉ chuẩn áp dụng được (điều kiện ở Mục 5.5). Có thể kiểm định một phía hoặc hai phía. Với mẫu đủ lớn cho định lý giới hạn trung tâm, thống kê kiểm định là

$$z = \frac{\hat{p} - p_0}{\sqrt{p_0q_0/n}} \tag{7.5.1}$$

xấp xỉ chuẩn tắc khi $H_0$ đúng. Lưu ý sai số chuẩn dùng $p_0$ giả định (không phải $\hat{p}$), vì toàn bộ kiểm định đặt trên giả thiết $H_0$ đúng.

**Ví dụ 7.5.1 (đường huyết đói suy giảm).** Wagenknecht và cộng sự ghi nhận 24 trong 301 phụ nữ Hispanic ở San Antonio có đường huyết đói suy giảm (IFG), $\hat{p} = 24/301 = .080$, so với con số quần thể được trích dẫn 6.3%. Kiểm định $H_0: p \le .063$ đối $H_A: p > .063$ ở $\alpha = .05$ (tới hạn 1.645): $z = (.080 - .063)/\sqrt{.063(.937)/301} = 1.21 < 1.645$ nên không bác bỏ $H_0$ — chưa có bằng chứng tỷ lệ hiện mắc (prevalence) vượt 6.3% (tính tay $p \approx .113$; MINITAB báo $z = 1.19$, $p = .116$; NCSS có hiệu chỉnh liên tục báo $z = 1.0763$, $p = .1409$). Hình 7.5.1 trong sách là kết quả MINITAB và một phần NCSS được trích dạng bảng chữ, nên không đặt ảnh hình ở đây.

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.5: 7.5.1 cesarean on demand among 295 Flemish gynecologists (90 events), test $< 35$% at $\alpha = .05$; 7.5.2 overweight/obesity among 2428 boys (461 events), test $> 15$% at $\alpha = .05$; 7.5.3 weekly binge eating among 50 Fijian women (5 events), test $< 20$% at $\alpha = .05$; 7.5.4–7.5.6 questionnaire of 250 gynecologists (175 prefer curettage; 25 saw elevated lead; 238 warn smokers), test $> 60$%, $< 15$%, $> 90$% respectively.

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.5: 7.5.1 mổ lấy thai theo yêu cầu trong 295 bác sĩ sản phụ khoa vùng Flanders (90 ca), kiểm định $< 35$% ở $\alpha = .05$; 7.5.2 thừa cân/béo phì trong 2428 bé trai (461 ca), kiểm định $> 15$% ở $\alpha = .05$; 7.5.3 ăn vô độ hằng tuần trong 50 phụ nữ Fiji (5 ca), kiểm định $< 20$% ở $\alpha = .05$; 7.5.4–7.5.6 bảng hỏi 250 bác sĩ sản phụ khoa (175 chuộng nạo; 25 gặp chì cao; 238 cảnh báo thai phụ hút thuốc), kiểm định lần lượt $> 60$%, $< 15$%, $> 90$%.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="hieu-hai-ty-le" en="7.6 Hypothesis Testing: The Difference Between Two Population Proportions" vi="7.6 Kiểm định giả thuyết: hiệu hai tỷ lệ quần thể" />

<Parallel>
<template #en>

The most common test is $H_0: p_1 - p_2 = 0$ (other differences possible; one- or two-sided). Under $H_0$ the two proportions are equal, justifying a pooled estimate of the common proportion,

$$\bar{p} = \frac{x_1 + x_2}{n_1 + n_2}, \tag{7.6.1}$$

where $x_1, x_2$ are the numbers possessing the characteristic. The test statistic

$$z = \frac{(\hat{p}_1 - \hat{p}_2) - (p_1 - p_2)_0}{\sqrt{\bar{p}(1 - \bar{p})(1/n_1 + 1/n_2)}} \tag{7.6.2}$$

is approximately standard normal when $H_0$ is true.

**Example 7.6.1 (Noonan syndrome stature).** Of 44 females, 24 fell below the third percentile of adult female height ($\hat{p}_F = .545$); of 29 males, 11 fell below the male third percentile ($\hat{p}_M = .379$). Testing whether females are more likely below the cutoff, $H_0: p_F \le p_M$ versus $H_A: p_F > p_M$ at $\alpha = .05$ (critical value 1.645): $\bar{p} = 35/73 = .479$, $z = 1.39 < 1.645$ ($p = .0823$), so $H_0$ is not rejected — possibly no sex difference (MINITAB reports $z = 1.39$, $p = .082$). The book's Figure 7.6.1 shows MINITAB and NCSS outputs reproduced as text, so no figure image is shown here.

</template>
<template #vi>

Kiểm định thường gặp nhất là $H_0: p_1 - p_2 = 0$ (cũng có thể kiểm định hiệu khác 0; một phía hoặc hai phía). Dưới $H_0$ hai tỷ lệ bằng nhau, nên gộp hai mẫu để ước lượng tỷ lệ chung,

$$\bar{p} = \frac{x_1 + x_2}{n_1 + n_2}, \tag{7.6.1}$$

trong đó $x_1, x_2$ là số ca mang đặc tính. Thống kê kiểm định

$$z = \frac{(\hat{p}_1 - \hat{p}_2) - (p_1 - p_2)_0}{\sqrt{\bar{p}(1 - \bar{p})(1/n_1 + 1/n_2)}} \tag{7.6.2}$$

xấp xỉ chuẩn tắc khi $H_0$ đúng.

**Ví dụ 7.6.1 (tầm vóc hội chứng Noonan).** Trong 44 nữ, 24 người thấp dưới bách phân vị thứ ba của chiều cao nữ trưởng thành ($\hat{p}_F = .545$); trong 29 nam, 11 người thấp dưới bách phân vị thứ ba của nam ($\hat{p}_M = .379$). Kiểm định xem nữ có dễ thấp hơn không, $H_0: p_F \le p_M$ đối $H_A: p_F > p_M$ ở $\alpha = .05$ (tới hạn 1.645): $\bar{p} = 35/73 = .479$, $z = 1.39 < 1.645$ ($p = .0823$) nên không bác bỏ $H_0$ — có thể không khác biệt theo giới (MINITAB báo $z = 1.39$, $p = .082$). Hình 7.6.1 trong sách là kết quả MINITAB và NCSS được trích dạng chữ, nên không đặt ảnh hình ở đây.

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.6: 7.6.1 poor/very-poor self-rated health in Hong Kong current (72/1222) versus former (30/282) male smokers, test difference at $\alpha = .01$; 7.6.2 PTSD in 175 fathers (28 cases) versus 180 mothers (43 cases), test fathers less likely at $\alpha = .05$; 7.6.3 diabetes at baseline in 529 hemodialysis (249) versus 326 peritoneal dialysis (134) patients, test difference at $\alpha = .05$; 7.6.4 overweight in males (21/150) versus females (48/200), test difference at $\alpha = .05$.

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.6: 7.6.1 tự đánh giá sức khỏe kém/rất kém ở nam Hồng Kông đang hút (72/1222) đối đã bỏ (30/282), kiểm định khác nhau ở $\alpha = .01$; 7.6.2 PTSD ở 175 người cha (28 ca) đối 180 người mẹ (43 ca), kiểm định cha ít hơn ở $\alpha = .05$; 7.6.3 đái tháo đường lúc nền ở 529 bệnh nhân lọc máu chu kỳ (249 ca) đối 326 bệnh nhân lọc màng bụng (134 ca), kiểm định khác nhau ở $\alpha = .05$; 7.6.4 thừa cân ở nam (21/150) đối nữ (48/200), kiểm định khác nhau ở $\alpha = .05$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="phuong-sai-mot-quan-the" en="7.7 Hypothesis Testing: A Single Population Variance" vi="7.7 Kiểm định giả thuyết: phương sai một quần thể" />

<Parallel>
<template #en>

For a simple random sample from a normally distributed population, hypotheses about $\sigma^2$ use

$$\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2} \tag{7.7.1}$$

distributed as chi-square with $n - 1$ df when $H_0$ is true. (A problem stated in terms of $\sigma$ is squared first.)

**Example 7.7.1 (IGF-I variance).** Wilkins et al. measured insulin-like growth factor (IGF-I) in 16 children with large burns; $s^2 = 670.81$. Testing $H_0: \sigma^2 = 600$ versus $H_A: \sigma^2 \ne 600$ at $\alpha = .05$: critical values are 6.262 and 27.488 on 15 df (<FigRef figs="7.7.1">Fig. 7.7.1</FigRef>); $\chi^2 = 15(670.81)/600 = 16.77$ lies between them, so $H_0$ is not rejected — the variance may be 600 (MINITAB reports $\chi^2 = 16.77$, df $= 15$, $p = .666$, with 95% CI for $\sigma$ of 19.1 to 40.1; the book's Figure 7.7.2 is this output as text, so no figure image is shown here). For two-sided tests with the asymmetric chi-square distribution, report the one-sided *p* value with the direction of departure ($p > .05$ here) rather than doubling. One-sided tests follow by logical modification.

</template>
<template #vi>

Với mẫu ngẫu nhiên đơn giản từ quần thể phân phối chuẩn, giả thuyết về $\sigma^2$ dùng

$$\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2} \tag{7.7.1}$$

tuân theo phân phối khi-bình-phương với $n - 1$ df khi $H_0$ đúng. (Bài phát biểu theo $\sigma$ thì bình phương trước.)

**Ví dụ 7.7.1 (phương sai IGF-I).** Wilkins và cộng sự đo yếu tố tăng trưởng giống insulin (IGF-I) ở 16 trẻ bỏng nặng; $s^2 = 670.81$. Kiểm định $H_0: \sigma^2 = 600$ đối $H_A: \sigma^2 \ne 600$ ở $\alpha = .05$: tới hạn là 6.262 và 27.488 trên 15 df (<FigRef figs="7.7.1">Hình 7.7.1</FigRef>); $\chi^2 = 15(670.81)/600 = 16.77$ nằm giữa nên không bác bỏ $H_0$ — phương sai có thể là 600 (MINITAB báo $\chi^2 = 16.77$, df $= 15$, $p = .666$, kèm khoảng tin cậy 95% của $\sigma$ từ 19.1 đến 40.1; Hình 7.7.2 trong sách chính là kết quả này dạng chữ nên không đặt ảnh hình ở đây). Với kiểm định hai phía trên phân phối khi-bình-phương bất đối xứng, báo cáo *p* một phía kèm hướng lệch ($p > .05$ ở đây) thay vì nhân đôi. Kiểm định một phía suy biến tương tự.

</template>
</Parallel>

<figure id="fig-7-7-1" data-figs="7.7.1">
  <img src="/figs/ch07/fig-7-7-1.png" alt="Fig. 7.7.1 Rejection and nonrejection regions for Example 7.7.1" />
  <figcaption><strong>Fig. 7.7.1</strong> Rejection and nonrejection regions for Example 7.7.1.<br><strong>Hình 7.7.1</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.7.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.7: 7.7.2 systemic vascular resistance in 9 TGA subjects ($s = 28$), test $\sigma^2 \ne 700$ at $\alpha = .10$; 7.7.3 vital capacity of 10 patients ($s^2 = .75$), test $\sigma^2 = 1.00$ at $\alpha = .05$; 7.7.4 hemoglobin of 20 leukemic children ($s^2 = 5$), test $\sigma^2 > 4$ at $\alpha = .05$; 7.7.5 emotional-tension scores of 25 administrators ($s^2 = 30$), test $\sigma^2 > 25$ at $\alpha = .05$.

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.7: 7.7.2 sức cản mạch hệ thống ở 9 bệnh nhân TGA ($s = 28$), kiểm định $\sigma^2 \ne 700$ ở $\alpha = .10$; 7.7.3 dung tích sống của 10 bệnh nhân ($s^2 = .75$), kiểm định $\sigma^2 = 1.00$ ở $\alpha = .05$; 7.7.4 hemoglobin của 20 trẻ bạch cầu cấp ($s^2 = 5$), kiểm định $\sigma^2 > 4$ ở $\alpha = .05$; 7.7.5 điểm căng thẳng cảm xúc của 25 nhà quản lý ($s^2 = 30$), kiểm định $\sigma^2 > 25$ ở $\alpha = .05$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="ty-so-hai-phuong-sai" en="7.8 Hypothesis Testing: The Ratio of Two Population Variances" vi="7.8 Kiểm định giả thuyết: tỷ số hai phương sai quần thể" />

<Parallel>
<template #en>

The *t* procedures assume equal population variances, and the variance ratio test judges whether sample variances differ more than chance allows. Testing equality of $\sigma_1^2$ and $\sigma_2^2$ is testing that their ratio is 1, with statistic

$$\text{V.R.} = \frac{s_1^2}{s_2^2} \tag{7.8.1}$$

distributed as $F$ (numerator df $n_1 - 1$, denominator df $n_2 - 1$) when $H_0$ is true. Convention: for a two-sided test put the larger $s^2$ in the numerator and use the $\alpha/2$ critical value; for a one-sided test the numerator follows $H_0$ (e.g. $H_0: \sigma_1^2 \le \sigma_2^2$ gives $\text{V.R.} = s_1^2/s_2^2$). Reject $H_0$ if V.R. reaches the $F$ critical value.

**Example 7.8.1 (meniscal repair).** Borden et al. compared load at failure (N): FasT-FIX ($s_1 = 30.62$) versus vertical suture ($s_2 = 11.37$), $n_1 = n_2 = 6$. Testing $H_0: \sigma_1^2 \le \sigma_2^2$ versus $H_A: \sigma_1^2 > \sigma_2^2$ at $\alpha = .05$ (critical value $F = 5.05$ on 5 and 5 df; <FigRef figs="7.8.1">Fig. 7.8.1</FigRef>): V.R. $= 30.62^2/11.37^2 = 7.25 \ge 5.05$, so $H_0$ is rejected ($p < .05$): failure-load variability is higher with FasT-FIX.

**Example 7.8.2 (checking the equal-variance assumption).** For the pressure data of Example 7.3.2, MINITAB (F-test and modified Levene's test), SPSS (Levene's test), and SAS (folded $F = 2.17$, $p = .2626$) all give $p > .05$ (the book's Figure 7.8.2 tabulates these as text), so equal variances are assumed before the *t* test. These program tests are generally superior to the variance ratio test.

</template>
<template #vi>

Các thủ tục *t* giả định phương sai quần thể bằng nhau, và kiểm định tỷ số phương sai (variance ratio test) xét xem các phương sai mẫu khác nhau quá mức ngẫu nhiên cho phép hay không. Kiểm định bằng nhau của $\sigma_1^2$ và $\sigma_2^2$ chính là kiểm định tỷ số của chúng bằng 1, với thống kê

$$\text{V.R.} = \frac{s_1^2}{s_2^2} \tag{7.8.1}$$

tuân theo phân phối $F$ (df tử số $n_1 - 1$, df mẫu số $n_2 - 1$) khi $H_0$ đúng. Quy ước: kiểm định hai phía đặt $s^2$ lớn hơn ở tử số và dùng tới hạn $\alpha/2$; kiểm định một phía đặt tử số theo $H_0$ (ví dụ $H_0: \sigma_1^2 \le \sigma_2^2$ cho $\text{V.R.} = s_1^2/s_2^2$). Bác bỏ $H_0$ nếu V.R. đạt tới hạn $F$.

**Ví dụ 7.8.1 (khâu sụn chêm).** Borden và cộng sự so sánh tải lúc hỏng (N): FasT-FIX ($s_1 = 30.62$) đối khâu dọc ($s_2 = 11.37$), $n_1 = n_2 = 6$. Kiểm định $H_0: \sigma_1^2 \le \sigma_2^2$ đối $H_A: \sigma_1^2 > \sigma_2^2$ ở $\alpha = .05$ (tới hạn $F = 5.05$ trên 5 và 5 df; <FigRef figs="7.8.1">Hình 7.8.1</FigRef>): V.R. $= 30.62^2/11.37^2 = 7.25 \ge 5.05$ nên bác bỏ $H_0$ ($p < .05$): biến thiên tải lúc hỏng cao hơn với FasT-FIX.

**Ví dụ 7.8.2 (kiểm tra giả định đẳng phương sai).** Với dữ liệu áp lực ở Ví dụ 7.3.2, MINITAB (F-test và Levene hiệu chỉnh), SPSS (Levene) và SAS (folded $F = 2.17$, $p = .2626$) đều cho $p > .05$ (Hình 7.8.2 trong sách liệt kê các kết quả này dạng chữ), nên giả định phương sai bằng nhau trước kiểm định *t*. Các test của phần mềm nhìn chung ưu việt hơn kiểm định tỷ số phương sai.

</template>
</Parallel>

<figure id="fig-7-8-1" data-figs="7.8.1">
  <img src="/figs/ch07/fig-7-8-1.png" alt="Fig. 7.8.1 Rejection and nonrejection regions, Example 7.8.1" />
  <figcaption><strong>Fig. 7.8.1</strong> Rejection and nonrejection regions, Example 7.8.1.<br><strong>Hình 7.8.1</strong> Miền bác bỏ và miền không bác bỏ, Ví dụ 7.8.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.8: 7.8.1 spinal canal dimension (discectomy $s = 3.1$, $n = 30$; control $s = 2.8$, $n = 45$), test larger variance in symptomatic subjects at $\alpha = .05$; 7.8.3 anxiety scores (males $n = 16$, $s^2 = 150$; females $n = 21$, $s^2 = 275$), test larger variance in females at $\alpha = .05$; 7.8.4 ciliary beat frequency (exposed $s^2 = 3400$ versus control $1200$, $n = 11$ each), test difference at $\alpha = .05$; 7.8.5 pain-relief duration ($s_1^2 = 64$ versus $s_2^2 = 16$, $n = 13$ each), test equality at $\alpha = .05$.

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.8: 7.8.1 kích thước ống sống (nhóm mổ $s = 3.1$, $n = 30$; nhóm chứng $s = 2.8$, $n = 45$), kiểm định phương sai lớn hơn ở người có triệu chứng ở $\alpha = .05$; 7.8.3 điểm lo âu (nam $n = 16$, $s^2 = 150$; nữ $n = 21$, $s^2 = 275$), kiểm định phương sai lớn hơn ở nữ ở $\alpha = .05$; 7.8.4 tần số đập lông chuyển (phơi nhiễm $s^2 = 3400$ đối chứng $1200$, mỗi nhóm $n = 11$), kiểm định khác nhau ở $\alpha = .05$; 7.8.5 thời gian giảm đau ($s_1^2 = 64$ đối $s_2^2 = 16$, mỗi nhóm $n = 13$), kiểm định bằng nhau ở $\alpha = .05$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="sai-lam-loai-ii-va-luc-kiem-dinh" en="7.9 The Type II Error and the Power of a Test" vi="7.9 Sai lầm loại II và lực kiểm định" />

<Parallel>
<template #en>

For a given test, $\alpha$ is a single number fixed in advance, but $\beta$ takes many values: if $H_0: \mu = \mu_0$ is false, $\beta$ depends on (1) the true parameter value, (2) the hypothesized value, (3) $\alpha$, and (4) $n$. The power of a test, $1 - \beta$, is the probability of rejecting a false $H_0$, computable for each alternative value; plotting power against alternatives gives the power function and its graph, the power curve. The complement, plotting $\beta$, is the operating characteristic (OC) curve.

**Example 7.9.1 (two-sided power).** With $\sigma = 3.6$, $n = 100$, $H_0: \mu = 17.5$ versus $H_A: \mu \ne 17.5$ at $\alpha = .05$, the critical values of $\bar{x}$ are $\bar{x}_L = 17.5 - 1.96(3.6/\sqrt{100}) = 16.79$ and $\bar{x}_U = 18.21$. If the true mean is $\mu = 16.5$, $\beta$ is the area under $f(\bar{x}_1)$ between 16.79 and 18.21, $\beta = .2090$, so power $= 1 - .2090 = .7910$ (<FigRef figs="7.9.1">Fig. 7.9.1</FigRef>). Alternatives nearer $\mu_0$ give larger $\beta$ (Table 7.9.1 in the book):

| True $\mu$ | $\beta$ | $1 - \beta$ |
|---|---|---|
| 16.0 | 0.0143 | 0.9857 |
| 16.5 | 0.2090 | 0.7910 |
| 17.0 | 0.7190 | 0.2810 |
| 18.0 | 0.7190 | 0.2810 |
| 18.5 | 0.2090 | 0.7910 |
| 19.0 | 0.0143 | 0.9857 |

The two-sided power curve is V-shaped (<FigRef figs="7.9.2">Fig. 7.9.2</FigRef>): narrow when the test discriminates well, wide when it discriminates poorly. Because $\beta$ is usually larger than $\alpha$, a rejected $H_0$ is more conclusive than a non-rejected one.

**Example 7.9.2 (one-sided power).** Machine-task time: $\sigma = 15$, $n = 20$, $H_0: \mu \ge 65$ versus $H_A: \mu < 65$ at $\alpha = .01$. For the alternative $\mu = 55$, $\beta = .2743$ and power $= .7257$ (<FigRef figs="7.9.3">Fig. 7.9.3</FigRef>). Plotting power over alternatives gives an elongated (reverse) S curve when the rejection region is in the upper (lower) tail (<FigRef figs="7.9.4">Fig. 7.9.4</FigRef>).

</template>
<template #vi>

Với một kiểm định cho trước, $\alpha$ là một số duy nhất ấn định trước, nhưng $\beta$ nhận nhiều giá trị: nếu $H_0: \mu = \mu_0$ sai, $\beta$ phụ thuộc (1) giá trị thực của tham số, (2) giá trị giả định, (3) $\alpha$ và (4) $n$. Lực kiểm định (power), $1 - \beta$, là xác suất bác bỏ một $H_0$ sai, tính được cho từng giá trị đối; vẽ lực theo các giá trị đối cho hàm lực (power function) và đồ thị của nó, đường cong lực (power curve). Đồ thị bù, vẽ $\beta$, là đường cong đặc tính vận hành (OC).

**Ví dụ 7.9.1 (lực hai phía).** Với $\sigma = 3.6$, $n = 100$, $H_0: \mu = 17.5$ đối $H_A: \mu \ne 17.5$ ở $\alpha = .05$, các tới hạn của $\bar{x}$ là $\bar{x}_L = 17.5 - 1.96(3.6/\sqrt{100}) = 16.79$ và $\bar{x}_U = 18.21$. Nếu số trung bình thực là $\mu = 16.5$, $\beta$ là diện tích dưới $f(\bar{x}_1)$ giữa 16.79 và 18.21, $\beta = .2090$, nên lực $= 1 - .2090 = .7910$ (<FigRef figs="7.9.1">Hình 7.9.1</FigRef>). Các giá trị đối càng gần $\mu_0$ thì $\beta$ càng lớn (Bảng 7.9.1 trong sách):

| $\mu$ thực | $\beta$ | $1 - \beta$ |
|---|---|---|
| 16.0 | 0.0143 | 0.9857 |
| 16.5 | 0.2090 | 0.7910 |
| 17.0 | 0.7190 | 0.2810 |
| 18.0 | 0.7190 | 0.2810 |
| 18.5 | 0.2090 | 0.7910 |
| 19.0 | 0.0143 | 0.9857 |

Đường cong lực hai phía có dạng chữ V (<FigRef figs="7.9.2">Hình 7.9.2</FigRef>): hẹp khi kiểm định phân biệt tốt, rộng khi phân biệt kém. Vì $\beta$ thường lớn hơn $\alpha$, bác bỏ $H_0$ có tính kết luận cao hơn không bác bỏ.

**Ví dụ 7.9.2 (lực một phía).** Thời gian thao tác máy: $\sigma = 15$, $n = 20$, $H_0: \mu \ge 65$ đối $H_A: \mu < 65$ ở $\alpha = .01$. Với giá trị đối $\mu = 55$, $\beta = .2743$ và lực $= .7257$ (<FigRef figs="7.9.3">Hình 7.9.3</FigRef>). Vẽ lực theo các giá trị đối cho đường cong chữ S kéo dài (hoặc ngược lại) khi miền bác bỏ ở đuôi trên (dưới) (<FigRef figs="7.9.4">Hình 7.9.4</FigRef>).

</template>
</Parallel>

<figure id="fig-7-9-1" data-figs="7.9.1">
  <img src="/figs/ch07/fig-7-9-1.png" alt="Fig. 7.9.1 Size of beta for selected alternative values, Example 7.9.1" />
  <figcaption><strong>Fig. 7.9.1</strong> Size of &beta; for selected alternative values, Example 7.9.1.<br><strong>Hình 7.9.1</strong> Độ lớn của &beta; cho các giá trị đối chọn lọc, Ví dụ 7.9.1.</figcaption>
</figure>

<figure id="fig-7-9-2" data-figs="7.9.2">
  <img src="/figs/ch07/fig-7-9-2.png" alt="Fig. 7.9.2 Power curve for Example 7.9.1" />
  <figcaption><strong>Fig. 7.9.2</strong> Power curve for Example 7.9.1.<br><strong>Hình 7.9.2</strong> Đường cong lực cho Ví dụ 7.9.1.</figcaption>
</figure>

<figure id="fig-7-9-3" data-figs="7.9.3">
  <img src="/figs/ch07/fig-7-9-3.png" alt="Fig. 7.9.3 Beta calculated for mu = 55" />
  <figcaption><strong>Fig. 7.9.3</strong> &beta; calculated for &mu; = 55.<br><strong>Hình 7.9.3</strong> &beta; tính cho &mu; = 55.</figcaption>
</figure>

<figure id="fig-7-9-4" data-figs="7.9.4">
  <img src="/figs/ch07/fig-7-9-4.png" alt="Fig. 7.9.4 Power curve for Example 7.9.2" />
  <figcaption><strong>Fig. 7.9.4</strong> Power curve for Example 7.9.2.<br><strong>Hình 7.9.4</strong> Đường cong lực cho Ví dụ 7.9.2.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Exercises 7.9.1–7.9.3 ask for constructing and graphing the power function: 7.9.1 $H_0: \mu \le 516$, $H_A: \mu > 516$, $n = 16$, $\sigma = 32$, $\alpha = .05$; 7.9.2 $H_0: \mu = 3$, $H_A: \mu \ne 3$, $n = 100$, $\sigma = 1$, $\alpha = .05$; 7.9.3 $H_0: \mu \le 4.25$, $H_A: \mu > 4.25$, $n = 81$, $\sigma = 1.8$, $\alpha = .01$.

</template>
<template #vi>

Các bài 7.9.1–7.9.3 yêu cầu dựng và vẽ hàm lực: 7.9.1 $H_0: \mu \le 516$, $H_A: \mu > 516$, $n = 16$, $\sigma = 32$, $\alpha = .05$; 7.9.2 $H_0: \mu = 3$, $H_A: \mu \ne 3$, $n = 100$, $\sigma = 1$, $\alpha = .05$; 7.9.3 $H_0: \mu \le 4.25$, $H_A: \mu > 4.25$, $n = 81$, $\sigma = 1.8$, $\alpha = .01$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="co-mau-kiem-soat-sai-lam-loai-ii" en="7.10 Determining Sample Size to Control Type II Errors" vi="7.10 Xác định cỡ mẫu để kiểm soát sai lầm loại II" />

<Parallel>
<template #en>

Chapter 6 sized samples for confidence (controlling $\alpha$ only). To control both errors, return to Example 7.9.2: $H_0: \mu \ge 65$ versus $H_A: \mu < 65$, $\sigma = 15$, $\alpha = .01$, and require $\beta = .05$ when the true mean is $\mu_1 = 55$. Writing the unknown critical value $C$ from both sampling distributions,

$$C = \mu_0 - z_0\sigma/\sqrt{n} = \mu_1 + z_1\sigma/\sqrt{n} \tag{7.10.1--2}$$

(<FigRef figs="7.10.1">Fig. 7.10.1</FigRef>), and solving,

$$n = \left[\frac{(z_0 + z_1)\sigma}{\mu_0 - \mu_1}\right]^2 \tag{7.10.3}$$

with $z_0 = 2.33$ (area .01 to the left) and $z_1 = 1.645$ (area .05 to the right): $n = [(3.975)(15)/10]^2 = 35.55 \to 36$. The critical value $C = 65 - 2.33(15)/6 = 59.175$ (equivalently $55 + 1.645(15)/6 = 59.11$, difference by rounding), giving the rule: with $n = 36$, reject $H_0$ if $\bar{x} < 59.175$. The development covers the mean only, but the concepts extend to other parameters.

</template>
<template #vi>

Chương 6 xác định cỡ mẫu cho khoảng tin cậy (chỉ kiểm soát $\alpha$). Để kiểm soát cả hai sai lầm, quay lại Ví dụ 7.9.2: $H_0: \mu \ge 65$ đối $H_A: \mu < 65$, $\sigma = 15$, $\alpha = .01$, và yêu cầu $\beta = .05$ khi số trung bình thực là $\mu_1 = 55$. Viết giá trị tới hạn chưa biết $C$ từ cả hai phân phối chọn mẫu,

$$C = \mu_0 - z_0\sigma/\sqrt{n} = \mu_1 + z_1\sigma/\sqrt{n} \tag{7.10.1--2}$$

(<FigRef figs="7.10.1">Hình 7.10.1</FigRef>), rồi giải ra,

$$n = \left[\frac{(z_0 + z_1)\sigma}{\mu_0 - \mu_1}\right]^2 \tag{7.10.3}$$

với $z_0 = 2.33$ (diện tích .01 bên trái) và $z_1 = 1.645$ (diện tích .05 bên phải): $n = [(3.975)(15)/10]^2 = 35.55 \to 36$. Giá trị tới hạn $C = 65 - 2.33(15)/6 = 59.175$ (hay $55 + 1.645(15)/6 = 59.11$, chênh do làm tròn), cho quy tắc: với $n = 36$, bác bỏ $H_0$ nếu $\bar{x} < 59.175$. Cách xây dựng chỉ xét số trung bình, nhưng khái niệm mở rộng được cho các tham số khác.

</template>
</Parallel>

<figure id="fig-7-10-1" data-figs="7.10.1">
  <img src="/figs/ch07/fig-7-10-1.png" alt="Fig. 7.10.1 Graphic representation of relationships in determination of sample size" />
  <figcaption><strong>Fig. 7.10.1</strong> Graphic representation of relationships in determination of sample size to control both type I and type II errors.<br><strong>Hình 7.10.1</strong> Minh họa quan hệ khi xác định cỡ mẫu để kiểm soát cả sai lầm loại I và loại II.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Exercises 7.10.1–7.10.3 (find $n$ and $C$ with decision rule): 7.10.1 $H_0: \mu = 516$, $H_A: \mu > 516$, $\sigma = 32$, $n = 16$ context, $\mu_1 = 520$, $\alpha = .05$, $\beta = .10$; 7.10.2 $H_0: \mu \le 4.500$, $H_A: \mu > 4.500$, $\sigma = .020$, $\mu_1 = 4.52$, $\alpha = .01$, $\beta = .05$; 7.10.3 $H_0: \mu \le 4.25$, $H_A: \mu > 4.25$, $\sigma = 1.8$, $\mu_1 = 5.00$, $\alpha = .01$, $\beta = .03$.

</template>
<template #vi>

Các bài 7.10.1–7.10.3 (tìm $n$ và $C$ kèm quy tắc quyết định): 7.10.1 $H_0: \mu = 516$, $H_A: \mu > 516$, $\sigma = 32$ (ngữ cảnh $n = 16$), $\mu_1 = 520$, $\alpha = .05$, $\beta = .10$; 7.10.2 $H_0: \mu \le 4.500$, $H_A: \mu > 4.500$, $\sigma = .020$, $\mu_1 = 4.52$, $\alpha = .01$, $\beta = .05$; 7.10.3 $H_0: \mu \le 4.25$, $H_A: \mu > 4.25$, $\sigma = 1.8$, $\mu_1 = 5.00$, $\alpha = .01$, $\beta = .03$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tom-tat-chuong" en="7.11 Chapter Summary" vi="7.11 Tóm tắt chương" />

<Parallel>
<template #en>

This chapter presented the general concepts of hypothesis testing via a ten-step procedure: (1) data, (2) assumptions, (3) hypotheses, (4) test statistic, (5) its distribution, (6) decision rule, (7) calculation, (8) statistical decision, (9) conclusion, and (10) *p* value. Specific tests were developed with worked examples: one population mean (*z*/*t*), difference of two means (known variances, pooled *t*, Cochran $t'$, large-sample *z*), paired comparisons, one and two population proportions, one population variance (chi-square), and the ratio of two variances ($F$). The chapter closed with the power of a test and sample-size determination controlling both error types. Key formulas (7.1.1–7.10.3) mirror the book's summary table, with identical notation in both columns above.

</template>
<template #vi>

Chương này trình bày khái niệm tổng quát của kiểm định giả thuyết qua quy trình 10 bước: (1) dữ liệu, (2) giả định, (3) giả thuyết, (4) thống kê kiểm định, (5) phân phối của nó, (6) quy tắc quyết định, (7) tính toán, (8) quyết định thống kê, (9) kết luận và (10) giá trị *p*. Các kiểm định cụ thể được xây dựng kèm ví dụ mẫu: một trung bình (*z*/*t*), hiệu hai trung bình (phương sai đã biết, *t* gộp, $t'$ Cochran, *z* mẫu lớn), so sánh cặp, một và hai tỷ lệ, một phương sai (khi-bình-phương) và tỷ số hai phương sai ($F$). Chương khép lại với lực kiểm định và xác định cỡ mẫu kiểm soát cả hai loại sai lầm. Các công thức chính (7.1.1–7.10.3) theo đúng bảng tóm tắt của sách, với ký hiệu giống hệt ở cả hai cột trên.

</template>
</Parallel>

<BiHeading anchor="pham-vi-bao-phu" en="Coverage Note" vi="Ghi chú phạm vi" />

<Parallel>
<template #en>

Coverage: all worked examples (7.2.1–7.2.5, 7.3.1–7.3.4, 7.4.1, 7.5.1, 7.6.1, 7.7.1, 7.8.1–7.8.2, 7.9.1–7.9.2, 7.10.1), all 15 diagram figures with images, key data tables (7.2.1 MRI days, 7.3.1 group means, 7.3.2 IgG means, 7.4.1 GBEF values summarized via $\bar{d}$/$s_d$, 7.9.1 beta table), and selected end-of-section exercises are included above. Not fully reproduced: complete exercise data tables (19 in 7.2, 12 in 7.3, 5 in 7.4, 6 in 7.5, 4 in 7.6, 7 in 7.7, 7 in 7.8, 3 in 7.9, 3 in 7.10), the Review Questions and Exercises 1–24 (including large data tables such as the 107-patient statin study), the formula-summary table (formulas appear inline in each section instead), and software dialog screenshots (Figures 7.2.6, 7.3.2–7.3.3, 7.4.2, 7.5.1, 7.6.1, 7.7.2, 7.8.2), which the source extracts as text and which are summarized numerically in the relevant sections.

</template>
<template #vi>

Phạm vi bao phủ: toàn bộ ví dụ mẫu (7.2.1–7.2.5, 7.3.1–7.3.4, 7.4.1, 7.5.1, 7.6.1, 7.7.1, 7.8.1–7.8.2, 7.9.1–7.9.2, 7.10.1), cả 15 hình biểu đồ có ảnh, các bảng số liệu chính (7.2.1 số ngày MRI, 7.3.1 trung bình nhóm, 7.3.2 trung bình IgG, 7.4.1 giá trị GBEF tóm tắt qua $\bar{d}$/$s_d$, 7.9.1 bảng beta) và bài tập chọn lọc cuối mỗi mục như trên. Chưa tái hiện đầy đủ: toàn bộ bảng số liệu bài tập (19 ở 7.2, 12 ở 7.3, 5 ở 7.4, 6 ở 7.5, 4 ở 7.6, 7 ở 7.7, 7 ở 7.8, 3 ở 7.9, 3 ở 7.10), Câu hỏi và Bài tập ôn tập 1–24 (gồm các bảng lớn như nghiên cứu statin 107 bệnh nhân), bảng tóm tắt công thức (các công thức đã nằm rải trong từng mục) và ảnh chụp hộp thoại phần mềm (Hình 7.2.6, 7.3.2–7.3.3, 7.4.2, 7.5.1, 7.6.1, 7.7.2, 7.8.2) mà bản trích chỉ cho dạng chữ và đã được tóm tắt số học trong các mục liên quan.

</template>
</Parallel>
