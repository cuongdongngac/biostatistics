---
title: "Chapter 13 (continued): KS, Kruskal-Wallis, Friedman, Spearman, Nonparametric Regression"
description: "Chương 13 (tiếp): Kolmogorov-Smirnov, Kruskal-Wallis, Friedman, tương quan hạng Spearman, hồi quy phi tham số"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Dấu, Wilcoxon, trung vị, Mann-Whitney</span><span class=\"nav-en\">Sign, Wilcoxon, Median, MW</span></span>"
  link: "/ch13/thong-ke-phi-tham-so"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thống kê sinh tử</span><span class=\"nav-en\">Vital Statistics</span></span>"
  link: "/ch14/thong-ke-sinh-tu"
---

<BiHeading :level="1" anchor="chuong-13-tiep" en="Chapter 13 (continued): Further Nonparametric Tests and Summary" vi="Chương 13 (tiếp): Các kiểm định phi tham số khác và tóm tắt" />

<BiHeading anchor="kiem-dinh-ks-13-7" en="13.7 The Kolmogorov-Smirnov Goodness-of-Fit Test" vi="13.7 Kiểm định độ phù hợp Kolmogorov-Smirnov" />

<Parallel>
<template #en>

The Kolmogorov-Smirnov test is an alternative to the chi-square goodness-of-fit test (Chapter 12) that needs no grouping and works with any sample size. It compares a theoretical cumulative distribution $F_T(x)$ with the sample cumulative distribution $F_S(x)$ (recall Section 4.2: $F(x) = P(X \le x)$). The test statistic is the greatest vertical distance between the two curves:

$$D = \sup_x \lvert F_S(x) - F_T(x) \rvert \tag{13.7.1}$$

computed in practice as $D = \max\left(\max_i \lvert F_S(x_i) - F_T(x_i)\rvert, \lvert F_S(x_{i-1}) - F_T(x_i)\rvert\right)$ over the $r$ distinct values (Equation 13.7.2). $H_0$ is rejected at level $\alpha$ if $D$ exceeds the Appendix Table M value for $n$. Assumptions: random sample; hypothesized distribution continuous (with discrete data or parameters estimated from the sample, the test is conservative — the true type I error is at most $\alpha$). Graphs of $F_S$ and $F_T$ for the example are in <FigRef figs="13.7.1">Fig. 13.7.1</FigRef>; StatXact output in <FigRef figs="13.7.2">Fig. 13.7.2</FigRef>. A precaution: $D$ need not occur at an observed $x$ but may occur at a right endpoint of a horizontal step — the correct computation is illustrated in <FigRef figs="13.7.3">Fig. 13.7.3</FigRef> ($D = \lvert .5 - .2 \rvert = .3$, not $\lvert .2 - .4 \rvert = .2$).

Advantages over chi-square: (1) no grouping, so all information is used; (2) any sample size; but (3) it cannot handle parameters estimated from the sample, and (4) it assumes a continuous theoretical distribution.

</template>
<template #vi>

Kiểm định Kolmogorov-Smirnov là lựa chọn thay thế kiểm định độ phù hợp chi-bình phương (Chương 12): không cần gộp nhóm và dùng được với mọi cỡ mẫu. Kiểm định so sánh hàm phân phối tích lũy lý thuyết $F_T(x)$ với hàm phân phối tích lũy mẫu $F_S(x)$ (nhớ lại Mục 4.2: $F(x) = P(X \le x)$). Thống kê kiểm định là khoảng cách đứng lớn nhất giữa hai đường:

$$D = \sup_x \lvert F_S(x) - F_T(x) \rvert \tag{13.7.1}$$

thực hành tính bằng $D = \max\left(\max_i \lvert F_S(x_i) - F_T(x_i)\rvert, \lvert F_S(x_{i-1}) - F_T(x_i)\rvert\right)$ trên $r$ giá trị phân biệt (Công thức 13.7.2). Bác bỏ $H_0$ ở mức $\alpha$ nếu $D$ vượt trị Bảng M phụ lục theo $n$. Giả định: mẫu ngẫu nhiên; phân phối giả định liên tục (với số liệu rời rạc hoặc tham số ước từ mẫu, kiểm định có tính bảo thủ — lỗi loại I thực tế tối đa bằng $\alpha$). Đồ thị $F_S$ và $F_T$ cho ví dụ ở <FigRef figs="13.7.1">Hình 13.7.1</FigRef>; kết quả StatXact ở <FigRef figs="13.7.2">Hình 13.7.2</FigRef>. Lưu ý: $D$ có thể không rơi tại $x$ quan sát mà tại đầu phải của bậc thang ngang — cách tính đúng minh họa ở <FigRef figs="13.7.3">Hình 13.7.3</FigRef> ($D = \lvert 0{,}5 - 0{,}2 \rvert = 0{,}3$, chứ không phải $\lvert 0{,}2 - 0{,}4 \rvert = 0{,}2$).

Ưu điểm so với chi-bình phương: (1) không gộp nhóm nên dùng toàn bộ thông tin; (2) mọi cỡ mẫu; nhưng (3) không dùng được khi tham số ước từ mẫu, và (4) đòi hỏi phân phối lý thuyết liên tục.

</template>
</Parallel>

<figure id="fig-13-7-1" data-figs="13.7.1">
  <img src="/figs/ch13/fig-13-7-1.png" alt="Fig. 13.7.1 Sample and theoretical cumulative distributions for Example 13.7.1, D = .16" />
  <figcaption><strong>Fig. 13.7.1</strong> $F_S(x)$ and $F_T(x)$ for Example 13.7.1 ($D \approx .16$ at $x = 81$).<br><strong>Hình 13.7.1</strong> $F_S(x)$ và $F_T(x)$ cho Ví dụ 13.7.1 ($D \approx 0{,}16$ tại $x = 81$).</figcaption>
</figure>

<figure id="fig-13-7-2" data-figs="13.7.2">
  <img src="/figs/ch13/fig-13-7-2.png" alt="Fig. 13.7.2 StatXact output for Example 13.7.1" />
  <figcaption><strong>Fig. 13.7.2</strong> StatXact output for Example 13.7.1 (observed $D = .156$, exact two-sided $p = .3447$).<br><strong>Hình 13.7.2</strong> Kết quả StatXact cho Ví dụ 13.7.1 ($D$ quan sát $= 0{,}156$; $p$ chính xác hai phía $= 0{,}3447$).</figcaption>
</figure>

<figure id="fig-13-7-3" data-figs="13.7.3">
  <img src="/figs/ch13/fig-13-7-3.png" alt="Fig. 13.7.3 Correct calculation of D on fictitious data" />
  <figcaption><strong>Fig. 13.7.3</strong> Correct calculation of $D$ on fictitious data (correct $D = \lvert .5 - .2 \rvert = .3$).<br><strong>Hình 13.7.3</strong> Cách tính đúng $D$ trên số liệu giả định ($D$ đúng $= \lvert 0{,}5 - 0{,}2 \rvert = 0{,}3$).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.7.1 Fasting blood glucose.** 36 values (Table 13.7.1); $H_0$: normal with $\mu = 80$, $\sigma = 6$ ($\alpha = .05$). Sample cumulatives $F_S(x)$ (Table 13.7.2, e.g. $F_S(68) = 2/36 = .0556$); theoretical $F_T(x)$ via $z = (x - 80)/6$ (Table 13.7.3). Differences (Table 13.7.4) peak at $x = 81$: $D = \lvert .7222 - .5675 \rvert = .1547$. Critical value $D = .221$ ($n = 36$); $.1547$ is not significant — the sample may come from the specified distribution ($p > .20$; StatXact $D = .156$, exact $p = .3447$).

</template>
<template #vi>

**VÍ DỤ 13.7.1 Đường huyết lúc đói.** 36 giá trị (Bảng 13.7.1); $H_0$: phân phối chuẩn với $\mu = 80$, $\sigma = 6$ ($\alpha = 0{,}05$). Tích lũy mẫu $F_S(x)$ (Bảng 13.7.2, ví dụ $F_S(68) = 2/36 = 0{,}0556$); tích lũy lý thuyết $F_T(x)$ qua $z = (x - 80)/6$ (Bảng 13.7.3). Chênh lệch (Bảng 13.7.4) đạt đỉnh tại $x = 81$: $D = \lvert 0{,}7222 - 0{,}5675 \rvert = 0{,}1547$. Trị tới hạn $D = 0{,}221$ ($n = 36$); $0{,}1547$ không có ý nghĩa — mẫu có thể đến từ phân phối đã nêu ($p > 0{,}20$; StatXact $D = 0{,}156$, $p$ chính xác $= 0{,}3447$).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="kruskal-wallis-13-8" en="13.8 The Kruskal-Wallis One-Way Analysis of Variance by Ranks" vi="13.8 Phân tích phương sai một chiều bằng hạng Kruskal-Wallis" />

<Parallel>
<template #en>

The Kruskal-Wallis test is the nonparametric analog of one-way ANOVA: it tests equal location parameters when normality or equal variances fail, or data are ranks. Unlike the median test (extendable to $k \ge 3$ via a $2 \times k$ table but using little information), it uses every observation's relative magnitude. Procedure: combine the $k$ samples ($n$ total), rank 1 (smallest) to $n$ (mean ranks for ties), sum ranks per group ($R_j$); compute

$$H = \frac{12}{n(n+1)} \sum_{j=1}^{k} \frac{R_j^2}{n_j} - 3(n+1) \tag{13.8.1}$$

With three samples of at most 5 observations each, significance comes from Appendix Table N; otherwise $H$ is compared with $\chi^2_{k-1}$. Ties adjust $H$ by dividing by $1 - \sum T/(n^3 - n)$, $T = t^3 - t$ ($t$ = ties per group); the adjustment raises $H$, so an already significant unadjusted $H$ needs none. MINITAB output for Example 13.8.1 is shown in Figure 13.8.1 (text output only: $H = 9.14$, $df = 2$, $p = .010$).

</template>
<template #vi>

Kiểm định Kruskal-Wallis là mô hình phi tham số của ANOVA một chiều: kiểm định tham số vị trí bằng nhau khi giả định chuẩn hay phương sai bằng nhau bị vi phạm, hoặc số liệu chỉ là hạng. Khác với kiểm định trung vị (mở rộng được cho $k \ge 3$ qua bảng $2 \times k$ nhưng ít thông tin), nó dùng độ lớn tương đối của mọi quan sát. Cách làm: gộp $k$ mẫu (tổng $n$), xếp hạng 1 (nhỏ nhất) tới $n$ (đồng hạng gán hạng trung bình), cộng hạng từng nhóm ($R_j$); tính

$$H = \frac{12}{n(n+1)} \sum_{j=1}^{k} \frac{R_j^2}{n_j} - 3(n+1) \tag{13.8.1}$$

Với ba mẫu mỗi mẫu tối đa 5 quan sát, tra ý nghĩa ở Bảng N phụ lục; còn lại so $H$ với $\chi^2_{k-1}$. Đồng hạng thì hiệu chỉnh $H$ bằng cách chia cho $1 - \sum T/(n^3 - n)$, $T = t^3 - t$ ($t$ = số đồng hạng mỗi nhóm); hiệu chỉnh làm $H$ tăng, nên $H$ chưa hiệu chỉnh đã có ý nghĩa thì khỏi hiệu chỉnh. Kết quả MINITAB cho Ví dụ 13.8.1 ở Hình 13.8.1 (chỉ còn kết quả chữ: $H = 9{,}14$, $df = 2$, $p = 0{,}010$).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.8.1 Eosinophil counts.** Air / benzaldehyde / acetaldehyde groups, 5 guinea pigs each (Table 13.8.1); $H_0$: equal population centers ($\alpha = .01$). Ranks (Table 13.8.2): $R_1 = 47$, $R_2 = 16$, $R_3 = 57$; $H = 9.14$. Table N ($n_j = 5, 5, 5$) gives $p < .009$; reject $H_0$ — average eosinophil counts differ.

**EXAMPLE 13.8.2 Hospital equipment values.** 41 hospitals of 5 types; ranks in parentheses, rank sums $R_1 = 68$, $R_2 = 246$, $R_3 = 124$, $R_4 = 159$, $R_5 = 264$ (Table 13.8.3). $H = 36.39$ with $k - 1 = 4$ degrees of freedom; Table F gives $p < .005$; reject $H_0$ — average net book value per bed differs among hospital types.

</template>
<template #vi>

**VÍ DỤ 13.8.1 Số lượng bạch cầu ưa axit.** Ba nhóm không khí / benzaldehyd / acetaldehyd, mỗi nhóm 5 chuột lang (Bảng 13.8.1); $H_0$: tâm quần thể bằng nhau ($\alpha = 0{,}01$). Hạng (Bảng 13.8.2): $R_1 = 47$, $R_2 = 16$, $R_3 = 57$; $H = 9{,}14$. Bảng N ($n_j = 5, 5, 5$) cho $p < 0{,}009$; bác bỏ $H_0$ — số lượng bạch cầu ưa axit trung bình khác nhau giữa các quần thể.

**VÍ DỤ 13.8.2 Giá trị thiết bị bệnh viện.** 41 bệnh viện thuộc 5 loại; hạng trong ngoặc, tổng hạng $R_1 = 68$, $R_2 = 246$, $R_3 = 124$, $R_4 = 159$, $R_5 = 264$ (Bảng 13.8.3). $H = 36{,}39$ với $k - 1 = 4$ bậc tự do; Bảng F cho $p < 0{,}005$; bác bỏ $H_0$ — giá trị sổ sách ròng bình quân mỗi giường khác nhau giữa các loại bệnh viện.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="friedman-13-9" en="13.9 The Friedman Two-Way Analysis of Variance by Ranks" vi="13.9 Phân tích phương sai hai chiều bằng hạng Friedman" />

<Parallel>
<template #en>

The Friedman test is the nonparametric analog of two-way (randomized block) ANOVA, for at least ordinal data arranged in a two-way layout. $H_0$: all treatments have identical effects; $H_A$: at least one treatment tends to yield larger observations. Since data are already ranks within blocks (rows), sum ranks per treatment (column): $R_j$. With $n$ blocks and $k$ treatments,

$$\chi^2_r = \frac{12}{nk(k+1)} \sum_{j=1}^{k} R_j^2 - 3n(k+1) \tag{13.9.1}$$

Critical values are in Appendix Table O (small $n, k$); for larger $n$ or $k$, compare with $\chi^2_{k-1}$ (Table F). Interval/ratio data are ranked within blocks first (mean ranks for ties). MINITAB output for Example 13.9.1 ($S = 8.22$, $df = 2$, $p = .017$) is shown in Figure 13.9.1 (text output only).

</template>
<template #vi>

Kiểm định Friedman là mô hình phi tham số của ANOVA hai chiều (khối ngẫu nhiên), cho số liệu ít nhất thang thứ bậc xếp theo bố trí hai chiều. $H_0$: mọi nghiệm thức có hiệu quả như nhau; $H_A$: ít nhất một nghiệm thức có xu hướng cho quan sát lớn hơn. Vì số liệu đã là hạng trong từng khối (hàng), ta cộng hạng theo từng nghiệm thức (cột): $R_j$. Với $n$ khối và $k$ nghiệm thức,

$$\chi^2_r = \frac{12}{nk(k+1)} \sum_{j=1}^{k} R_j^2 - 3n(k+1) \tag{13.9.1}$$

Trị tới hạn ở Bảng O phụ lục ($n, k$ nhỏ); với $n$ hay $k$ lớn, so với $\chi^2_{k-1}$ (Bảng F). Số liệu thang khoảng/tỷ số thì xếp hạng trong khối trước (đồng hạng gán hạng trung bình). Kết quả MINITAB cho Ví dụ 13.9.1 ($S = 8{,}22$, $df = 2$, $p = 0{,}017$) ở Hình 13.9.1 (chỉ còn kết quả chữ).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.9.1 Stimulator preference.** Nine therapists rank three stimulator models (Table 13.9.1); $R_A = 15$, $R_B = 25$, $R_C = 14$; $H_0$: equal preference ($\alpha = .05$). $\chi^2_r = 8.222$; Table Oa gives $p = .016$; reject $H_0$ — the models are not equally preferred.

**EXAMPLE 13.9.2 Atropine doses.** 16 animals, four dose levels; ranks in parentheses, $R_A = 20$, $R_B = 36.5$, $R_C = 44$, $R_D = 59.5$ (Table 13.9.2). $\chi^2_r = 30.32$ with $k - 1 = 3$ degrees of freedom; Table F gives $p < .005$; reject $H_0$ — dose levels differ in response.

</template>
<template #vi>

**VÍ DỤ 13.9.1 Ưa thích máy kích thích.** Chín kỹ thuật viên xếp hạng ba mẫu máy kích thích điện áp thấp (Bảng 13.9.1); $R_A = 15$, $R_B = 25$, $R_C = 14$; $H_0$: ưa thích như nhau ($\alpha = 0{,}05$). $\chi^2_r = 8{,}222$; Bảng Oa cho $p = 0{,}016$; bác bỏ $H_0$ — các mẫu máy không được ưa thích như nhau.

**VÍ DỤ 13.9.2 Liều atropin.** 16 động vật thí nghiệm, bốn mức liều; hạng trong ngoặc, $R_A = 20$, $R_B = 36{,}5$, $R_C = 44$, $R_D = 59{,}5$ (Bảng 13.9.2). $\chi^2_r = 30{,}32$ với $k - 1 = 3$ bậc tự do; Bảng F cho $p < 0{,}005$; bác bỏ $H_0$ — các mức liều cho đáp ứng khác nhau.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="spearman-13-10" en="13.10 The Spearman Rank Correlation Coefficient" vi="13.10 Hệ số tương quan hạng Spearman" />

<Parallel>
<template #en>

Spearman's rank correlation coefficient $r_s$ measures association using the ranks of $X$ and $Y$ (both at least ordinal). Hypotheses: (a) two-sided — $X$ and $Y$ independent vs. not independent; (b) one-sided direct — large $X$ pairs with large $Y$; (c) one-sided inverse — large $X$ pairs with small $Y$. Procedure: rank $X$ and $Y$ from 1 to $n$; per pair compute $d_i = \text{rank}(X_i) - \text{rank}(Y_i)$; then

$$r_s = 1 - \frac{6\sum d_i^2}{n(n^2-1)} \tag{13.10.1}$$

For $4 \le n \le 30$, compare with Appendix Table P critical values ($\pm r^*_s$); for $n > 30$, $z = r_s\sqrt{n-1}$ (Equation 13.10.2) against the standard normal table. Ties: Table P is strictly valid only without ties, but in practice mean ranks are assigned and the test proceeds; with many ties, use the correction $r_s = (\Sigma x^2 + \Sigma y^2 - \sum d_i^2)/(2\sqrt{\Sigma x^2 \Sigma y^2})$ with $T = (t^3-t)/12$ per tied group (Equations 13.10.3–13.10.4). MINITAB ranks the data first, then correlates the ranks (Figure 13.10.1, text output only: correlation of ranks $= -0.759$).

</template>
<template #vi>

Hệ số tương quan hạng Spearman (Spearman rank correlation coefficient) $r_s$ đo liên hệ bằng hạng của $X$ và $Y$ (cả hai ít nhất thang thứ bậc). Giả thuyết: (a) hai phía — $X$ và $Y$ độc lập so với không độc lập; (b) một phía thuận — $X$ lớn đi với $Y$ lớn; (c) một phía nghịch — $X$ lớn đi với $Y$ nhỏ. Cách làm: xếp hạng $X$ và $Y$ từ 1 tới $n$; mỗi cặp tính $d_i = \text{hạng}(X_i) - \text{hạng}(Y_i)$; rồi

$$r_s = 1 - \frac{6\sum d_i^2}{n(n^2-1)} \tag{13.10.1}$$

Với $4 \le n \le 30$, so với trị tới hạn Bảng P phụ lục ($\pm r^*_s$); với $n > 30$, $z = r_s\sqrt{n-1}$ (Công thức 13.10.2) tra bảng chuẩn tắc. Đồng hạng: Bảng P chặt chẽ chỉ đúng khi không đồng hạng, nhưng thực hành vẫn gán hạng trung bình rồi làm tiếp; nhiều đồng hạng thì hiệu chỉnh $r_s = (\Sigma x^2 + \Sigma y^2 - \sum d_i^2)/(2\sqrt{\Sigma x^2 \Sigma y^2})$ với $T = (t^3-t)/12$ mỗi nhóm đồng hạng (Công thức 13.10.3–13.10.4). MINITAB xếp hạng trước rồi tính tương quan trên hạng (Hình 13.10.1, chỉ còn kết quả chữ: tương quan của các hạng $= -0{,}759$).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.10.1 Age and EEG output.** 20 subjects aged 20–60 (Table 13.10.1); $H_0$: independent; $H_A$: EEG output decreases with age ($\alpha = .05$). Ranks and $d_i$ (Table 13.10.2): $\sum d_i^2 = 2340$; $r_s = 1 - 6(2340)/(20 \cdot 399) = -.76$. Critical value $-.3789$; since $-.76 < -.3789$, reject $H_0$ — inverse relationship ($p < .001$, as $-.76 < -.6586$).

**EXAMPLE 13.10.2 Age and tissue mineral concentration.** 35 subjects (Table 13.10.3); ranks (Table 13.10.4): $\sum d_i^2 = 1788.5$; $r_s = .75$; $z = .75\sqrt{34} = 4.37 > 3.89 = z_{.9999}$; reject two-sided $H_0$ ($p < .0002$). Tie correction (six tied $X$ groups, $\sum T_x = 4.5$; no $Y$ ties) leaves $r_s$ unchanged.

</template>
<template #vi>

**VÍ DỤ 13.10.1 Tuổi và tín hiệu EEG.** 20 đối tượng tuổi 20–60 (Bảng 13.10.1); $H_0$: độc lập; $H_A$: tín hiệu EEG giảm theo tuổi ($\alpha = 0{,}05$). Hạng và $d_i$ (Bảng 13.10.2): $\sum d_i^2 = 2340$; $r_s = 1 - 6(2340)/(20 \cdot 399) = -0{,}76$. Trị tới hạn $-0{,}3789$; vì $-0{,}76 < -0{,}3789$ nên bác bỏ $H_0$ — liên hệ nghịch ($p < 0{,}001$, vì $-0{,}76 < -0{,}6586$).

**VÍ DỤ 13.10.2 Tuổi và nồng độ khoáng trong mô.** 35 đối tượng (Bảng 13.10.3); hạng (Bảng 13.10.4): $\sum d_i^2 = 1788{,}5$; $r_s = 0{,}75$; $z = 0{,}75\sqrt{34} = 4{,}37 > 3{,}89 = z_{0{,}9999}$; bác bỏ $H_0$ hai phía ($p < 0{,}0002$). Hiệu chỉnh đồng hạng (sáu nhóm $X$ đồng hạng, $\sum T_x = 4{,}5$; $Y$ không đồng hạng) không làm đổi $r_s$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="hoi-quy-phi-tham-so-13-11" en="13.11 Nonparametric Regression Analysis" vi="13.11 Phân tích hồi quy phi tham số" />

<Parallel>
<template #en>

When simple linear regression assumptions (Chapter 9) fail, Theil's slope estimator and Dietz's intercept estimators apply. Assuming the classic model $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$ with distinct $x_i$, form all $N = \binom{n}{2}$ pairwise slopes $S_{ij} = (y_j - y_i)/(x_j - x_i)$ ($i < j$); Theil's estimator is their median:

$$\hat{\beta}_1 = \text{median}\{S_{ij}\} \tag{13.11.1}$$

Dietz recommends two intercept estimators from $y_i - \hat{\beta}_1 x_i$: $\hat{\beta}_{0M1}$, the median of the $n$ terms (no symmetry assumed), and $\hat{\beta}_{0M2}$, the median of the $n(n+1)/2$ pairwise averages (symmetric errors assumed).

</template>
<template #vi>

Khi giả định hồi quy tuyến tính đơn (Chương 9) bị vi phạm, dùng ước lượng độ dốc Theil và ước lượng hệ số chặn Dietz. Giả định mô hình cổ điển $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$ với các $x_i$ phân biệt, lập mọi độ dốc từng cặp $N = \binom{n}{2}$: $S_{ij} = (y_j - y_i)/(x_j - x_i)$ ($i < j$); ước lượng Theil là trung vị của chúng:

$$\hat{\beta}_1 = \text{median}\{S_{ij}\} \tag{13.11.1}$$

Dietz khuyến nghị hai ước lượng hệ số chặn từ $y_i - \hat{\beta}_1 x_i$: $\hat{\beta}_{0M1}$, trung vị của $n$ số hạng (không giả định đối xứng), và $\hat{\beta}_{0M2}$, trung vị của $n(n+1)/2$ trung bình từng cặp (giả định sai số đối xứng).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 13.11.1–13.11.2 Testosterone and citric acid.** Eight adult males (Table 13.11.1); $N = \binom{8}{2} = 28$ slopes (ordered in Table 13.11.2); median $\hat{\beta}_1 = .4878$. Ordered $y_i - .4878x_i$: 13.5396, 24.6362, 39.3916, 48.1730, 54.8804, 59.1500, 91.7100, 98.7810; median $\hat{\beta}_{0M1} = 51.5267$. Pairwise averages ($36$ values) median $\hat{\beta}_{0M2} = 53.1432$. Estimating equations: $\hat{y} = 51.5267 + .4878x$ (no symmetry) or $\hat{y} = 53.1432 + .4878x$ (symmetric errors).

</template>
<template #vi>

**VÍ DỤ 13.11.1–13.11.2 Testosteron và axit citric.** Tám nam giới trưởng thành (Bảng 13.11.1); $N = \binom{8}{2} = 28$ độ dốc (sắp xếp ở Bảng 13.11.2); trung vị $\hat{\beta}_1 = 0{,}4878$. Các $y_i - 0{,}4878x_i$ đã sắp: 13,5396; 24,6362; 39,3916; 48,1730; 54,8804; 59,1500; 91,7100; 98,7810; trung vị $\hat{\beta}_{0M1} = 51{,}5267$. Trung vị 36 trung bình từng cặp $\hat{\beta}_{0M2} = 53{,}1432$. Phương trình ước lượng: $\hat{y} = 51{,}5267 + 0{,}4878x$ (không đối xứng) hoặc $\hat{y} = 53{,}1432 + 0{,}4878x$ (sai số đối xứng).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tom-tat-13-12" en="13.12 Summary" vi="13.12 Tóm tắt" />

<Parallel>
<template #en>

Nine nonparametric tests are described (all but Kolmogorov-Smirnov parallel a parametric test): sign (§13.3), Wilcoxon signed-rank (§13.4), median (§13.5), Mann-Whitney (§13.6), Kolmogorov-Smirnov (§13.7), Kruskal-Wallis (§13.8), Friedman (§13.9), Spearman (§13.10), plus nonparametric regression (§13.11). Key formulas:

| Formula | Name | Expression |
|---|---|---|
| 13.3.1 | Sign test | $P(K \le x \mid n,p) = \sum_{k=0}^{x}\binom{n}{k}p^kq^{n-k}$ |
| 13.3.2 | Sign large-sample | $z = [(k \mp .5) - .5n]/\sqrt{.5n}$ |
| 13.6.1 | Mann-Whitney $T$ | $T = S - n(n+1)/2$ |
| 13.6.2 | MW large-sample | $Z = (T - mn/2)/\sqrt{nm(n+m+1)/12}$ |
| 13.7.1 | Kolmogorov-Smirnov $D$ | $D = \sup_x \lvert F_S(x) - F_T(x)\rvert$ |
| 13.8.1 | Kruskal-Wallis $H$ | $H = \frac{12}{n(n+1)}\sum R_j^2/n_j - 3(n+1)$ |
| 13.9.1 | Friedman $\chi^2_r$ | $\chi^2_r = \frac{12}{nk(k+1)}\sum R_j^2 - 3n(k+1)$ |
| 13.10.1 | Spearman $r_s$ | $r_s = 1 - 6\sum d_i^2/[n(n^2-1)]$ |
| 13.10.2 | Spearman large-sample | $z = r_s\sqrt{n-1}$ |
| 13.11.1 | Theil slope | $\hat{\beta}_1 = \text{median}\{S_{ij}\}$ |

Symbols: $T$ = rank sum statistic; $D$ = KS statistic; $H$ = Kruskal-Wallis statistic; $r_s$ = Spearman coefficient; $S_{ij} = (y_j-y_i)/(x_j-x_i)$; sup = supremum.

</template>
<template #vi>

Chín kiểm định phi tham số được trình bày (trừ Kolmogorov-Smirnov, mỗi kiểm định song song một kiểm định tham số): dấu (§13.3), hạng có dấu Wilcoxon (§13.4), trung vị (§13.5), Mann-Whitney (§13.6), Kolmogorov-Smirnov (§13.7), Kruskal-Wallis (§13.8), Friedman (§13.9), Spearman (§13.10), cộng hồi quy phi tham số (§13.11). Công thức chính:

| Công thức | Tên | Biểu thức |
|---|---|---|
| 13.3.1 | Kiểm định dấu | $P(K \le x \mid n,p) = \sum_{k=0}^{x}\binom{n}{k}p^kq^{n-k}$ |
| 13.3.2 | Dấu, mẫu lớn | $z = [(k \mp 0{,}5) - 0{,}5n]/\sqrt{0{,}5n}$ |
| 13.6.1 | $T$ Mann-Whitney | $T = S - n(n+1)/2$ |
| 13.6.2 | MW mẫu lớn | $Z = (T - mn/2)/\sqrt{nm(n+m+1)/12}$ |
| 13.7.1 | $D$ Kolmogorov-Smirnov | $D = \sup_x \lvert F_S(x) - F_T(x)\rvert$ |
| 13.8.1 | $H$ Kruskal-Wallis | $H = \frac{12}{n(n+1)}\sum R_j^2/n_j - 3(n+1)$ |
| 13.9.1 | $\chi^2_r$ Friedman | $\chi^2_r = \frac{12}{nk(k+1)}\sum R_j^2 - 3n(k+1)$ |
| 13.10.1 | $r_s$ Spearman | $r_s = 1 - 6\sum d_i^2/[n(n^2-1)]$ |
| 13.10.2 | Spearman mẫu lớn | $z = r_s\sqrt{n-1}$ |
| 13.11.1 | Độ dốc Theil | $\hat{\beta}_1 = \text{median}\{S_{ij}\}$ |

Ký hiệu: $T$ = thống kê tổng hạng; $D$ = thống kê KS; $H$ = thống kê Kruskal-Wallis; $r_s$ = hệ số Spearman; $S_{ij} = (y_j-y_i)/(x_j-x_i)$; sup = chặn trên đúng (supremum).

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

**Coverage note (not full translation).** Section exercises retained in full data form in the source text: §13.3 (authoritarianism median vs. 100; digoxin + grapefruit juice $C_{\max}$, $n = 7$ pairs; FEV${}_1$ asthma treatment, $n = 15$ pairs); §13.4 (diet weight gain $< 70$g; singing-lesson cortisol; LVEDV laparoscopic surgery); §13.5 (hospital care scores; serum albumin); §13.6 (Asheville diabetic weight; MRZ 2/579 $pO_2$; Flomax AUA index); §13.7 (brain weights vs. $N(1050, 50)$; adolescent IQ vs. $N(105, 10)$; systolic BP vs. $N(150, 12)$); §13.9 (nursing exams; handicap rankings; asthma dose-response); §13.10 (density vs. death rate; DMF vs. fluoride; Nozawa age/follow-up; JOA score; PaCO${}_2$/PaO${}_2$; norepinephrine vs. oxygen); §13.11 (infant HR/VO${}_2$; animal weight/surface area). Review questions 1–5 (definitions, advantages/disadvantages, one application per test) and review exercises 6 (analgesic-dose Spearman), 7 (vitrectomy foveal thickness, Wilcoxon), 8 (nasal-flow Kruskal-Wallis, $\alpha = .01$) are likewise stated in the source; worked solutions follow the same patterns as the examples above.

</template>
<template #vi>

**Ghi nhận bao phủ (không dịch toàn bộ).** Bài tập từng mục giữ nguyên số liệu trong sách: §13.3 (trung vị điểm độc đoán so với 100; $C_{\max}$ digoxin + nước bưởi, $n = 7$ cặp; FEV${}_1$ điều trị hen, $n = 15$ cặp); §13.4 (tăng cân $< 70$g; cortisol sau giờ hát; LVEDV phẫu thuật nội soi); §13.5 (điểm chăm sóc hai bệnh viện; albumin huyết thanh); §13.6 (cân nặng nhóm đái tháo đường Asheville; $pO_2$ MRZ 2/579; chỉ số AUA Flomax); §13.7 (trọng lượng não so với $N(1050; 50)$; IQ vị thành niên so với $N(105; 10)$; huyết áp tâm thu so với $N(150; 12)$); §13.9 (điểm điều dưỡng; xếp hạng handicap; đáp ứng liều hen); §13.10 (mật độ dân số – tử vong; DMF – fluor; tuổi/theo dõi Nozawa; điểm JOA; PaCO${}_2$/PaO${}_2$; norepinephrin – oxy); §13.11 (HR/VO${}_2$ trẻ sơ sinh; cân nặng/diện tích động vật). Câu hỏi ôn 1–5 (định nghĩa, ưu/nhược điểm, mỗi kiểm định một ứng dụng) và bài ôn 6 (Spearman liều giảm đau), 7 (độ dày hoàng điểm sau vitrectomy, Wilcoxon), 8 (lưu lượng mũi Kruskal-Wallis, $\alpha = 0{,}01$) cũng có trong sách; lời giải làm theo đúng mẫu các ví dụ trên.

</template>
</Parallel>

</CalloutBox>
