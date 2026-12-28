---
title: "Chapter 13: Nonparametric and Distribution-Free Statistics"
description: "Chương 13: Thống kê phi tham số — kiểm định dấu, hạng có dấu Wilcoxon, trung vị, Mann-Whitney"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đồng nhất, nguy cơ & sống còn</span><span class=\"nav-en\">Homogeneity, Risk & Survival</span></span>"
  link: "/ch12/dong-nhat-nguy-co-song-con"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">KS, Kruskal-Wallis, Friedman, Spearman</span><span class=\"nav-en\">Nonparametrics Continued</span></span>"
  link: "/ch13/thong-ke-phi-tham-so-tiep"
---

<BiHeading :level="1" anchor="chuong-13" en="Chapter 13: Nonparametric and Distribution-Free Statistics" vi="Chương 13: Thống kê phi tham số" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter presents nonparametric (distribution-free) procedures: tests that either are not about population parameters or make no assumption about the sampled population's form. They are the fallback when normality or equal-variance assumptions fail, or when data are only ranks or classifications.

- 13.1 Introduction
- 13.2 Measurement scales
- 13.3 The sign test
- 13.4 The Wilcoxon signed-rank test for location
- 13.5 The median test
- 13.6 The Mann-Whitney test
- 13.7–13.12 (continued on the next page): Kolmogorov-Smirnov, Kruskal-Wallis, Friedman, Spearman rank correlation, nonparametric regression, summary

</template>
<template #vi>

Chương này trình bày các thủ tục phi tham số (nonparametric) hay không phụ thuộc phân phối (distribution-free): các kiểm định hoặc không bàn về tham số quần thể, hoặc không giả định gì về dạng phân phối của quần thể được chọn mẫu. Đây là lựa chọn thay thế khi giả định chuẩn hay phương sai bằng nhau bị vi phạm, hoặc khi số liệu chỉ ở dạng hạng hay phân loại.

- 13.1 Giới thiệu
- 13.2 Thang đo
- 13.3 Kiểm định dấu
- 13.4 Kiểm định hạng có dấu Wilcoxon cho vị trí
- 13.5 Kiểm định trung vị
- 13.6 Kiểm định Mann-Whitney
- 13.7–13.12 (tiếp ở trang sau): Kolmogorov-Smirnov, Kruskal-Wallis, Friedman, tương quan hạng Spearman, hồi quy phi tham số, tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand the rank transformation and how nonparametric procedures serve weak measurement scales.
2. be able to calculate and interpret the sign, Wilcoxon signed-rank, median, Mann-Whitney, Kolmogorov-Smirnov, Kruskal-Wallis, Friedman, and Spearman procedures.
3. know which nonparametric test replaces each parametric test when assumptions fail.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu phép chuyển hạng (rank transformation) và cách thủ tục phi tham số phục vụ thang đo yếu.
2. tính và diễn giải được các kiểm định dấu, hạng có dấu Wilcoxon, trung vị, Mann-Whitney, Kolmogorov-Smirnov, Kruskal-Wallis, Friedman và tương quan Spearman.
3. biết mỗi kiểm định phi tham số thay thế kiểm định tham số nào khi giả định bị vi phạm.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu-13-1" en="13.1 Introduction" vi="13.1 Giới thiệu" />

<Parallel>
<template #en>

Most inference procedures so far are parametric: they estimate or test population parameters and assume a known functional form of the sampled population (e.g. the $t$ test assumes approximate normality). The chi-square goodness-of-fit and independence tests are exceptions — they already belong to nonparametric statistics.

Strictly speaking, only tests of hypotheses that are not statements about population parameters are nonparametric, while tests making no assumption about the sampled population are distribution-free; by convention the two terms are used interchangeably. Four advantages follow: (1) they test hypotheses not stated in terms of parameters; (2) they apply when the population form is unknown; (3) they are computationally simple (less decisive now that software implements them); (4) they work with data that are merely ranks or classifications, i.e. measurement scales too weak for parametric arithmetic.

The disadvantages: (1) using them on data that a parametric test could handle wastes information; (2) some are laborious for large samples.

</template>
<template #vi>

Hầu hết thủ tục suy luận đã học là tham số (parametric): chúng ước lượng hoặc kiểm định tham số quần thể và giả định dạng hàm đã biết của quần thể được chọn mẫu (ví dụ kiểm định $t$ giả định phân phối xấp xỉ chuẩn). Các kiểm định chi-bình phương về độ phù hợp và tính độc lập là ngoại lệ — chúng đã thuộc thống kê phi tham số.

Nói chặt chẽ, chỉ các kiểm định mà giả thuyết không phát biểu về tham số quần thể mới gọi là phi tham số (nonparametric), còn các kiểm định không giả định gì về quần thể được chọn mẫu gọi là không phụ thuộc phân phối (distribution-free); theo quy ước, hai thuật ngữ được dùng thay thế cho nhau. Từ đó có bốn ưu điểm: (1) kiểm định được giả thuyết không phát biểu theo tham số; (2) dùng được khi chưa biết dạng quần thể; (3) tính toán đơn giản (nay ít quan trọng vì phần mềm đã có sẵn); (4) dùng được với số liệu chỉ ở dạng hạng hay phân loại, tức thang đo quá yếu cho phép tính số học của thủ tục tham số.

Nhược điểm: (1) dùng chúng cho số liệu mà kiểm định tham số xử lý được sẽ lãng phí thông tin; (2) một số kiểm định tốn công với mẫu lớn.

</template>
</Parallel>

<BiHeading anchor="thang-do-13-2" en="13.2 Measurement Scales" vi="13.2 Thang đo" />

<Parallel>
<template #en>

One advantage of nonparametric procedures is their use with weak measurement scales (see Chapter 1: nominal, ordinal, interval, ratio). Data based on ranks are common: sometimes only the order in which subjects finish an event is recorded, but more often a rank transformation is applied — replacing original data by their ranks before analysis. Some information is lost (e.g. the mean and variance can no longer be computed), but the transformed scale admits most nonparametric procedures. In fact, most common nonparametric tests are equivalent to applying the rank transformation first and then running the standard parametric test on the ranks (e.g. an independent-samples $t$ test on ranks approximates the Mann-Whitney test) — a useful trick when software lacks the desired nonparametric test. Other transformations (e.g. logarithms) may normalize data enough for parametric procedures instead.

</template>
<template #vi>

Một ưu điểm của thủ tục phi tham số là dùng được với thang đo yếu (xem Chương 1: định danh, thứ bậc, khoảng, tỷ số). Số liệu dạng hạng rất thường gặp: đôi khi chỉ ghi thứ tự về đích của các đối tượng thay vì thời gian thực, nhưng чаще ta áp dụng phép chuyển hạng — thay số liệu gốc bằng hạng của chúng trước khi phân tích. Ta mất một phần thông tin (ví dụ không còn tính được số trung bình và phương sai), nhưng thang đo đã chuyển cho phép tính hầu hết thủ tục phi tham số. Thực ra, hầu hết kiểm định phi tham số thông dụng đều tương đương với việc chuyển hạng trước rồi chạy thủ tục tham số chuẩn trên các hạng (ví dụ kiểm định $t$ hai mẫu độc lập trên hạng xấp xỉ kiểm định Mann-Whitney) — một mẹo hữu ích khi phần mềm thiếu kiểm định cần dùng. Các phép biến đổi khác (ví dụ logarit) cũng có thể chuẩn hóa số liệu để dùng thủ tục tham số.

</template>
</Parallel>

<BiHeading anchor="kiem-dinh-dau-13-3" en="13.3 The Sign Test" vi="13.3 Kiểm định dấu" />

<Parallel>
<template #en>

The $t$ test for a single mean, or for the mean of paired differences (Chapter 7), is invalid unless the populations are at least approximately normal. When normality cannot be assumed, or data are ranks rather than interval/ratio measurements, the sign test is a frequently used nonparametric alternative focusing on the median rather than the mean (equal in symmetric distributions). The only assumption is a continuous variable distribution, which rules out nominal data. Plus and minus signs — not numerical values — are the raw data.

The test statistic is the observed number of plus signs or of minus signs, as dictated by the alternative hypothesis. For hypotheses about a single median $M_0$ vs. $M_A$, or about the median of paired differences:

$$P(K \le x \mid n, p) = \sum_{k=0}^{x} \binom{n}{k} p^k q^{\,n-k} \tag{13.3.1}$$

gives the rejection probability, evaluated from Appendix Table B (binomial "less than or equal to" probabilities) using the less frequently occurring sign — this avoids subtraction. Zeros (ties with the hypothesized median) are dropped and $n$ reduced. For $n \ge 12$ (with $np, nq > 5$) the normal approximation with continuity correction applies:

$$z = \frac{(k - .5) - .5n}{\sqrt{.5n}},\quad k > n/2; \qquad z = \frac{(k + .5) - .5n}{\sqrt{.5n}},\quad k < n/2 \tag{13.3.2}$$

</template>
<template #vi>

Kiểm định $t$ cho một số trung bình, hay cho trung bình các chênh lệch cặp đôi (Chương 7), chỉ đúng khi các quần thể ít nhất xấp xỉ chuẩn. Khi không thể giả định chuẩn, hoặc số liệu là hạng chứ không phải đo lường thang khoảng/tỷ số, kiểm định dấu (sign test) là lựa chọn phi tham số thường dùng, tập trung vào trung vị (median) thay vì số trung bình (hai giá trị này bằng nhau trong phân phối đối xứng). Giả định duy nhất là biến có phân phối liên tục, nên loại trừ số liệu định danh. Dấu cộng và dấu trừ — chứ không phải giá trị số — chính là số liệu thô.

Thống kê kiểm định là số dấu cộng hay số dấu trừ quan sát được, tùy giả thuyết đối. Với giả thuyết về một trung vị $M_0$ so với $M_A$, hay về trung vị các chênh lệch cặp đôi:

$$P(K \le x \mid n, p) = \sum_{k=0}^{x} \binom{n}{k} p^k q^{\,n-k} \tag{13.3.1}$$

cho xác suất bác bỏ, tra từ Bảng B phụ lục (xác suất nhị thức dạng "nhỏ hơn hoặc bằng") dùng dấu ít xuất hiện hơn — để khỏi phải trừ. Các giá trị 0 (bằng đúng trung vị giả định) bị loại và $n$ giảm tương ứng. Với $n \ge 12$ (có $np, nq > 5$) dùng xấp xỉ chuẩn với hiệu chỉnh liên tục:

$$z = \frac{(k - 0{,}5) - 0{,}5n}{\sqrt{0{,}5n}},\quad k > n/2; \qquad z = \frac{(k + 0{,}5) - 0{,}5n}{\sqrt{0{,}5n}},\quad k < n/2 \tag{13.3.2}$$

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.3.1 Grooming instruction.** Ten mentally retarded girls received special instruction; appearance scores were 4, 5, 8, 8, 9, 6, 10, 7, 6, 6 (Table 13.3.1). $H_0$: population median is 5; $H_A$: it is not 5 ($\alpha = .05$). Signs relative to 5: one minus, one zero, eight pluses; dropping the zero, $n = 9$, test statistic $k = 1$ (minus). $P(K \le 1 \mid 9, .5) = (1 + 9)/512 = .0195$, two-sided $p = .0391$. MINITAB (Figure 13.3.1, text output only) reports sign test of median $= 5.00$ vs. $\ne 5.00$: $N = 10$, below 1, equal 1, above 8, $p = .0391$, median $6.5$. Reject $H_0$.

**EXAMPLE 13.3.2 Oral hygiene instruction.** Twelve matched pairs; instructed ($X_i$) vs. not instructed ($Y_i$) scores in Table 13.3.3. $H_0$: median of $X_i - Y_i$ is zero; $H_A$: negative ($\alpha = .05$). Signs (Table 13.3.4): one zero, two pluses, nine minuses; effective $n = 11$, $k = 2$ pluses. $P(K \le 2 \mid 11, .5) = .0327 < .05$; reject $H_0$ — instruction was beneficial ($p = .0327$).

</template>
<template #vi>

**VÍ DỤ 13.3.1 Huấn luyện chăm sóc ngoại hình.** Mười bé gái chậm phát triển trí tuệ được huấn luyện đặc biệt; điểm ngoại hình là 4, 5, 8, 8, 9, 6, 10, 7, 6, 6 (Bảng 13.3.1). $H_0$: trung vị quần thể bằng 5; $H_A$: khác 5 ($\alpha = 0{,}05$). Dấu so với 5: một dấu trừ, một số 0, tám dấu cộng; loại số 0 còn $n = 9$, thống kê $k = 1$ (dấu trừ). $P(K \le 1 \mid 9; 0{,}5) = (1 + 9)/512 = 0{,}0195$, $p$ hai phía $= 0{,}0391$. MINITAB (Hình 13.3.1, chỉ còn kết quả chữ) báo kiểm định dấu của trung vị $= 5{,}00$ so với $\ne 5{,}00$: $N = 10$, dưới 1, bằng 1, trên 8, $p = 0{,}0391$, trung vị $6{,}5$. Bác bỏ $H_0$.

**VÍ DỤ 13.3.2 Huấn luyện vệ sinh răng miệng.** Mười hai cặp tương đồng; điểm nhóm được huấn luyện ($X_i$) so với không huấn luyện ($Y_i$) ở Bảng 13.3.3. $H_0$: trung vị của $X_i - Y_i$ bằng 0; $H_A$: âm ($\alpha = 0{,}05$). Dấu (Bảng 13.3.4): một số 0, hai dấu cộng, chín dấu trừ; $n$ hiệu dụng $= 11$, $k = 2$ dấu cộng. $P(K \le 2 \mid 11; 0{,}5) = 0{,}0327 < 0{,}05$; bác bỏ $H_0$ — huấn luyện có hiệu quả ($p = 0{,}0327$).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="wilcoxon-hang-co-dau-13-4" en="13.4 The Wilcoxon Signed-Rank Test for Location" vi="13.4 Kiểm định hạng có dấu Wilcoxon cho vị trí" />

<Parallel>
<template #en>

When data are at least interval scale, the sign test wastes information by ignoring magnitudes. The Wilcoxon signed-rank test uses the magnitudes of differences from a hypothesized location. Assumptions: (1) random sample; (2) continuous variable; (3) population symmetric about its mean $\mu$; (4) at least interval measurement. Procedure: subtract the hypothesized mean $\mu_0$ ($d_i = x_i - \mu_0$, dropping zeros); rank $|d_i|$ (mean ranks for ties); attach each rank the sign of its $d_i$; sum positive ranks ($T+$) and negative ranks ($T-$). For $H_0: \mu = \mu_0$ the statistic is the smaller of $T+, T-$ (called $T$); for $H_A: \mu < \mu_0$ it is $T+$; for $H_A: \mu > \mu_0$ it is $T-$. Critical values are in Appendix Table K ($n = 5$ to $30$). The test also applies to paired data via $d_i$ = pair differences, testing $H_0: \mu_D = 0$ (MINITAB dialog and output for the example below are shown in Figure 13.4.1, text output only).

</template>
<template #vi>

Khi số liệu đạt thang khoảng trở lên, kiểm định dấu lãng phí thông tin vì bỏ qua độ lớn. Kiểm định hạng có dấu Wilcoxon (Wilcoxon signed-rank test) dùng độ lớn các chênh lệch so với vị trí giả định. Giả định: (1) mẫu ngẫu nhiên; (2) biến liên tục; (3) quần thể đối xứng quanh số trung bình $\mu$; (4) đo lường ít nhất thang khoảng. Cách làm: trừ trung bình giả định $\mu_0$ ($d_i = x_i - \mu_0$, loại các số 0); xếp hạng $|d_i|$ (đồng hạng thì gán hạng trung bình); gắn mỗi hạng dấu của $d_i$; cộng các hạng dương ($T+$) và hạng âm ($T-$) riêng. Với $H_0: \mu = \mu_0$, thống kê là giá trị nhỏ hơn trong $T+, T-$ (gọi là $T$); với $H_A: \mu < \mu_0$ dùng $T+$; với $H_A: \mu > \mu_0$ dùng $T-$. Trị tới hạn tra Bảng K phụ lục ($n = 5$ tới $30$). Kiểm định cũng áp dụng cho số liệu cặp đôi qua $d_i$ = chênh lệch từng cặp, kiểm định $H_0: \mu_D = 0$ (hộp thoại và kết quả MINITAB cho ví dụ dưới ở Hình 13.4.1, chỉ còn kết quả chữ).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.4.1 Cardiac output.** Thermodilution cardiac output (L/min) of 15 postcardiac surgical patients: 4.91, 4.10, 6.74, 7.27, 7.42, 7.50, 6.56, 4.64, 5.98, 3.14, 3.23, 5.80, 6.17, 5.39, 5.77. $H_0: \mu = 5.05$ vs. $H_A: \mu \ne 5.05$ ($\alpha = .05$). Ranking $|d_i| = |x_i - 5.05|$ (Table 13.4.1) gives $T+ = 86$, $T- = 34$, so $T = 34$. Critical value for $n = 15$, $\alpha/2 = .0240$ is 25; since $34 > 25$, $H_0$ is not rejected ($p = 2(.0757) = .1514$; MINITAB: test of median $= 5.050$ vs. $\ne 5.050$, $N = 15$, statistic $86.0$, $p = .148$, estimated median $5.747$).

</template>
<template #vi>

**VÍ DỤ 13.4.1 Cung lượng tim.** Cung lượng tim đo bằng pha loãng nhiệt (L/phút) của 15 bệnh nhân sau phẫu thuật tim: 4,91; 4,10; 6,74; 7,27; 7,42; 7,50; 6,56; 4,64; 5,98; 3,14; 3,23; 5,80; 6,17; 5,39; 5,77. $H_0: \mu = 5{,}05$ so với $H_A: \mu \ne 5{,}05$ ($\alpha = 0{,}05$). Xếp hạng $|d_i| = |x_i - 5{,}05|$ (Bảng 13.4.1) được $T+ = 86$, $T- = 34$, nên $T = 34$. Trị tới hạn với $n = 15$, $\alpha/2 = 0{,}0240$ là 25; vì $34 > 25$ nên không bác bỏ $H_0$ ($p = 2(0{,}0757) = 0{,}1514$; MINITAB: kiểm định trung vị $= 5{,}050$ so với $\ne 5{,}050$, $N = 15$, thống kê $86{,}0$, $p = 0{,}148$, trung vị ước lượng $5{,}747$).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="kiem-dinh-trung-vi-13-5" en="13.5 The Median Test" vi="13.5 Kiểm định trung vị" />

<Parallel>
<template #en>

The median test (Mood, Westenberg) tests $H_0$ that two independent samples come from populations with equal medians. Assumptions: independent random samples; same-shaped populations differing only in location; continuous variable; at least ordinal measurement; sample sizes may differ. Steps: compute the common median of the combined samples; count, per sample, observations above and below it in a $2 \times 2$ table; apply the chi-square test with 1 degree of freedom (Equation 12.4.1). Observations exactly equal to the median are dropped (large $n$) or counted as "not exceeding" the median. Extension to $k \ge 3$ samples uses a $2 \times k$ table with $k - 1$ degrees of freedom. The MINITAB procedure and output for the example are shown in <FigRef figs="13.5.1">Fig. 13.5.1</FigRef>.

</template>
<template #vi>

Kiểm định trung vị (median test; Mood, Westenberg) kiểm định $H_0$ rằng hai mẫu độc lập đến từ các quần thể có trung vị bằng nhau. Giả định: mẫu ngẫu nhiên độc lập; các quần thể cùng dạng, chỉ khác vị trí; biến liên tục; đo lường ít nhất thang thứ bậc; cỡ mẫu có thể khác nhau. Các bước: tính trung vị chung của mẫu gộp; đếm, theo từng mẫu, số quan sát trên và dưới trung vị chung vào bảng $2 \times 2$; áp dụng kiểm định chi-bình phương với 1 bậc tự do (Công thức 12.4.1). Quan sát đúng bằng trung vị thì loại bỏ ($n$ lớn) hoặc xếp vào nhóm "không vượt" trung vị. Mở rộng cho $k \ge 3$ mẫu dùng bảng $2 \times k$ với $k - 1$ bậc tự do. Quy trình và kết quả MINITAB cho ví dụ ở <FigRef figs="13.5.1">Hình 13.5.1</FigRef>.

</template>
</Parallel>

<figure id="fig-13-5-1" data-figs="13.5.1">
  <img src="/figs/ch13/fig-13-5-1.png" alt="Fig. 13.5.1 MINITAB Mood median test procedure and output for Example 13.5.1" />
  <figcaption><strong>Fig. 13.5.1</strong> MINITAB procedure and output for Example 13.5.1 (Mood median test: chi-square = 2.33, df = 1, p = .127; overall median 33.5).<br><strong>Hình 13.5.1</strong> Quy trình và kết quả MINITAB cho Ví dụ 13.5.1 (kiểm định trung vị Mood: chi-bình phương = 2,33; df = 1; p = 0,127; trung vị chung 33,5).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.5.1 Mental health scores.** Rural ($n = 12$) and urban ($n = 16$) junior high boys' scores (Table 13.5.1); common median $= (33 + 34)/2 = 33.5$. Counts above/below (Table 13.5.2): urban 6/10, rural 8/4. By Equation 12.4.1, $X^2 = 2.33 < 3.841$ (critical value, $df = 1$, $\alpha = .05$); $H_0$ of equal medians is not rejected (MINITAB: chi-square $= 2.33$, $df = 1$, $p = .127$).

</template>
<template #vi>

**VÍ DỤ 13.5.1 Điểm sức khỏe tâm thần.** Điểm của nam sinh cấp hai nông thôn ($n = 12$) và thành thị ($n = 16$) (Bảng 13.5.1); trung vị chung $= (33 + 34)/2 = 33{,}5$. Số quan sát trên/dưới (Bảng 13.5.2): thành thị 6/10, nông thôn 8/4. Theo Công thức 12.4.1, $X^2 = 2{,}33 < 3{,}841$ (trị tới hạn, $df = 1$, $\alpha = 0{,}05$); không bác bỏ $H_0$ về trung vị bằng nhau (MINITAB: chi-bình phương $= 2{,}33$, $df = 1$, $p = 0{,}127$).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="kiem-dinh-mann-whitney-13-6" en="13.6 The Mann-Whitney Test" vi="13.6 Kiểm định Mann-Whitney" />

<Parallel>
<template #en>

The median test wastes information by reducing each observation to "above/below the median". The Mann-Whitney (Mann-Whitney-Wilcoxon) test uses the ranks and is preferred for at least ordinal data. Assumptions: two independent random samples of sizes $n$ and $m$; at least ordinal scale; continuous variable; populations differing, if at all, only in medians (if symmetric, conclusions extend to means). Procedure: combine samples, rank all observations (mean ranks for ties), sum ranks of the $X$ sample ($S$); the test statistic is

$$T = S - \frac{n(n+1)}{2} \tag{13.6.1}$$

For $H_0: M_X = M_Y$ vs. $H_A: M_X < M_Y$, reject if $T < w_{\alpha}$; vs. $H_A: M_X > M_Y$, reject if $T > nm - w_{\alpha}$; two-sided, reject if $T < w_{\alpha/2}$ or $T > nm - w_{\alpha/2}$ (critical values in Appendix Table L; rejection regions in <FigRef figs="13.6.1">Fig. 13.6.1</FigRef>). For $n$ or $m > 20$ use the normal approximation

$$Z = \frac{T - mn/2}{\sqrt{nm(n+m+1)/12}} \tag{13.6.2}$$

The Mann-Whitney $U$ and Wilcoxon $W$ are algebraically equivalent: $U + W = m(m + 2n + 1)/2$ (no ties). MINITAB and SPSS outputs for the example are shown in Figures 13.6.2 and 13.6.3 (text outputs only).

</template>
<template #vi>

Kiểm định trung vị lãng phí thông tin vì rút gọn mỗi quan sát thành "trên/dưới trung vị". Kiểm định Mann-Whitney (Mann-Whitney-Wilcoxon) dùng hạng nên được ưu tiên với số liệu ít nhất thang thứ bậc. Giả định: hai mẫu ngẫu nhiên độc lập cỡ $n$ và $m$; thang đo ít nhất thứ bậc; biến liên tục; các quần thể nếu khác nhau thì chỉ khác trung vị (nếu đối xứng, kết luận mở rộng sang số trung bình). Cách làm: gộp hai mẫu, xếp hạng mọi quan sát (đồng hạng gán hạng trung bình), cộng hạng của mẫu $X$ ($S$); thống kê kiểm định là

$$T = S - \frac{n(n+1)}{2} \tag{13.6.1}$$

Với $H_0: M_X = M_Y$ so với $H_A: M_X < M_Y$, bác bỏ nếu $T < w_{\alpha}$; so với $H_A: M_X > M_Y$, bác bỏ nếu $T > nm - w_{\alpha}$; hai phía, bác bỏ nếu $T < w_{\alpha/2}$ hoặc $T > nm - w_{\alpha/2}$ (trị tới hạn ở Bảng L phụ lục; miền bác bỏ ở <FigRef figs="13.6.1">Hình 13.6.1</FigRef>). Khi $n$ hoặc $m > 20$ dùng xấp xỉ chuẩn

$$Z = \frac{T - mn/2}{\sqrt{nm(n+m+1)/12}} \tag{13.6.2}$$

$U$ Mann-Whitney và $W$ Wilcoxon tương đương đại số: $U + W = m(m + 2n + 1)/2$ (không đồng hạng). Kết quả MINITAB và SPSS cho ví dụ ở Hình 13.6.2 và 13.6.3 (chỉ còn kết quả chữ).

</template>
</Parallel>

<figure id="fig-13-6-1" data-figs="13.6.1">
  <img src="/figs/ch13/fig-13-6-1.png" alt="Fig. 13.6.1 Mann-Whitney test rejection regions for three sets of hypotheses" />
  <figcaption><strong>Fig. 13.6.1</strong> Mann-Whitney test rejection regions for the three sets of hypotheses (one-sided lower, one-sided upper, two-sided).<br><strong>Hình 13.6.1</strong> Miền bác bỏ của kiểm định Mann-Whitney cho ba bộ giả thuyết (một phía dưới, một phía trên, hai phía).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.6.1 Cadmium oxide and hemoglobin.** Exposed animals ($X$, $n = 15$) vs. unexposed ($Y$, $m = 10$); hemoglobin values in Table 13.6.1, ranks in Table 13.6.2. $H_0: M_X = M_Y$ vs. $H_A: M_X < M_Y$ ($\alpha = .05$). Rank sum $S = 145$, so $T = 145 - 15(16)/2 = 25$. Critical value $w_{.05} = 45$ (Table L); since $25 < 45$, reject $H_0$ — cadmium oxide inhalation reduces hemoglobin ($.001 < p < .005$). MINITAB: $W = 145.0$, point estimate of $\eta_1 - \eta_2 = -1.300$, 95.1% CI $(-2.300, -0.600)$, $p = .0030$. SPSS: Mann-Whitney $U = 25.000$, Wilcoxon $W = 145.000$, $Z = -2.775$, asymptotic two-sided $p = .006$.

</template>
<template #vi>

**VÍ DỤ 13.6.1 Cadimi oxit và hemoglobin.** Động vật phơi nhiễm ($X$, $n = 15$) so với không phơi nhiễm ($Y$, $m = 10$); giá trị hemoglobin ở Bảng 13.6.1, hạng ở Bảng 13.6.2. $H_0: M_X = M_Y$ so với $H_A: M_X < M_Y$ ($\alpha = 0{,}05$). Tổng hạng $S = 145$, nên $T = 145 - 15(16)/2 = 25$. Trị tới hạn $w_{0{,}05} = 45$ (Bảng L); vì $25 < 45$ nên bác bỏ $H_0$ — hít cadimi oxit làm giảm hemoglobin ($0{,}001 < p < 0{,}005$). MINITAB: $W = 145{,}0$, ước lượng điểm của $\eta_1 - \eta_2 = -1{,}300$, KTC 95,1% $(-2{,}300; -0{,}600)$, $p = 0{,}0030$. SPSS: $U$ Mann-Whitney $= 25{,}000$, $W$ Wilcoxon $= 145{,}000$, $Z = -2{,}775$, $p$ tiệm cận hai phía $= 0{,}006$.

</template>
</Parallel>

</CalloutBox>
