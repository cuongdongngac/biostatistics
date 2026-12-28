---
title: "Chapter 8: Analysis of Variance"
description: "Chương 8: Phân tích phương sai — thiết kế hoàn toàn ngẫu nhiên, khối đầy đủ ngẫu nhiên, đo lặp lại và thí nghiệm giai thừa"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tỷ lệ, phương sai & lực kiểm định</span><span class=\"nav-en\">Proportions, Variances & Power</span></span>"
  link: "/ch07/kiem-dinh-gia-thuyet-2"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy tuyến tính đơn</span><span class=\"nav-en\">Simple Linear Regression</span></span>"
  link: "/ch09/hoi-quy-tuyen-tinh"
---

<BiHeading :level="1" anchor="chuong-8" en="Chapter 8: Analysis of Variance" vi="Chương 8: Phân tích phương sai" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

Analysis of variance (ANOVA) partitions the total variation computed from a data set into components, each representing the amount of total variation attributable to a specific source. The partitioning is then used to test hypotheses about population means. This chapter focuses on testing differences among means when more than two populations, or two or more variables, are of interest.

- 8.1 Introduction
- 8.2 The completely randomized design
- 8.3 The randomized complete block design
- 8.4 The repeated measures design
- 8.5 The factorial experiment
- 8.6 Summary

</template>
<template #vi>

Phân tích phương sai (analysis of variance, ANOVA) tách tổng biến thiên (total variation) tính từ một tập dữ liệu thành các thành phần, mỗi thành phần phản ánh phần tổng biến thiên quy cho một nguồn biến thiên (source of variation) cụ thể. Kết quả tách này sau đó được dùng để kiểm định giả thuyết về các trung bình quần thể (population means). Chương này tập trung vào kiểm định sự khác nhau giữa các trung bình khi có hơn hai quần thể, hoặc hai hay nhiều biến số cùng được quan tâm.

- 8.1 Giới thiệu
- 8.2 Thiết kế hoàn toàn ngẫu nhiên (completely randomized design)
- 8.3 Thiết kế khối đầy đủ ngẫu nhiên (randomized complete block design)
- 8.4 Thiết kế đo lặp lại (repeated measures design)
- 8.5 Thí nghiệm giai thừa (factorial experiment)
- 8.6 Tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand how the total variation in a data set can be partitioned into different components.
2. be able to compare the means of more than two samples simultaneously.
3. understand multiple-comparison tests and when their use is appropriate.
4. understand commonly used experimental designs.

</template>
<template #vi>

Sau khi học chương này, sinh viên sẽ:

1. hiểu cách tách tổng biến thiên của một tập dữ liệu thành các thành phần khác nhau.
2. có thể so sánh đồng thời trung bình của hơn hai mẫu.
3. hiểu các kiểm định so sánh bội (multiple-comparison tests) và khi nào nên dùng chúng.
4. hiểu các thiết kế thí nghiệm (experimental designs) thường dùng.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="8.1 Introduction" vi="8.1 Giới thiệu" />

<Parallel>
<template #en>

Analysis of variance is a technique whereby the total variation present in a set of data is partitioned into two or more components. Associated with each component is a specific source of variation, so that in the analysis it is possible to ascertain the magnitude of the contributions of each source to the total variation. The development of ANOVA is due mainly to R. A. Fisher.

ANOVA is used for two purposes: (1) to estimate and test hypotheses about population variances, and (2) to estimate and test hypotheses about population means. Here we are concerned with the latter use, although our conclusions regarding the means depend on the magnitudes of the observed variances. The concepts here extend Chapter 7: there we tested the equality of two means, and here we test the equality of three or more means.

Three kinds of variables appear. The treatment variable (for example, "drug" with values A, B, C) is the variable of primary concern. The response variable (for example, change in serum cholesterol) is expected to take different values under different values of the treatment variable. Extraneous variables (for example, genetic composition, diet) may affect the response but are not the focus of the experiment.

The valid use of ANOVA rests on fundamental assumptions (normality, equal variances, independent random sampling). Because experiments meeting all assumptions perfectly are rare, ANOVA results should be regarded as approximate rather than exact.

</template>
<template #vi>

Phân tích phương sai là kỹ thuật tách tổng biến thiên hiện diện trong một tập dữ liệu thành hai hay nhiều thành phần. Mỗi thành phần gắn với một nguồn biến thiên cụ thể, nhờ đó ta có thể xác định mức độ đóng góp của từng nguồn vào tổng biến thiên. Sự phát triển của ANOVA chủ yếu nhờ công trình của R. A. Fisher.

ANOVA được dùng cho hai mục đích: (1) ước lượng và kiểm định giả thuyết về phương sai quần thể, và (2) ước lượng và kiểm định giả thuyết về trung bình quần thể. Ở đây ta quan tâm mục đích thứ hai, dù kết luận về các trung bình phụ thuộc vào độ lớn của các phương sai quan sát được. Các khái niệm này mở rộng Chương 7: ở đó ta kiểm định sự bằng nhau của hai trung bình, còn ở đây ta kiểm định sự bằng nhau của ba hay nhiều trung bình.

Có ba loại biến. Biến nghiệm thức (treatment variable, ví dụ "thuốc" với các mức A, B, C) là biến được quan tâm hàng đầu. Biến đáp ứng (response variable, ví dụ mức giảm cholesterol huyết thanh) được kỳ vọng nhận giá trị khác nhau dưới các mức khác nhau của biến nghiệm thức. Các biến nhiễu (extraneous variables, ví dụ cấu trúc di truyền, chế độ ăn) có thể ảnh hưởng lên biến đáp ứng nhưng không phải trọng tâm của thí nghiệm.

Việc dùng ANOVA một cách hợp lệ dựa trên các giả định nền tảng (phân phối chuẩn, phương sai bằng nhau, chọn mẫu ngẫu nhiên độc lập). Vì thí nghiệm thỏa mãn hoàn hảo mọi giả định là hiếm, kết quả ANOVA nên được xem là gần đúng chứ không phải chính xác tuyệt đối.

</template>
</Parallel>

<BiHeading anchor="thiet-ke-hoan-toan-ngau-nhien" en="8.2 The Completely Randomized Design" vi="8.2 Thiết kế hoàn toàn ngẫu nhiên" />

<Parallel>
<template #en>

Testing all possible pairs of sample means with separate Student t tests is a poor idea: with five populations there are 10 pairs, and at $\\alpha = .05$ the probability of rejecting at least one true null hypothesis is about $1 - .95^{10} = .4013$, roughly 40 percent. ANOVA provides a single efficient test of the null hypothesis of no difference among several population means.

One-way ANOVA investigates a single source of variation (factor). It extends the two-independent-samples t procedure to three or more samples. Treatments are assigned completely at random to the subjects, hence the name completely randomized design. <FigRef figs="8.2.1">Fig. 8.2.1</FigRef> illustrates the random allocation scheme.

The model for the completely randomized design is

$$x_{ij} = \\mu + \\tau_j + e_{ij}$$

for $i = 1, \\ldots, n_j$ and $j = 1, \\ldots, k$, where $x_{ij}$ is the $i$th observation in treatment $j$, $\\mu$ is the common mean, $\\tau_j$ is the treatment effect, and $e_{ij}$ is random error. Assumptions: each treatment population is normally distributed with equal variance $\\sigma^2$, and observations are independent random samples.

The total sum of squares is partitioned as

$$SST = SSA + SSW$$

where $SST = \\sum_j \\sum_i (x_{ij} - \\bar{x}_{..})^2$ is the total sum of squares, $SSA = \\sum_j n_j(\\bar{x}_{.j} - \\bar{x}_{..})^2$ is the among-groups sum of squares, and $SSW = \\sum_j \\sum_i (x_{ij} - \\bar{x}_{.j})^2$ is the within-groups (residual, error) sum of squares.

</template>
<template #vi>

Kiểm định từng cặp trung bình mẫu bằng các kiểm định t Student riêng lẻ là cách làm kém: với năm quần thể có tới 10 cặp, và ở mức $\\alpha = .05$ xác suất bác bỏ nhầm ít nhất một giả thuyết không đúng là khoảng $1 - .95^{10} = .4013$, tức khoảng 40%. ANOVA cho một kiểm định duy nhất, hiệu quả, về giả thuyết không có sự khác biệt giữa nhiều trung bình quần thể.

ANOVA một chiều (one-way ANOVA) khảo sát một nguồn biến thiên (nhân tố, factor) duy nhất. Nó mở rộng thủ tục t cho hai mẫu độc lập lên ba hay nhiều mẫu. Các nghiệm thức được gán hoàn toàn ngẫu nhiên cho các đối tượng, vì thế thiết kế mang tên hoàn toàn ngẫu nhiên. <FigRef figs="8.2.1">Hình 8.2.1</FigRef> minh họa sơ đồ phân bổ ngẫu nhiên.

Mô hình của thiết kế hoàn toàn ngẫu nhiên là

$$x_{ij} = \\mu + \\tau_j + e_{ij}$$

với $i = 1, \\ldots, n_j$ và $j = 1, \\ldots, k$, trong đó $x_{ij}$ là quan sát thứ $i$ ở nghiệm thức $j$, $\\mu$ là trung bình chung, $\\tau_j$ là hiệu ứng nghiệm thức, và $e_{ij}$ là sai số ngẫu nhiên. Các giả định: mỗi quần thể nghiệm thức phân phối chuẩn với phương sai bằng nhau $\\sigma^2$, và các quan sát là mẫu ngẫu nhiên độc lập.

Tổng bình phương được tách thành

$$SST = SSA + SSW$$

trong đó $SST = \\sum_j \\sum_i (x_{ij} - \\bar{x}_{..})^2$ là tổng bình phương toàn phần, $SSA = \\sum_j n_j(\\bar{x}_{.j} - \\bar{x}_{..})^2$ là bình phương giữa các nhóm (among groups), và $SSW = \\sum_j \\sum_i (x_{ij} - \\bar{x}_{.j})^2$ là bình phương trong các nhóm (within groups, còn gọi là phần dư hay sai số).

</template>
</Parallel>

<figure id="fig-8-2-1" data-figs="8.2.1">
  <img src="/figs/ch08/fig-8-2-1.png" alt="Fig. 8.2.1 Allocation of subjects to treatments" />
  <figcaption><strong>Fig. 8.2.1</strong> Allocation of subjects to treatments, completely randomized design.<br><strong>Hình 8.2.1</strong> Phân bổ đối tượng vào các nghiệm thức, thiết kế hoàn toàn ngẫu nhiên.</figcaption>
</figure>

<Parallel>
<template #en>

Two independent estimates of the common variance $\\sigma^2$ follow. The within-groups mean square $MSW = SSW/(N-k)$ estimates $\\sigma^2$ whether or not $H_0$ is true. The among-groups mean square $MSA = SSA/(k-1)$ estimates $\\sigma^2$ only when $H_0$ (equal population means) is true. If $H_0$ is false, MSA tends to exceed MSW. The test statistic

$$V.R. = MSA / MSW$$

follows the F distribution with $k-1$ numerator and $N-k$ denominator degrees of freedom. Reject $H_0$ when the computed V.R. equals or exceeds the critical $F$ (Appendix Table G); otherwise do not reject. The calculations are summarized in the ANOVA table.

| Source of Variation | Sum of Squares | d.f. | Mean Square | Variance Ratio |
|---|---|---|---|---|
| Among samples | $SSA$ | $k-1$ | $MSA = SSA/(k-1)$ | $V.R. = MSA/MSW$ |
| Within samples | $SSW$ | $N-k$ | $MSW = SSW/(N-k)$ | |
| Total | $SST$ | $N-1$ | | |

When $H_0$ is true and assumptions hold, the treatment populations coincide (<FigRef figs="8.2.2">Fig. 8.2.2</FigRef>); when $H_0$ is false the means separate (<FigRef figs="8.2.3">Fig. 8.2.3</FigRef>). Example 8.2.1 analyzes selenium content of four meat types (venison, squirrel, region-raised and nonregion-raised beef); the dotplot (<FigRef figs="8.2.4">Fig. 8.2.4</FigRef>), MINITAB output (<FigRef figs="8.2.5">Fig. 8.2.5</FigRef>), SAS output (<FigRef figs="8.2.6">Fig. 8.2.6</FigRef>) with $R^2 = SSA/SST$ and $C.V. = 100\\times$ root MSE/mean, side-by-side boxplots (<FigRef figs="8.2.7">Fig. 8.2.7</FigRef>), and multiple-comparison outputs (<FigRef figs="8.2.8">Fig. 8.2.8</FigRef>, <FigRef figs="8.2.9">Fig. 8.2.9</FigRef>, <FigRef figs="8.2.10">Fig. 8.2.10</FigRef>) follow the book. Tukey's HSD and Bonferroni procedures control the experimentwise error rate when comparing all pairs of means.

</template>
<template #vi>

Từ đó có hai ước lượng độc lập cho phương sai chung $\\sigma^2$. Bình phương trung bình trong nhóm $MSW = SSW/(N-k)$ ước lượng $\\sigma^2$ dù $H_0$ đúng hay sai. Bình phương trung bình giữa các nhóm $MSA = SSA/(k-1)$ chỉ ước lượng $\\sigma^2$ khi $H_0$ (các trung bình quần thể bằng nhau) đúng. Nếu $H_0$ sai, MSA có xu hướng lớn hơn MSW. Thống kê kiểm định

$$V.R. = MSA / MSW$$

tuân theo phân phối F (F distribution) với bậc tự do (degrees of freedom) tử số $k-1$ và mẫu số $N-k$. Bác bỏ $H_0$ khi V.R. tính được bằng hoặc lớn hơn giá trị tới hạn $F$ (Bảng G phụ lục); ngược lại chưa bác bỏ. Các tính toán được tóm tắt trong bảng ANOVA.

| Nguồn biến thiên | Tổng bình phương | Bậc tự do | Bình phương trung bình | Tỷ số phương sai |
|---|---|---|---|---|
| Giữa các mẫu | $SSA$ | $k-1$ | $MSA = SSA/(k-1)$ | $V.R. = MSA/MSW$ |
| Trong các mẫu | $SSW$ | $N-k$ | $MSW = SSW/(N-k)$ | |
| Toàn phần | $SST$ | $N-1$ | | |

Khi $H_0$ đúng và các giả định thỏa, các quần thể nghiệm thức trùng nhau (<FigRef figs="8.2.2">Hình 8.2.2</FigRef>); khi $H_0$ sai các trung bình tách rời (<FigRef figs="8.2.3">Hình 8.2.3</FigRef>). Ví dụ 8.2.1 phân tích hàm lượng selen của bốn loại thịt (thịt nai, thịt sóc, thịt bò nuôi trong vùng và ngoài vùng); biểu đồ chấm (<FigRef figs="8.2.4">Hình 8.2.4</FigRef>), kết quả MINITAB (<FigRef figs="8.2.5">Hình 8.2.5</FigRef>), kết quả SAS (<FigRef figs="8.2.6">Hình 8.2.6</FigRef>) với $R^2 = SSA/SST$ và $C.V. = 100\\times$ căn MSW/trung bình, biểu đồ hộp cạnh nhau (<FigRef figs="8.2.7">Hình 8.2.7</FigRef>), và các kết quả so sánh bội (<FigRef figs="8.2.8">Hình 8.2.8</FigRef>, <FigRef figs="8.2.9">Hình 8.2.9</FigRef>, <FigRef figs="8.2.10">Hình 8.2.10</FigRef>) theo đúng sách. Các thủ tục HSD của Tukey và Bonferroni kiểm soát tỷ lệ sai lầm toàn thí nghiệm (experimentwise error rate) khi so sánh từng cặp trung bình.

</template>
</Parallel>

<figure id="fig-8-2-2" data-figs="8.2.2">
  <img src="/figs/ch08/fig-8-2-2.png" alt="Fig. 8.2.2 Populations when H0 is true" />
  <figcaption><strong>Fig. 8.2.2</strong> Populations in a completely randomized design when H0 is true and assumptions are met.<br><strong>Hình 8.2.2</strong> Các quần thể trong thiết kế hoàn toàn ngẫu nhiên khi H0 đúng và các giả định thỏa mãn.</figcaption>
</figure>

<figure id="fig-8-2-3" data-figs="8.2.3">
  <img src="/figs/ch08/fig-8-2-3.png" alt="Fig. 8.2.3 Populations when H0 is false" />
  <figcaption><strong>Fig. 8.2.3</strong> Populations when assumptions hold but H0 is false (no two means equal).<br><strong>Hình 8.2.3</strong> Các quần thể khi giả định thỏa nhưng H0 sai (không có hai trung bình nào bằng nhau).</figcaption>
</figure>

<figure id="fig-8-2-4" data-figs="8.2.4">
  <img src="/figs/ch08/fig-8-2-4.png" alt="Fig. 8.2.4 Selenium dotplot" />
  <figcaption><strong>Fig. 8.2.4</strong> Selenium content of four meat types (Example 8.2.1).<br><strong>Hình 8.2.4</strong> Hàm lượng selen của bốn loại thịt (Ví dụ 8.2.1).</figcaption>
</figure>

<figure id="fig-8-2-5" data-figs="8.2.5">
  <img src="/figs/ch08/fig-8-2-5.png" alt="Fig. 8.2.5 MINITAB output" />
  <figcaption><strong>Fig. 8.2.5</strong> MINITAB procedure and output for Example 8.2.1.<br><strong>Hình 8.2.5</strong> Thủ tục và kết quả MINITAB cho Ví dụ 8.2.1.</figcaption>
</figure>

<figure id="fig-8-2-6" data-figs="8.2.6">
  <img src="/figs/ch08/fig-8-2-6.png" alt="Fig. 8.2.6 SAS output" />
  <figcaption><strong>Fig. 8.2.6</strong> Partial SAS printout for Example 8.2.1.<br><strong>Hình 8.2.6</strong> Kết quả SAS (trích) cho Ví dụ 8.2.1.</figcaption>
</figure>

<figure id="fig-8-2-7" data-figs="8.2.7">
  <img src="/figs/ch08/fig-8-2-7.png" alt="Fig. 8.2.7 Side-by-side boxplots" />
  <figcaption><strong>Fig. 8.2.7</strong> Side-by-side boxplots for Example 8.2.1.<br><strong>Hình 8.2.7</strong> Các biểu đồ hộp cạnh nhau cho Ví dụ 8.2.1.</figcaption>
</figure>

<figure id="fig-8-2-8" data-figs="8.2.8">
  <img src="/figs/ch08/fig-8-2-8.png" alt="Fig. 8.2.8 SAS multiple comparisons" />
  <figcaption><strong>Fig. 8.2.8</strong> SAS multiple comparisons for Example 8.2.1.<br><strong>Hình 8.2.8</strong> So sánh bội bằng SAS cho Ví dụ 8.2.1.</figcaption>
</figure>

<figure id="fig-8-2-9" data-figs="8.2.9">
  <img src="/figs/ch08/fig-8-2-9.png" alt="Fig. 8.2.9 SPSS Tukey output" />
  <figcaption><strong>Fig. 8.2.9</strong> SPSS output for Tukey's HSD, Example 8.2.1.<br><strong>Hình 8.2.9</strong> Kết quả SPSS cho HSD của Tukey, Ví dụ 8.2.1.</figcaption>
</figure>

<figure id="fig-8-2-10" data-figs="8.2.10">
  <img src="/figs/ch08/fig-8-2-10.png" alt="Fig. 8.2.10 SPSS Bonferroni output" />
  <figcaption><strong>Fig. 8.2.10</strong> SPSS output for Bonferroni's method, Example 8.2.1.<br><strong>Hình 8.2.10</strong> Kết quả SPSS cho phương pháp Bonferroni, Ví dụ 8.2.1.</figcaption>
</figure>

<BiHeading anchor="khoi-day-du-ngau-nhien" en="8.3 The Randomized Complete Block Design" vi="8.3 Thiết kế khối đầy đủ ngẫu nhiên" />

<Parallel>
<template #en>

In the randomized complete block design, experimental units are grouped into homogeneous blocks, and each treatment appears once in every block. Blocking removes a known extraneous source of variation (for example, litter or field plot) from the error term, increasing precision. The model is

$$x_{ij} = \\mu + \\beta_i + \\tau_j + e_{ij}$$

where $\\beta_i$ is the block effect and $\\tau_j$ the treatment effect. The total sum of squares partitions into three parts:

$$SST = SSBl + SSTr + SSE$$

(block, treatment, and error sums of squares). Two variance ratios are tested: treatments ($MSTr/MSE$) and, when of interest, blocks ($MSBl/MSE$). The MINITAB worksheet, dialog box with ANOVA table, and SAS output for Example 8.3.1 are shown in <FigRef figs="8.3.1">Fig. 8.3.1</FigRef> and in Figures 8.3.2–8.3.3 as in the book (only the worksheet figure image is bundled here).

</template>
<template #vi>

Trong thiết kế khối đầy đủ ngẫu nhiên (randomized complete block design), các đơn vị thí nghiệm được nhóm thành các khối (block) đồng nhất, và mỗi nghiệm thức xuất hiện một lần trong mỗi khối. Việc lập khối loại một nguồn biến thiên nhiễu đã biết (ví dụ lứa đẻ hay ô ruộng) khỏi số hạng sai số, giúp tăng độ chính xác. Mô hình là

$$x_{ij} = \\mu + \\beta_i + \\tau_j + e_{ij}$$

trong đó $\\beta_i$ là hiệu ứng khối và $\\tau_j$ là hiệu ứng nghiệm thức. Tổng bình phương toàn phần tách thành ba phần:

$$SST = SSBl + SSTr + SSE$$

(bình phương của khối, của nghiệm thức và của sai số). Hai tỷ số phương sai được kiểm định: nghiệm thức ($MSTr/MSE$) và, khi quan tâm, khối ($MSBl/MSE$). Bảng tính MINITAB, hộp thoại với bảng ANOVA và kết quả SAS cho Ví dụ 8.3.1 được trình bày ở <FigRef figs="8.3.1">Hình 8.3.1</FigRef> và ở các Hình 8.3.2–8.3.3 như trong sách (ở đây chỉ đóng gói ảnh hình bảng tính).

</template>
</Parallel>

<figure id="fig-8-3-1" data-figs="8.3.1">
  <img src="/figs/ch08/fig-8-3-1.png" alt="Fig. 8.3.1 MINITAB worksheet" />
  <figcaption><strong>Fig. 8.3.1</strong> MINITAB worksheet for Example 8.3.1.<br><strong>Hình 8.3.1</strong> Bảng tính MINITAB cho Ví dụ 8.3.1.</figcaption>
</figure>

<BiHeading anchor="do-lap-lai" en="8.4 The Repeated Measures Design" vi="8.4 Thiết kế đo lặp lại" />

<Parallel>
<template #en>

In the repeated measures design each subject receives every treatment (for example, measurements at successive time periods), so subjects serve as their own blocks. The analysis parallels the randomized block ANOVA, with a subjects (rows) sum of squares separated from error. MINITAB, SAS, and SPSS outputs for Example 8.4.1 follow the book. SPSS reports four tests; the first assumes sphericity (sphericity) and matches the MINITAB and SAS results, while the next three adjust the degrees of freedom when sphericity is violated. For these data sphericity was violated but every p value stayed below $\\alpha = .05$, so the decision did not change.

</template>
<template #vi>

Trong thiết kế đo lặp lại (repeated measures design), mỗi đối tượng nhận mọi nghiệm thức (ví dụ đo ở các thời điểm liên tiếp), nên chính các đối tượng đóng vai trò khối. Phân tích tương tự ANOVA khối ngẫu nhiên, với bình phương của đối tượng (hàng) được tách khỏi sai số. Các kết quả MINITAB, SAS và SPSS cho Ví dụ 8.4.1 theo đúng sách. SPSS báo cáo bốn kiểm định; kiểm định đầu tiên giả định tính cầu (sphericity) và khớp với kết quả MINITAB và SAS, còn ba kiểm định sau hiệu chỉnh bậc tự do khi tính cầu bị vi phạm. Với dữ liệu này tính cầu bị vi phạm nhưng mọi trị số p đều dưới $\\alpha = .05$ nên quyết định không đổi.

</template>
</Parallel>

<BiHeading anchor="thi-nghiem-giai-thua" en="8.5 The Factorial Experiment" vi="8.5 Thí nghiệm giai thừa" />

<Parallel>
<template #en>

A factorial experiment studies two or more factors simultaneously, so that both main effects and interaction (interaction) can be assessed. When the curves of one factor across levels of the other are parallel, there is no interaction (Figure 8.5.1 in the book); nonparallel curves signal interaction (Figure 8.5.2 in the book). For a two-factor design with $r$ rows (factor A), $c$ columns (factor B), and $n$ replicates, the total sum of squares partitions as

$$SST = SSA + SSB + SSAB + SSE$$

and three hypotheses are tested: no row effects, no column effects, and no interaction. Example 8.5.2 (MINITAB and SAS outputs) follows the book. The factorial layout is more efficient than separate one-factor experiments and is the only way to detect interaction.

</template>
<template #vi>

Thí nghiệm giai thừa (factorial experiment) nghiên cứu đồng thời hai hay nhiều nhân tố, nhờ đó đánh giá được cả hiệu ứng chính (main effects) lẫn tương tác (interaction). Khi các đường của một nhân tố qua các mức của nhân tố kia song song thì không có tương tác (Hình 8.5.1 trong sách); đường không song song báo hiệu có tương tác (Hình 8.5.2 trong sách). Với thiết kế hai nhân tố có $r$ hàng (nhân tố A), $c$ cột (nhân tố B) và $n$ lần lặp, tổng bình phương toàn phần tách thành

$$SST = SSA + SSB + SSAB + SSE$$

và ba giả thuyết được kiểm định: không có hiệu ứng hàng, không có hiệu ứng cột, và không có tương tác. Ví dụ 8.5.2 (kết quả MINITAB và SAS) theo đúng sách. Bố trí giai thừa hiệu quả hơn các thí nghiệm một nhân tố riêng lẻ và là cách duy nhất phát hiện tương tác.

</template>
</Parallel>

<BiHeading anchor="tom-tat" en="8.6 Summary" vi="8.6 Tóm tắt" />

<Parallel>
<template #en>

- ANOVA partitions total variation into components attributable to specific sources; the ratios of mean squares (V.R.) are compared with the F distribution.
- The completely randomized design uses $SST = SSA + SSW$ with $V.R. = MSA/MSW$ on $k-1$ and $N-k$ degrees of freedom; it extends the two-sample t test to three or more means.
- The randomized block design adds a block sum of squares ($SST = SSBl + SSTr + SSE$) to remove a known extraneous source from error.
- The repeated measures design uses subjects as their own blocks; watch the sphericity assumption in software output.
- The factorial experiment adds an interaction sum of squares ($SST = SSA + SSB + SSAB + SSE$) and tests row, column, and interaction effects.
- After a significant F, use a multiple-comparison procedure (Tukey HSD, Bonferroni) rather than many separate t tests.

</template>
<template #vi>

- ANOVA tách tổng biến thiên thành các thành phần quy cho từng nguồn cụ thể; các tỷ số bình phương trung bình (V.R.) được so với phân phối F.
- Thiết kế hoàn toàn ngẫu nhiên dùng $SST = SSA + SSW$ với $V.R. = MSA/MSW$ trên $k-1$ và $N-k$ bậc tự do; nó mở rộng kiểm định t hai mẫu lên ba hay nhiều trung bình.
- Thiết kế khối ngẫu nhiên thêm bình phương khối ($SST = SSBl + SSTr + SSE$) để loại một nguồn nhiễu đã biết khỏi sai số.
- Thiết kế đo lặp lại dùng chính đối tượng làm khối; chú ý giả định tính cầu trong kết quả phần mềm.
- Thí nghiệm giai thừa thêm bình phương tương tác ($SST = SSA + SSB + SSAB + SSE$) và kiểm định hiệu ứng hàng, cột và tương tác.
- Sau khi F có ý nghĩa, dùng thủ tục so sánh bội (HSD của Tukey, Bonferroni) thay vì nhiều kiểm định t riêng lẻ.

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected end-of-chapter exercises (see the book for the full set and data tables): 8.2.1–8.2.5 (completely randomized design: state hypotheses, complete the ANOVA table, test at the given alpha, and run Tukey comparisons where significant); 8.3.1–8.3.3 (randomized block design); 8.4.1 (repeated measures, comment on sphericity); 8.5.1–8.5.2 (factorial experiment: test main effects and interaction). Review questions and the vocabulary list at the end of the chapter are not translated here.

</template>
<template #vi>

Các bài tập chọn lọc cuối chương (xem sách để có đầy đủ đề và bảng số liệu): 8.2.1–8.2.5 (thiết kế hoàn toàn ngẫu nhiên: nêu giả thuyết, hoàn thành bảng ANOVA, kiểm định ở mức alpha đã cho, và so sánh bội Tukey khi có ý nghĩa); 8.3.1–8.3.3 (thiết kế khối ngẫu nhiên); 8.4.1 (đo lặp lại, nhận xét về tính cầu); 8.5.1–8.5.2 (thí nghiệm giai thừa: kiểm định hiệu ứng chính và tương tác). Các câu hỏi ôn tập và bảng từ vựng cuối chương không dịch ở đây.

</template>
</Parallel>

</CalloutBox>
