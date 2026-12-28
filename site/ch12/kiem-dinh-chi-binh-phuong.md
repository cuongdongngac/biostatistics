---
title: "Chapter 12: The Chi-Square Distribution and the Analysis of Frequencies"
description: "Chương 12: Phân phối chi-bình phương và phân tích số liệu tần số — tính chất, kiểm định phù hợp, độc lập"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy logistic</span><span class=\"nav-en\">Logistic Regression</span></span>"
  link: "/ch11/hoi-quy-logistic"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đồng nhất và kiểm định chính xác</span><span class=\"nav-en\">Homogeneity and Exact Tests</span></span>"
  link: "/ch12/dong-nhat-nguy-co-song-con"
---

<BiHeading :level="1" anchor="chuong-12" en="Chapter 12: The Chi-Square Distribution and the Analysis of Frequencies" vi="Chương 12: Phân phối chi-bình phương và phân tích số liệu tần số" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter presents the chi-square distribution and its uses in analyzing count and frequency data: goodness-of-fit tests, tests of independence, and tests of homogeneity. It then covers the Fisher exact test, epidemiological measures (relative risk, odds ratio, the Mantel–Haenszel statistic), and survival analysis.

- 12.1 Introduction
- 12.2 The mathematical properties of the chi-square distribution
- 12.3 Tests of goodness-of-fit
- 12.4 Tests of independence
- 12.5–12.9 (continued on the next page): homogeneity, Fisher exact test, relative risk / odds ratio / Mantel–Haenszel, survival analysis, summary

</template>
<template #vi>

Chương này trình bày phân phối chi-bình phương (chi-square distribution) và các ứng dụng phân tích số liệu đếm và tần số (count and frequency data): kiểm định độ phù hợp (goodness-of-fit), kiểm định độc lập (independence) và kiểm định đồng nhất (homogeneity). Tiếp theo là kiểm định chính xác Fisher (Fisher exact test), các đo lường dịch tễ (nguy cơ tương đối, tỷ số odds, thống kê Mantel–Haenszel) và phân tích sống còn (survival analysis).

- 12.1 Giới thiệu
- 12.2 Tính chất toán học của phân phối chi-bình phương
- 12.3 Kiểm định độ phù hợp
- 12.4 Kiểm định độc lập
- 12.5–12.9 (tiếp ở trang sau): đồng nhất, kiểm định chính xác Fisher, nguy cơ tương đối / tỷ số odds / Mantel–Haenszel, phân tích sống còn, tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand the mathematical properties of the chi-square distribution.
2. be able to use the chi-square distribution for goodness-of-fit tests.
3. be able to construct and use contingency tables to test independence and homogeneity.
4. be able to apply Fisher's exact test for $2 \times 2$ tables.
5. understand how to calculate and interpret relative risk, odds ratios, and the Mantel–Haenszel statistic.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu các tính chất toán học của phân phối chi-bình phương.
2. dùng được phân phối chi-bình phương cho kiểm định độ phù hợp.
3. lập và sử dụng được bảng ngẫu nhiên (contingency table) để kiểm định độc lập và đồng nhất.
4. áp dụng được kiểm định chính xác Fisher cho bảng $2 \times 2$.
5. hiểu cách tính và diễn giải nguy cơ tương đối (relative risk), tỷ số odds (odds ratio) và thống kê Mantel–Haenszel.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu-12-1" en="12.1 Introduction" vi="12.1 Giới thiệu" />

<Parallel>
<template #en>

In the chapters on estimation and hypothesis testing, brief mention was made of the chi-square distribution in the construction of confidence intervals for, and the testing of hypotheses concerning, a population variance. This distribution, one of the most widely used in statistical applications, has many other uses.

The chi-square distribution is the most frequently employed statistical technique for the analysis of count or frequency data. For example, we may know for a sample of hospitalized patients how many are male and how many are female, along with each patient's type of insurance coverage (private, Medicare, Medicaid). We may wish to know whether the type of insurance coverage differs according to gender in the population. For another sample we may have frequencies for each diagnostic category and each geographic area, and ask whether area of residence is related to diagnosis. We will learn how to use chi-square analysis to answer these types of questions.

</template>
<template #vi>

Trong các chương về ước lượng và kiểm định giả thuyết, phân phối chi-bình phương đã được nhắc tới khi lập khoảng tin cậy cho, và kiểm định giả thuyết về, phương sai quần thể (population variance). Đây là một trong những phân phối được dùng rộng rãi nhất trong các ứng dụng thống kê, với nhiều công dụng khác.

Phân phối chi-bình phương là kỹ thuật thống kê được dùng thường xuyên nhất để phân tích số liệu đếm hay tần số. Ví dụ, với một mẫu bệnh nhân nội trú, ta biết có bao nhiêu nam và bao nhiêu nữ, cùng loại hình bảo hiểm y tế của mỗi người (tư nhân, Medicare, Medicaid). Ta muốn biết liệu loại hình bảo hiểm có khác nhau theo giới tính trong quần thể hay không. Với một mẫu khác, ta có tần số theo từng nhóm chẩn đoán và từng khu vực địa lý, và muốn biết nơi cư trú có liên quan tới chẩn đoán hay không. Chương này sẽ học cách dùng phân tích chi-bình phương để trả lời những câu hỏi dạng này.

</template>
</Parallel>

<BiHeading anchor="tinh-chat-chi-binh-phuong-12-2" en="12.2 The Mathematical Properties of the Chi-Square Distribution" vi="12.2 Tính chất toán học của phân phối chi-bình phương" />

<Parallel>
<template #en>

The chi-square distribution may be derived from normal distributions. If $z$ is a standard normal variable, then $z^2$ follows a chi-square distribution with 1 degree of freedom. In general, the sum of $n$ independent squared standard normal variables follows the chi-square distribution with $n$ degrees of freedom:

$$\chi^2 = z_1^2 + z_2^2 + \cdots + z_n^2$$

The mathematical form of the chi-square density with $k$ degrees of freedom is

$$f(u) = \frac{u^{(k/2)-1} e^{-u/2}}{2^{k/2}\,\Gamma(k/2)}, \quad u > 0$$

where $e = 2.71828\ldots$ and $k$ is the number of degrees of freedom. The mean and variance of the distribution are $k$ and $2k$, respectively. The modal value is $k - 2$ for $k \geq 2$, and zero for $k = 1$. The distribution takes values between 0 and infinity only — never negative values, since it is a sum of squared quantities. The sum of two or more independent chi-square variables also follows a chi-square distribution.

Observed versus expected frequencies: the observed frequencies ($O_i$) are the numbers of subjects in the sample falling into the categories of interest; the expected frequencies ($E_i$) are the numbers one would expect if some null hypothesis were true. For example, in a sample of 100 hospital patients with 50 married, 30 single, 15 widowed, and 5 divorced, the null hypothesis of equal representation in the four categories gives expected frequencies of 25 in each.

The test statistic for the chi-square tests in this chapter is

$$X^2 = \sum_{i=1}^{k}\frac{(O_i - E_i)^2}{E_i} \tag{12.2.4}$$

When $H_0$ is true, $X^2$ is distributed approximately as $\chi^2$ with $k - r$ degrees of freedom, where $k$ is the number of groups and $r$ is the number of restrictions (one restriction for forcing $\sum E_i = \sum O_i$, plus one for each parameter estimated from the sample). Only a sufficiently large value of $X^2$ causes rejection of $H_0$. Small expected frequencies (below 1, or many below 5) should be handled by combining adjacent categories, following Cochran's suggestions.

</template>
<template #vi>

Phân phối chi-bình phương có thể suy ra từ phân phối chuẩn. Nếu $z$ là biến chuẩn tắc (standard normal) thì $z^2$ tuân theo phân phối chi-bình phương với 1 bậc tự do (degree of freedom). Tổng quát, tổng của $n$ biến chuẩn tắc bình phương độc lập tuân theo phân phối chi-bình phương với $n$ bậc tự do:

$$\chi^2 = z_1^2 + z_2^2 + \cdots + z_n^2$$

Dạng toán học của hàm mật độ chi-bình phương với $k$ bậc tự do là

$$f(u) = \frac{u^{(k/2)-1} e^{-u/2}}{2^{k/2}\,\Gamma(k/2)}, \quad u > 0$$

trong đó $e = 2{,}71828\ldots$ và $k$ là số bậc tự do. Số trung bình (mean) và phương sai (variance) của phân phối lần lượt là $k$ và $2k$. Giá trị mode là $k - 2$ khi $k \geq 2$, và bằng 0 khi $k = 1$. Phân phối chỉ nhận giá trị từ 0 tới vô cùng — không bao giờ âm, vì nó là tổng các đại lượng đã bình phương. Tổng của hai hay nhiều biến chi-bình phương độc lập cũng tuân theo phân phối chi-bình phương.

Tần số quan sát so với tần số kỳ vọng: tần số quan sát ($O_i$) là số đối tượng trong mẫu rơi vào các hạng mục quan tâm; tần số kỳ vọng ($E_i$) là số đối tượng ta trông đợi nếu một giả thuyết không nào đó đúng. Ví dụ, mẫu 100 bệnh nhân nội trú gồm 50 người đã kết hôn, 30 độc thân, 15 góa và 5 ly hôn; giả thuyết không cho rằng bốn nhóm được đại diện đều nhau sẽ cho tần số kỳ vọng 25 ở mỗi nhóm.

Thống kê kiểm định (test statistic) cho các kiểm định chi-bình phương trong chương này là

$$X^2 = \sum_{i=1}^{k}\frac{(O_i - E_i)^2}{E_i} \tag{12.2.4}$$

Khi $H_0$ đúng, $X^2$ có phân phối xấp xỉ $\chi^2$ với $k - r$ bậc tự do, trong đó $k$ là số nhóm và $r$ là số ràng buộc (một ràng buộc do bắt $\sum E_i = \sum O_i$, cộng một ràng buộc cho mỗi tham số ước lượng từ mẫu). Chỉ giá trị $X^2$ đủ lớn mới dẫn tới bác bỏ $H_0$. Tần số kỳ vọng nhỏ (dưới 1, hoặc nhiều ô dưới 5) nên xử lý bằng cách gộp các hạng mục kề nhau, theo khuyến nghị của Cochran.

</template>
</Parallel>

<BiHeading anchor="kiem-dinh-phu-hop-12-3" en="12.3 Tests of Goodness-of-Fit" vi="12.3 Kiểm định độ phù hợp" />

<Parallel>
<template #en>

A goodness-of-fit test decides whether an observed distribution of frequencies is compatible with some preconceived or hypothesized distribution. The data are placed into mutually exclusive categories, and the knowledge of the hypothesized distribution (normal, binomial, Poisson, or any other) is used to compute the expected frequency of each category. If the discrepancy between observed and expected frequencies is small enough to be attributed to chance, the sample may have come from that distribution.

<FigRef figs="12.3.1">Fig. 12.3.1</FigRef> shows how expected relative frequencies are obtained under normality: the area under the normal curve to the left of a value $x_0$ equals the relative frequency of values at or below $x_0$, found by converting to $z_0 = (x_0 - \mu)/\sigma$ and consulting the standard normal table.

</template>
<template #vi>

Kiểm định độ phù hợp (goodness-of-fit test) trả lời câu hỏi liệu một phân phối tần số quan sát có tương thích với một phân phối đã định trước hay giả định hay không. Số liệu được xếp vào các hạng mục loại trừ lẫn nhau, rồi dùng kiến thức về phân phối giả định (chuẩn, nhị thức, Poisson hay bất kỳ phân phối nào khác) để tính tần số kỳ vọng của mỗi hạng mục. Nếu chênh lệch giữa tần số quan sát và kỳ vọng đủ nhỏ để quy cho ngẫu nhiên, mẫu có thể đến từ phân phối đó.

<FigRef figs="12.3.1">Hình 12.3.1</FigRef> minh họa cách tính tần số tương đối kỳ vọng dưới giả định chuẩn: diện tích dưới đường cong chuẩn về phía trái của giá trị $x_0$ bằng tần số tương đối của các giá trị bằng hoặc dưới $x_0$, tính bằng cách chuyển sang $z_0 = (x_0 - \mu)/\sigma$ rồi tra bảng chuẩn tắc.

</template>
</Parallel>

<figure id="fig-12-3-1" data-figs="12.3.1">
  <img src="/figs/ch12/fig-12-3-1.png" alt="Fig. 12.3.1 Normal curve with shaded left-tail area up to x0" />
  <figcaption><strong>Fig. 12.3.1</strong> A normal distribution showing the relative frequency of occurrence of values less than or equal to $x_0$.<br><strong>Hình 12.3.1</strong> Phân phối chuẩn thể hiện tần số tương đối của các giá trị nhỏ hơn hoặc bằng $x_0$ (phần diện tích tô đậm).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 12.3.1 The Normal Distribution.** Cranor and Christensen studied pharmaceutical care outcomes for diabetes patients. For 47 subjects, cholesterol levels are summarized in Table 12.3.1. Do these data indicate the sample did not come from a normally distributed population ($\alpha = .05$)?

The sample mean and standard deviation from the grouped data are $\bar{x} = 205.5$ and $s = 35.3$. For the interval 100.0–124.9, the $z$ values of the limits are $-2.39$ and $-1.78$; the area between them is $.0375 - .0084 = .0291$, giving an expected frequency of $47(.0291) = 1.4$. Repeating for all intervals (Table 12.3.2) and computing $\sum(O_i - E_i)^2/E_i$ gives $X^2 = 10.566$ (Table 12.3.3) with $8 - 3 = 5$ degrees of freedom (eight classes minus three restrictions: matching totals and estimating $\mu$, $\sigma$). Since $10.566 < 11.070$ (the critical value $\chi^2_{.95,5}$), we cannot reject $H_0$: the sample may have come from a normal population.

**EXAMPLE 12.3.4 The Uniform Distribution.** The Southern Nevada Health District reported vaccine-preventable influenza cases for December 2005–April 2006 (Table 12.3.9). Under uniformity, each of the 5 months expects $200/5 = 40$ cases. The MINITAB output in <FigRef figs="12.3.2">Fig. 12.3.2</FigRef> shows the observed versus expected bar chart and contributions: $X^2 = 97.15$ with $df = 4$, $p = .000$. Since $97.15 > 13.277$, we reject uniformity of flu cases across months.

</template>
<template #vi>

**VÍ DỤ 12.3.1 Phân phối chuẩn.** Cranor và Christensen nghiên cứu kết quả chăm sóc dược cho bệnh nhân đái tháo đường. Mức cholesterol của 47 đối tượng được tóm tắt trong Bảng 12.3.1. Liệu số liệu có cho thấy mẫu không đến từ quần thể phân phối chuẩn ($\alpha = .05$)?

Số trung bình mẫu và độ lệch chuẩn tính từ số liệu gộp nhóm là $\bar{x} = 205{,}5$ và $s = 35{,}3$. Với khoảng 100,0–124,9, các giá trị $z$ của hai giới hạn là $-2{,}39$ và $-1{,}78$; diện tích giữa chúng là $0{,}0375 - 0{,}0084 = 0{,}0291$, cho tần số kỳ vọng $47(0{,}0291) = 1{,}4$. Lặp lại cho mọi khoảng (Bảng 12.3.2) rồi tính $\sum(O_i - E_i)^2/E_i$ được $X^2 = 10{,}566$ (Bảng 12.3.3) với $8 - 3 = 5$ bậc tự do (tám lớp trừ ba ràng buộc: cân bằng tổng và ước lượng $\mu$, $\sigma$). Vì $10{,}566 < 11{,}070$ (giá trị tới hạn $\chi^2_{0{,}95;5}$), ta không bác bỏ $H_0$: mẫu có thể đến từ quần thể phân phối chuẩn.

**VÍ DỤ 12.3.4 Phân phối đều.** Cơ quan Y tế Quận Nam Nevada báo cáo các ca cúm phòng được bằng vắc-xin từ tháng 12/2005 đến tháng 4/2006 (Bảng 12.3.9). Dưới giả định đều, mỗi tháng trong 5 tháng kỳ vọng $200/5 = 40$ ca. Kết quả MINITAB trong <FigRef figs="12.3.2">Hình 12.3.2</FigRef> cho biểu đồ cột quan sát so với kỳ vọng và các thành phần đóng góp: $X^2 = 97{,}15$ với $df = 4$, $p = 0{,}000$. Vì $97{,}15 > 13{,}277$, ta bác bỏ tính đều của các ca cúm giữa các tháng.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-12-3-2" data-figs="12.3.2">
  <img src="/figs/ch12/fig-12-3-2.png" alt="Fig. 12.3.2 MINITAB chi-square goodness-of-fit output for Example 12.3.4" />
  <figcaption><strong>Fig. 12.3.2</strong> MINITAB output for Example 12.3.4 (chi-square goodness-of-fit test against a uniform distribution).<br><strong>Hình 12.3.2</strong> Kết quả MINITAB cho Ví dụ 12.3.4 (kiểm định chi-bình phương độ phù hợp với phân phối đều).</figcaption>
</figure>

<Parallel>
<template #en>

Other worked examples in the text (stated here for coverage; full class-interval arithmetic follows the same pattern as above): Example 12.3.2 tests 100 samples of 25 patients against a binomial distribution with $p = .2$ (combining the first two classes so every $E_i > 1$); Example 12.3.3 tests 90 days of emergency admissions against a Poisson distribution with $\lambda = 3$ (combining the last three classes; $df = 8$; $X^2$ below the critical value $15.507$, so $H_0$ is not rejected).

</template>
<template #vi>

Các ví dụ khác trong sách (ghi nhận để bao quát; phép tính chi tiết theo từng khoảng lớp làm tương tự như trên): Ví dụ 12.3.2 kiểm định 100 mẫu, mỗi mẫu 25 bệnh nhân, với phân phối nhị thức (binomial) $p = 0{,}2$ (gộp hai lớp đầu để mọi $E_i > 1$); Ví dụ 12.3.3 kiểm định số ca cấp cứu trong 90 ngày với phân phối Poisson $\lambda = 3$ (gộp ba lớp cuối; $df = 8$; $X^2$ dưới giá trị tới hạn $15{,}507$ nên không bác bỏ $H_0$).

</template>
</Parallel>

<BiHeading anchor="kiem-dinh-doc-lap-12-4" en="12.4 Tests of Independence" vi="12.4 Kiểm định độc lập" />

<Parallel>
<template #en>

Perhaps the most frequent use of the chi-square distribution is to test the null hypothesis that two criteria of classification, applied to the same set of entities, are independent. The cross-classification is displayed in a contingency table: $r$ rows for the levels of one criterion and $c$ columns for the levels of the other.

Under independence, the probability of joint occurrence equals the product of the marginal probabilities (Chapter 3, Equation 3.4.4). Hence the expected frequency of cell $(i,j)$ is

$$E_{ij} = \frac{(\text{row } i \text{ total}) \times (\text{column } j \text{ total})}{\text{grand total}}$$

and $X^2 = \sum(O_{ij} - E_{ij})^2/E_{ij}$ follows approximately $\chi^2$ with $(r-1)(c-1)$ degrees of freedom. For a $2 \times 2$ table with observed frequencies $a, b, c, d$ (Table 12.4.5), the shortcut formula is

$$X^2 = \frac{n(ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)} \tag{12.4.1}$$

with 1 degree of freedom. Yates's correction for continuity for $2 \times 2$ tables subtracts $n/2$ from $|ad - bc|$ before squaring:

$$X^2_{\text{corr}} = \frac{n\left(|ad - bc| - n/2\right)^2}{(a+b)(c+d)(a+c)(b+d)} \tag{12.4.2}$$

though many recent authors recommend against its routine use. Cochran's rule for contingency tables: with more than 1 degree of freedom, a minimum expectation of 1 is allowable if no more than 20% of cells have expectations below 5 (combine adjacent rows/columns when logical). The MINITAB procedure and output for Example 12.4.1 are shown in Figure 12.4.1, and a partial SAS PROC FREQ printout in Figure 12.4.2 (both figures have no extracted images in this edition's artifact set, so they are described here in words only).

</template>
<template #vi>

Ứng dụng thường gặp nhất của phân phối chi-bình phương có lẽ là kiểm định giả thuyết không cho rằng hai tiêu chí phân loại, áp dụng trên cùng một tập đối tượng, là độc lập (independent). Kết quả phân loại chéo được trình bày trong bảng ngẫu nhiên (contingency table): $r$ hàng cho các mức của tiêu chí này và $c$ cột cho các mức của tiêu chí kia.

Dưới giả định độc lập, xác suất đồng thời bằng tích các xác suất biên (Chương 3, Công thức 3.4.4). Do đó tần số kỳ vọng của ô $(i,j)$ là

$$E_{ij} = \frac{(\text{tổng hàng } i) \times (\text{tổng cột } j)}{\text{tổng chung}}$$

và $X^2 = \sum(O_{ij} - E_{ij})^2/E_{ij}$ có phân phối xấp xỉ $\chi^2$ với $(r-1)(c-1)$ bậc tự do. Với bảng $2 \times 2$ có tần số quan sát $a, b, c, d$ (Bảng 12.4.5), công thức rút gọn là

$$X^2 = \frac{n(ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)} \tag{12.4.1}$$

với 1 bậc tự do. Hiệu chỉnh liên tục Yates (Yates's correction) cho bảng $2 \times 2$ trừ $n/2$ khỏi $|ad - bc|$ trước khi bình phương:

$$X^2_{\text{hc}} = \frac{n\left(|ad - bc| - n/2\right)^2}{(a+b)(c+d)(a+c)(b+d)} \tag{12.4.2}$$

dù nhiều tác giả gần đây khuyến nghị không nên dùng thường quy. Quy tắc Cochran cho bảng ngẫu nhiên: với hơn 1 bậc tự do, kỳ vọng tối thiểu 1 được chấp nhận nếu không quá 20% số ô có kỳ vọng dưới 5 (gộp hàng/cột kề nhau khi hợp lý). Quy trình MINITAB và kết quả cho Ví dụ 12.4.1 ở Hình 12.4.1, và một phần kết quả SAS PROC FREQ ở Hình 12.4.2 (hai hình này không có ảnh trích xuất nên chỉ mô tả bằng lời).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 12.4.1 Folic acid and race.** Stepanuk et al. asked whether preconceptional folic acid use and race are independent among 693 pregnant callers (Table 12.4.3). The expected frequency of the first cell is $(559 \times 282)/636 = 247.86$; the remaining expectations are computed similarly (Table 12.4.4). The computed $X^2$ with $(3-1)(2-1) = 2$ degrees of freedom exceeds the critical value at $\alpha = .05$, so $H_0$ is rejected: folic acid use and race are not independent.

**EXAMPLE 12.4.2 Falls and lifestyle change.** Silver and Aiello cross-classified 233 polio survivors by fear of falling and lifestyle changes (Table 12.4.6, a $2 \times 2$ table). Equation 12.4.1 gives a significant $X^2$ at the .05 level (critical value 3.841), so fear of falling and lifestyle change are not independent. Applying Yates's correction (12.4.2) leaves the conclusion unchanged.

</template>
<template #vi>

**VÍ DỤ 12.4.1 Axit folic và chủng tộc.** Stepanuk và cộng sự hỏi liệu dùng axit folic trước thụ thai và chủng tộc có độc lập ở 693 thai phụ gọi điện (Bảng 12.4.3). Tần số kỳ vọng của ô đầu là $(559 \times 282)/636 = 247{,}86$; các ô còn lại tính tương tự (Bảng 12.4.4). Giá trị $X^2$ tính được với $(3-1)(2-1) = 2$ bậc tự do vượt giá trị tới hạn ở $\alpha = 0{,}05$, nên bác bỏ $H_0$: việc dùng axit folic và chủng tộc không độc lập.

**VÍ DỤ 12.4.2 Ngã và thay đổi lối sống.** Silver và Aiello phân loại chéo 233 người sống sót sau bại liệt theo nỗi sợ ngã và thay đổi lối sống (Bảng 12.4.6, bảng $2 \times 2$). Công thức 12.4.1 cho $X^2$ có ý nghĩa ở mức 0,05 (trị tới hạn 3,841), nên nỗi sợ ngã và thay đổi lối sống không độc lập. Áp dụng hiệu chỉnh Yates (12.4.2) vẫn giữ nguyên kết luận.

</template>
</Parallel>

</CalloutBox>
