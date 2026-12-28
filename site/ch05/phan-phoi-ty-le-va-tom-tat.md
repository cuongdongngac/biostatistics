---
title: "Chapter 5: Sampling Distributions of Proportions and Summary (Part 2)"
description: "Chương 5 (phần 2): phân phối của tỷ lệ mẫu, hiệu hai tỷ lệ mẫu và tóm tắt chương"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân phối trung bình mẫu</span><span class=\"nav-en\">Sample Mean Distributions</span></span>"
  link: "/ch05/phan-phoi-mau"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ước lượng</span><span class=\"nav-en\">Estimation</span></span>"
  link: "/ch06/uoc-luong"
---

<BiHeading :level="1" anchor="chuong-5-tiep" en="Chapter 5 (continued): Distributions of Proportions and Summary" vi="Chương 5 (tiếp): Phân phối của tỷ lệ và Tóm tắt" />

<BiHeading anchor="phan-phoi-ty-le-mau" en="5.5 Distribution of the Sample Proportion" vi="5.5 Phân phối của tỷ lệ mẫu" />

<Parallel>
<template #en>

We now handle statistics from counts: the sample proportion $\hat{p}$. Example 5.5.1: NHANES 1999–2000 found 31% of U.S. adults 20–74 obese ($p = 0.31$). For $n = 150$, what is $P(\hat{p} \ge 0.40)$? This is a dichotomous (obese/not obese) binomial setting, but for large $n$ a normal approximation is more convenient.

Built like any sampling distribution (all possible samples, compute $\hat{p}$ each time), the distribution of $\hat{p}$ is approximately normal for large $n$ with

$$\mu_{\hat{p}} = p, \qquad \sigma_{\hat{p}}^2 = \frac{p(1-p)}{n}.$$

The normal approximation is used when both $np > 5$ and $n(1-p) > 5$. Probability questions use

$$z = \frac{\hat{p} - p}{\sqrt{p(1-p)/n}}.$$

Here $np = 46.5$ and $n(1-p) = 103.5$, so $\mu_{\hat{p}} = 0.31$ and $\sigma_{\hat{p}}^2 = 0.31 \times 0.69/150 = 0.001426$. Then $z = (0.40-0.31)/\sqrt{0.001426} = 2.38$; the right-tail area is $1 - 0.9913 = 0.0087$ — a rare event.

The **correction for continuity** improves the approximation of a discrete distribution by a continuous one. With $x = n\hat{p}$ successes, use $z_c = (x \pm 0.5)/n - p$ over the standard error (plus when $x < np$, minus when $x > np$). In the example it gives $P(\hat{p} \ge 0.40) = 0.0107$, close to $0.0087$; most software applies it automatically.

</template>
<template #vi>

Ta xét thống kê từ dữ liệu đếm: tỷ lệ mẫu (sample proportion) $\hat{p}$. Ví dụ 5.5.1: NHANES 1999–2000 cho thấy 31% người trưởng thành Hoa Kỳ 20–74 tuổi béo phì ($p = 0{,}31$). Với $n = 150$, $P(\hat{p} \ge 0{,}40)$ bằng bao nhiêu? Đây là biến nhị phân (béo phì/không béo phì) thuộc khung nhị thức (binomial), nhưng với $n$ lớn, xấp xỉ chuẩn (normal approximation) tiện hơn.

Xây dựng như mọi phân phối chọn mẫu (liệt kê mọi mẫu, tính $\hat{p}$ mỗi mẫu), phân phối của $\hat{p}$ xấp xỉ chuẩn khi $n$ lớn với

$$\mu_{\hat{p}} = p, \qquad \sigma_{\hat{p}}^2 = \frac{p(1-p)}{n}.$$

Dùng xấp xỉ chuẩn khi cả $np > 5$ và $n(1-p) > 5$. Câu hỏi xác suất dùng

$$z = \frac{\hat{p} - p}{\sqrt{p(1-p)/n}}.$$

Ở đây $np = 46{,}5$ và $n(1-p) = 103{,}5$, nên $\mu_{\hat{p}} = 0{,}31$ và $\sigma_{\hat{p}}^2 = 0{,}31 \times 0{,}69/150 = 0{,}001426$. Khi đó $z = (0{,}40-0{,}31)/\sqrt{0{,}001426} = 2{,}38$; diện tích đuôi phải là $1 - 0{,}9913 = 0{,}0087$ — một biến cố hiếm.

**Hiệu chỉnh liên tục** (correction for continuity) cải thiện việc xấp xỉ phân phối rời rạc bằng phân phối liên tục. Với $x = n\hat{p}$ ca "thành công", dùng $z_c = (x \pm 0{,}5)/n - p$ chia cho sai số chuẩn (cộng khi $x < np$, trừ khi $x > np$). Trong ví dụ cho $P(\hat{p} \ge 0{,}40) = 0{,}0107$, gần với $0{,}0087$; hầu hết phần mềm tự áp dụng hiệu chỉnh này.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 5.5.2.** Mikhail found 51% of low-income African-American women had adequate prenatal care ($p = 0.51$). For $n = 200$, $\mu_{\hat{p}} = 0.51$, $\sigma_{\hat{p}}^2 = 0.51 \times 0.49/200 = 0.00125$. Then $P(\hat{p} < 0.45) = P(z < -1.70) = 0.0446$.

</template>
<template #vi>

**Ví dụ 5.5.2.** Mikhail ghi nhận 51% phụ nữ Mỹ gốc Phi thu nhập thấp được chăm sóc tiền sản đầy đủ ($p = 0{,}51$). Với $n = 200$, $\mu_{\hat{p}} = 0{,}51$, $\sigma_{\hat{p}}^2 = 0{,}51 \times 0{,}49/200 = 0{,}00125$. Khi đó $P(\hat{p} < 0{,}45) = P(z < -1{,}70) = 0{,}0446$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="hieu-hai-ty-le" en="5.6 Distribution of the Difference Between Two Sample Proportions" vi="5.6 Phân phối của hiệu hai tỷ lệ mẫu" />

<Parallel>
<template #en>

For two dichotomous populations with proportions $p_1, p_2$ and independent samples $n_1, n_2$, the difference $\hat{p}_1 - \hat{p}_2$ is approximately normal with

$$\mu_{\hat{p}_1-\hat{p}_2} = p_1 - p_2, \qquad \sigma_{\hat{p}_1-\hat{p}_2}^2 = \frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2},$$

when $n_1p_1$, $n_1(1-p_1)$, $n_2p_2$, $n_2(1-p_2)$ are all above 5. Probability questions use

$$z = \frac{(\hat{p}_1 - \hat{p}_2) - (p_1 - p_2)}{\sqrt{p_1(1-p_1)/n_1 + p_2(1-p_2)/n_2}}.$$

</template>
<template #vi>

Với hai quần thể nhị phân có tỷ lệ $p_1, p_2$ và hai mẫu độc lập $n_1, n_2$, hiệu $\hat{p}_1 - \hat{p}_2$ xấp xỉ chuẩn với

$$\mu_{\hat{p}_1-\hat{p}_2} = p_1 - p_2, \qquad \sigma_{\hat{p}_1-\hat{p}_2}^2 = \frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2},$$

khi $n_1p_1$, $n_1(1-p_1)$, $n_2p_2$, $n_2(1-p_2)$ đều lớn hơn 5. Câu hỏi xác suất dùng

$$z = \frac{(\hat{p}_1 - \hat{p}_2) - (p_1 - p_2)}{\sqrt{p_1(1-p_1)/n_1 + p_2(1-p_2)/n_2}}.$$

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 5.6.1.** Back pain: 28% of white subjects ($p_1 = 0.28$), 21% of Hispanic subjects ($p_2 = 0.21$). With $n_1 = n_2 = 100$, the mean difference is $0.07$ and the variance is $0.28 \times 0.72/100 + 0.21 \times 0.79/100 = 0.003675$. For $\hat{p}_1 - \hat{p}_2 = 0.10$, $z = (0.10-0.07)/\sqrt{0.003675} = 0.49$; the right-tail area is $1 - 0.6879 = 0.3121$.

**Example 5.6.2.** Total tooth loss: 34% of adults 75+ ($p_1$), 26% of adults 65–74 ($p_2$). With $n_1 = 250$, $n_2 = 200$, the mean difference is $0.08$ and $z = (0.05-0.08)/\text{SE} = -0.70$; the left-tail area is $0.2420$ — the probability the observed difference is below 5 percentage points.

</template>
<template #vi>

**Ví dụ 5.6.1.** Đau lưng: 28% người da trắng ($p_1 = 0{,}28$), 21% người gốc Hispanic ($p_2 = 0{,}21$). Với $n_1 = n_2 = 100$, hiệu số trung bình là $0{,}07$ và phương sai là $0{,}28 \times 0{,}72/100 + 0{,}21 \times 0{,}79/100 = 0{,}003675$. Với $\hat{p}_1 - \hat{p}_2 = 0{,}10$, $z = (0{,}10-0{,}07)/\sqrt{0{,}003675} = 0{,}49$; diện tích đuôi phải là $1 - 0{,}6879 = 0{,}3121$.

**Ví dụ 5.6.2.** Mất toàn bộ răng: 34% người từ 75 tuổi trở lên ($p_1$), 26% người 65–74 tuổi ($p_2$). Với $n_1 = 250$, $n_2 = 200$, hiệu số trung bình là $0{,}08$ và $z = (0{,}05-0{,}08)/\text{SE} = -0{,}70$; diện tích đuôi trái là $0{,}2420$ — xác suất hiệu quan sát dưới 5 điểm phần trăm.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tom-tat-chuong" en="5.7 Summary" vi="5.7 Tóm tắt" />

<Parallel>
<template #en>

1. The distribution of a single sample mean ($\bar{x}$).
2. The distribution of the difference between two sample means ($\bar{x}_1 - \bar{x}_2$).
3. The distribution of a sample proportion ($\hat{p}$).
4. The distribution of the difference between two sample proportions ($\hat{p}_1 - \hat{p}_2$).

Summary of formulas: $z = (\bar{x}-\mu)/(\sigma/\sqrt{n})$ (5.3.1); $z = [(\bar{x}_1-\bar{x}_2)-(\mu_1-\mu_2)]/\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}$ (5.4.1); $z = (\hat{p}-p)/\sqrt{p(1-p)/n}$ (5.5.1) with continuity corrections (5.5.2–5.5.3); $z = [(\hat{p}_1-\hat{p}_2)-(p_1-p_2)]/\sqrt{p_1(1-p_1)/n_1+p_2(1-p_2)/n_2}$ (5.6.1). Master this material before proceeding.

</template>
<template #vi>

1. Phân phối của một số trung bình mẫu ($\bar{x}$).
2. Phân phối của hiệu hai số trung bình mẫu ($\bar{x}_1 - \bar{x}_2$).
3. Phân phối của một tỷ lệ mẫu ($\hat{p}$).
4. Phân phối của hiệu hai tỷ lệ mẫu ($\hat{p}_1 - \hat{p}_2$).

Tóm tắt công thức: $z = (\bar{x}-\mu)/(\sigma/\sqrt{n})$ (5.3.1); $z = [(\bar{x}_1-\bar{x}_2)-(\mu_1-\mu_2)]/\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}$ (5.4.1); $z = (\hat{p}-p)/\sqrt{p(1-p)/n}$ (5.5.1) kèm hiệu chỉnh liên tục (5.5.2–5.5.3); $z = [(\hat{p}_1-\hat{p}_2)-(p_1-p_2)]/\sqrt{p_1(1-p_1)/n_1+p_2(1-p_2)/n_2}$ (5.6.1). Hãy nắm chắc nội dung này trước khi sang chương tiếp theo.

</template>
</Parallel>

<BiHeading anchor="bai-tap-5-5-5-6" en="Exercises 5.5–5.6 and Review (selection)" vi="Bài tập 5.5–5.6 và Ôn tập (trích)" />

<Parallel>
<template #en>

- 5.5.1 Of 782 cardiac patients, 248 (32%) reported prior myocardial infarction ($p = 0.32$). For $n = 50$, find $P(\hat{p} > 0.40)$.
- 5.5.3 NHANES: 64% of adults 20–74 overweight or obese ($p = 0.64$). For $n = 125$, find $P(\hat{p} \ge 0.70)$.
- 5.6.1 Ohio 9.5% vs Pennsylvania 4.9% uninsured children; $n_1 = 100$, $n_2 = 120$: find $P(\hat{p}_1 - \hat{p}_2 \ge 0.09)$.
- Review 10: Response time normal ($\mu = 15$ s, $\sigma^2 = 16$); $n = 16$: find $P(\bar{x} \ge 12)$.
- Review 22–24: $p = 0.53$ never smoked, $n = 110$: functional form, mean and variance of $\hat{p}$, and $P(\hat{p} < 0.50)$.

</template>
<template #vi>

- 5.5.1 Trong 782 bệnh nhân tim, 248 người (32%) từng nhồi máu cơ tim ($p = 0{,}32$). Với $n = 50$, tìm $P(\hat{p} > 0{,}40)$.
- 5.5.3 NHANES: 64% người trưởng thành 20–74 tuổi thừa cân hoặc béo phì ($p = 0{,}64$). Với $n = 125$, tìm $P(\hat{p} \ge 0{,}70)$.
- 5.6.1 Trẻ không bảo hiểm y tế: Ohio 9,5% so với Pennsylvania 4,9%; $n_1 = 100$, $n_2 = 120$: tìm $P(\hat{p}_1 - \hat{p}_2 \ge 0{,}09)$.
- Ôn tập 10: Thời gian phản ứng phân phối chuẩn ($\mu = 15$ giây, $\sigma^2 = 16$); $n = 16$: tìm $P(\bar{x} \ge 12)$.
- Ôn tập 22–24: $p = 0{,}53$ chưa từng hút thuốc, $n = 110$: dạng hàm, số trung bình và phương sai của $\hat{p}$, và $P(\hat{p} < 0{,}50)$.

</template>
</Parallel>
