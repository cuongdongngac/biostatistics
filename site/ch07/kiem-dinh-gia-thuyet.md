---
title: "Chapter 7: Hypothesis Testing (Part 1)"
description: "Chương 7: Kiểm định giả thuyết (Phần 1) — khái niệm, quy trình 10 bước, một trung bình, hiệu hai trung bình, so sánh cặp"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ước lượng</span><span class=\"nav-en\">Estimation</span></span>"
  link: "/ch06/uoc-luong"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiểm định giả thuyết (Phần 2)</span><span class=\"nav-en\">Hypothesis Testing (Part 2)</span></span>"
  link: "/ch07/kiem-dinh-gia-thuyet-2"
---

<BiHeading :level="1" anchor="chuong-7" en="Chapter 7: Hypothesis Testing" vi="Chương 7: Kiểm định giả thuyết" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

Hypothesis testing is the second of the two general areas of statistical inference (the other is estimation, covered in Chapter 6). A hypothesis test helps the clinician, researcher, or administrator reach a conclusion about a population by examining a sample. Confidence intervals may be used to arrive at the same conclusions that are reached through hypothesis tests, and this chapter presents the ten-step format followed throughout the remainder of this book.

- 7.1 Introduction
- 7.2 Hypothesis testing: a single population mean
- 7.3 Hypothesis testing: the difference between two population means
- 7.4 Paired comparisons
- 7.5 Hypothesis testing: a single population proportion
- 7.6 Hypothesis testing: the difference between two population proportions
- 7.7 Hypothesis testing: a single population variance
- 7.8 Hypothesis testing: the ratio of two population variances
- 7.9 The type II error and the power of a test
- 7.10 Determining sample size to control type II errors
- 7.11 Summary (see [Part 2](/ch07/kiem-dinh-gia-thuyet-2#tom-tat-chuong))

</template>
<template #vi>

Kiểm định giả thuyết (hypothesis testing) là lĩnh vực tổng quát thứ hai của suy luận thống kê (lĩnh vực còn lại là ước lượng, trình bày ở Chương 6). Kiểm định giả thuyết giúp nhà lâm sàng, nhà nghiên cứu hoặc nhà quản lý đi đến kết luận về một quần thể (population) bằng cách khảo sát một mẫu (sample). Khoảng tin cậy (confidence interval) cũng có thể cho cùng kết luận như kiểm định giả thuyết, và chương này trình bày quy trình 10 bước được dùng xuyên suốt phần còn lại của sách.

- 7.1 Giới thiệu
- 7.2 Kiểm định giả thuyết: trung bình một quần thể
- 7.3 Kiểm định giả thuyết: hiệu hai trung bình quần thể
- 7.4 So sánh cặp (paired comparisons)
- 7.5 Kiểm định giả thuyết: tỷ lệ một quần thể
- 7.6 Kiểm định giả thuyết: hiệu hai tỷ lệ quần thể
- 7.7 Kiểm định giả thuyết: phương sai một quần thể
- 7.8 Kiểm định giả thuyết: tỷ số hai phương sai quần thể
- 7.9 Sai lầm loại II và lực kiểm định (power)
- 7.10 Xác định cỡ mẫu để kiểm soát sai lầm loại II
- 7.11 Tóm tắt (xem [Phần 2](/ch07/kiem-dinh-gia-thuyet-2#tom-tat-chuong))

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand how to correctly state a null and an alternative hypothesis and carry out a structured hypothesis test;
2. understand the concepts of type I error, type II error, and the power of a test;
3. be able to calculate and interpret *z*, *t*, *F*, and chi-square test statistics for making statistical inferences;
4. understand how to calculate and interpret *p* values.

</template>
<template #vi>

Sau khi học chương này, sinh viên sẽ:

1. hiểu cách phát biểu đúng giả thuyết không (null hypothesis) và giả thuyết đối (alternative hypothesis) và thực hiện một kiểm định giả thuyết có cấu trúc;
2. hiểu các khái niệm sai lầm loại I (type I error), sai lầm loại II (type II error) và lực kiểm định (power);
3. có thể tính toán và diễn giải các thống kê kiểm định *z*, *t*, *F* và khi-bình-phương (chi-square) để suy luận thống kê;
4. hiểu cách tính và diễn giải giá trị *p* (p value).

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="7.1 Introduction" vi="7.1 Giới thiệu" />

<Parallel>
<template #en>

Hypothesis testing and estimation are the two types of statistical inference, and they are not as different as they appear: one may use confidence intervals to reach the same conclusions as the tests in this chapter. A hypothesis is simply a statement about one or more populations, frequently about their parameters. A hospital administrator may hypothesize that the average length of stay is 5 days; a physician may hypothesize that a drug is effective in 90 percent of cases. By hypothesis testing we decide whether such statements are compatible with the available data.

There are two kinds of hypotheses. The research hypothesis is the conjecture that motivates the research, for example a nurse's observation that certain clients respond better to a particular health-education program. Research hypotheses lead directly to statistical hypotheses, which are stated so that they may be evaluated by statistical techniques; this book focuses on the latter.

For convenience, every test in this book follows a ten-step procedure: (1) data, (2) assumptions, (3) hypotheses, (4) test statistic, (5) distribution of the test statistic, (6) decision rule, (7) calculation of the test statistic, (8) statistical decision, (9) conclusion, and (10) *p* value. There is nothing sacred about this format; it merely breaks the process into a logical sequence.

The two statistical hypotheses must be stated explicitly. The null hypothesis, denoted $H_0$, is the hypothesis to be tested — a statement of agreement with (or no difference from) conditions presumed true in the population, set up for the express purpose of being discredited. If it is not rejected, we say the data do not provide sufficient evidence to reject it; if it is rejected, the data support some other hypothesis. The alternative hypothesis, denoted $H_A$, states what we will believe is true if the sample causes us to reject $H_0$; it usually coincides with the research hypothesis.

Rules for stating hypotheses: (a) what you hope to conclude usually goes in the alternative hypothesis; (b) the null hypothesis must contain a statement of equality (either $=$, $\le$, or $\ge$), for example $H_0: \mu = 50$ versus $H_A: \mu \ne 50$, $H_0: \mu \le 50$ versus $H_A: \mu > 50$, or $H_0: \mu \ge 50$ versus $H_A: \mu < 50$; (c) the null hypothesis is the hypothesis tested; (d) the two hypotheses are complementary and exhaust all possibilities. Neither testing nor inference proves a hypothesis; failure to reject $H_0$ means it *may* be true.

The general formula for a test statistic used throughout this book is

$$\text{test statistic} = \frac{\text{relevant statistic} - \text{hypothesized parameter}}{\text{standard error of the relevant statistic}}.$$

The decision rule divides all possible values of the test statistic into a rejection region (critical region) and a nonrejection region. The boundary values are the critical values. The level of significance, $\alpha$, is the probability of rejecting a true null hypothesis — the area under the curve over the rejection region; common values are .01, .05, and .10. A computed value falling in the rejection region is said to be significant. The type I error is rejecting a true $H_0$; the type II error, with probability $\beta$, is failing to reject a false $H_0$. We fix $\alpha$ small but exercise no direct control over $\beta$, which in most practical situations is larger than $\alpha$. <FigRef figs="7.1.1">Fig. 7.1.1</FigRef> summarizes the four possible outcomes as a confusion matrix, and <FigRef figs="7.1.2">Fig. 7.1.2</FigRef> flowcharts the ten steps.

The *p* value is the probability, when $H_0$ is true, of a test-statistic value at least as extreme as the one specified — equivalently, the smallest $\alpha$ at which $H_0$ can be rejected. If $p \le \alpha$ we reject $H_0$; otherwise we do not reject it (never say we "accept" it, since a type II error may have been committed). Reporting *p* values is more informative than merely stating significance at .05. Statistical software often prints the exact *p*; the statistical decision should be weighed with all other relevant evidence, and normality (for example Shapiro–Wilk or Anderson–Darling tests) should be checked before analysis, since Chapter 13 covers distribution-free alternatives when assumptions fail.

</template>
<template #vi>

Kiểm định giả thuyết và ước lượng là hai loại suy luận thống kê, và chúng không khác nhau như vẻ ngoài: ta có thể dùng khoảng tin cậy để đi đến cùng kết luận như các kiểm định trong chương này. Giả thuyết (hypothesis) đơn giản là một phát biểu về một hay nhiều quần thể, thường là về các tham số (parameter) của chúng. Một nhà quản lý bệnh viện có thể đưa giả thuyết rằng thời gian nằm viện trung bình là 5 ngày; một bác sĩ có thể đưa giả thuyết rằng một loại thuốc hiệu quả trong 90% trường hợp. Bằng kiểm định giả thuyết, ta quyết định các phát biểu ấy có tương thích với dữ liệu hiện có hay không.

Có hai loại giả thuyết. Giả thuyết nghiên cứu (research hypothesis) là phỏng đoán khởi phát nghiên cứu, ví dụ nhận xét của điều dưỡng rằng một số thân chủ đáp ứng tốt hơn với một chương trình giáo dục sức khỏe. Giả thuyết nghiên cứu dẫn trực tiếp tới giả thuyết thống kê (statistical hypothesis), được phát biểu sao cho có thể đánh giá bằng kỹ thuật thống kê; sách này tập trung vào loại thứ hai.

Để thuận tiện, mọi kiểm định trong sách tuân theo quy trình 10 bước: (1) dữ liệu (data), (2) giả định (assumptions), (3) giả thuyết (hypotheses), (4) thống kê kiểm định (test statistic), (5) phân phối của thống kê kiểm định, (6) quy tắc quyết định (decision rule), (7) tính thống kê kiểm định, (8) quyết định thống kê, (9) kết luận, và (10) giá trị *p*. Quy trình này không có gì bất biến; nó chỉ chia tiến trình thành một chuỗi hành động và quyết định hợp logic.

Hai giả thuyết thống kê phải được phát biểu rõ. Giả thuyết không (null hypothesis), ký hiệu $H_0$, là giả thuyết cần kiểm định — phát biểu tán thành (hoặc không khác biệt) với điều kiện được cho là đúng trong quần thể, dựng lên cốt để bác bỏ. Nếu không bác bỏ, ta nói dữ liệu chưa đủ bằng chứng để bác bỏ; nếu bác bỏ, dữ liệu ủng hộ một giả thuyết khác. Giả thuyết đối (alternative hypothesis), ký hiệu $H_A$, nêu điều ta sẽ tin là đúng nếu mẫu khiến ta bác bỏ $H_0$; nó thường trùng với giả thuyết nghiên cứu.

Quy tắc phát biểu giả thuyết: (a) điều bạn mong kết luận được thường đặt ở giả thuyết đối; (b) giả thuyết không phải chứa dấu bằng ($=$, $\le$ hoặc $\ge$), ví dụ $H_0: \mu = 50$ đối $H_A: \mu \ne 50$; $H_0: \mu \le 50$ đối $H_A: \mu > 50$; hoặc $H_0: \mu \ge 50$ đối $H_A: \mu < 50$; (c) giả thuyết không là giả thuyết được kiểm định; (d) hai giả thuyết bù nhau và bao quát mọi khả năng. Kiểm định hay suy luận đều không chứng minh giả thuyết; không bác bỏ $H_0$ nghĩa là nó *có thể* đúng.

Công thức tổng quát của thống kê kiểm định dùng xuyên suốt sách là

$$\text{thống kê kiểm định} = \frac{\text{thống kê liên quan} - \text{tham số giả định}}{\text{sai số chuẩn của thống kê liên quan}}.$$

Quy tắc quyết định chia mọi giá trị có thể của thống kê kiểm định thành miền bác bỏ (miền tới hạn, rejection/critical region) và miền không bác bỏ (nonrejection region); các giá trị ranh giới là giá trị tới hạn (critical values). Mức ý nghĩa (level of significance) $\alpha$ là xác suất bác bỏ một $H_0$ đúng — diện tích dưới đường cong trên miền bác bỏ; các giá trị thường dùng là .01, .05 và .10. Giá trị tính được rơi vào miền bác bỏ được gọi là có ý nghĩa (significant). Sai lầm loại I (type I error) là bác bỏ $H_0$ đúng; sai lầm loại II (type II error) với xác suất $\beta$ là không bác bỏ $H_0$ sai. Ta cố định $\alpha$ nhỏ nhưng không kiểm soát trực tiếp $\beta$, vốn trong thực tế thường lớn hơn $\alpha$. <FigRef figs="7.1.1">Hình 7.1.1</FigRef> tóm tắt bốn kết cục có thể dưới dạng ma trận nhầm lẫn (confusion matrix), và <FigRef figs="7.1.2">Hình 7.1.2</FigRef> là lưu đồ 10 bước.

Giá trị *p* (p value) là xác suất — khi $H_0$ đúng — của một giá trị thống kê kiểm định cực đoan ít nhất bằng giá trị đã tính; nói cách khác, đó là mức $\alpha$ nhỏ nhất mà tại đó $H_0$ còn bác bỏ được. Nếu $p \le \alpha$ ta bác bỏ $H_0$; ngược lại ta không bác bỏ (không bao giờ nói "chấp nhận", vì có thể đã phạm sai lầm loại II). Báo cáo *p* cho nhiều thông tin hơn là chỉ nêu có ý nghĩa ở mức .05. Phần mềm thống kê thường in *p* chính xác; quyết định thống kê chỉ là một chứng cứ trong quyết định hành chính/lâm sàng, và cần kiểm tra tính chuẩn (ví dụ test Shapiro–Wilk hay Anderson–Darling) trước khi phân tích, vì Chương 13 trình bày các phương pháp phi tham số khi giả định bị vi phạm.

Bảng sau tóm tắt các kết cục có thể (ma trận nhầm lẫn ở <FigRef figs="7.1.1">Hình 7.1.1</FigRef> trong sách; bảng này không có ảnh đi kèm nên nhắc chữ thường):

|  | $H_0$ đúng | $H_0$ sai |
|---|---|---|
| Không bác bỏ $H_0$ | Hành động đúng | Sai lầm loại II |
| Bác bỏ $H_0$ | Sai lầm loại I | Hành động đúng |

</template>
</Parallel>

<figure id="fig-7-1-2" data-figs="7.1.2">
  <img src="/figs/ch07/fig-7-1-2.png" alt="Fig. 7.1.2 Steps in the hypothesis testing procedure" />
  <figcaption><strong>Fig. 7.1.2</strong> Steps in the hypothesis testing procedure.<br><strong>Hình 7.1.2</strong> Các bước của quy trình kiểm định giả thuyết.</figcaption>
</figure>

<BiHeading anchor="mot-trung-binh" en="7.2 Hypothesis Testing: A Single Population Mean" vi="7.2 Kiểm định giả thuyết: trung bình một quần thể" />

<Parallel>
<template #en>

Three contexts are distinguished: (1) sampling from a normally distributed population with known variance, (2) with unknown variance, and (3) sampling from a population that is not normally distributed. Known-variance normal situations are rare but illustrate the procedure.

When sampling from a normal population with known variance, the test of $H_0: \mu = \mu_0$ uses

$$z = \frac{\bar{x} - \mu_0}{\sigma/\sqrt{n}} \tag{7.2.1}$$

which follows the standard normal distribution when $H_0$ is true.

**Example 7.2.1 (two-sided *z* test).** Can we conclude the mean age of a population differs from 30 years? A sample of $n = 10$ gives $\bar{x} = 27$; assume approximate normality with known $\sigma^2 = 20$. Hypotheses: $H_0: \mu = 30$ versus $H_A: \mu \ne 30$. With $\alpha = .05$ split equally over two tails, the critical values are $\pm 1.96$ (<FigRef figs="7.2.1">Fig. 7.2.1</FigRef>). The computed statistic is $z = (27 - 30)/\sqrt{20/10} = -2.12$, which falls in the rejection region, so $H_0$ is rejected at the .05 level; the mean is not 30. The two-sided *p* value is $.0170 + .0170 = .0340$. The same conclusion follows from the 95% confidence interval for $\mu$, $\bar{x} \pm 1.96\sqrt{20/10}$, which does not contain 30: in general, a two-sided $100(1-\alpha)$% interval rejects $H_0$ at level $\alpha$ exactly when the hypothesized parameter lies outside it.

**Example 7.2.2 (one-sided *z* test).** Asking instead whether $\mu < 30$ gives $H_0: \mu \ge 30$ versus $H_A: \mu < 30$ (the test is run at the equality point $\mu = 30$). With $\alpha = .05$ all in the lower tail, the critical value is $-1.645$ (<FigRef figs="7.2.2">Fig. 7.2.2</FigRef>). Since $-2.12 < -1.645$, $H_0$ is rejected; the one-sided *p* value is .0170. Had the question been $\mu > 30$, the rejection region would sit entirely in the upper tail with critical value $+1.645$.

When the population variance is unknown (the usual case), the test of $H_0: \mu = \mu_0$ uses

$$t = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \tag{7.2.2}$$

distributed as Student's *t* with $n - 1$ degrees of freedom when $H_0$ is true.

**Example 7.2.3 (two-sided *t* test).** Nakamura et al. studied days from injury to first MRI in 17 patients with combined ACL and grade-III MCL injuries (Table 7.2.1 in the book: 14, 9, 18, 26, 12, 0, 10, 4, 8, 21, 28, 24, 24, 2, 3, 14, 9). Is the population mean different from 15 days? With $\bar{x} = 13.2941$, $s = 8.88654$, $t = (13.2941 - 15)/(8.88654/\sqrt{17}) = -.791$ on 16 df; the $\alpha = .05$ critical values are $\pm 2.1199$ (<FigRef figs="7.2.3">Fig. 7.2.3</FigRef>), so $H_0$ is not rejected. The *p* value exceeds .20 (since $t = 1.337$ cuts off .10 in each tail and $.791 < 1.337$; <FigRef figs="7.2.4">Fig. 7.2.4</FigRef>).

For a non-normal population with a large sample ($n \ge 30$), the central limit theorem justifies

$$z = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \tag{7.2.3}$$

approximately standard normal (using $s$ for the unknown $\sigma$).

**Example 7.2.4 (large-sample one-sided test).** Among 157 African-American men seen with chest pain, mean systolic blood pressure was 146 mm Hg ($s = 27$). Testing $H_0: \mu \le 140$ versus $H_A: \mu > 140$ at $\alpha = .05$ (critical value 1.645; <FigRef figs="7.2.5">Fig. 7.2.5</FigRef>), $z = (146 - 140)/(27/\sqrt{157}) = 2.78 \ge 1.645$, so $H_0$ is rejected; the mean exceeds 140, with $p = 1 - .9973 = .0027$.

**Example 7.2.5 (computer analysis).** For 15 newborn head circumferences (cm) tested against $H_0: \mu = 34.5$ versus $H_A: \mu \ne 34.5$, MINITAB's one-sample *t* procedure (Stat ➤ Basic Statistics ➤ 1-Sample t) gives $t = -4.31$ with $p = .001$; SAS users obtain the test from PROC MEANS or PROC UNIVARIATE. The book's Figure 7.2.6 is a MINITAB dialog-box screenshot with no extractable diagram, so no figure is shown here. When neither *z* nor *t* is appropriate, the sign test of Chapter 13 is the nonparametric alternative. Figure 6.3.3 helps decide quickly whether the statistic should be *z* or *t*.

</template>
<template #vi>

Ba trường hợp được phân biệt: (1) chọn mẫu từ quần thể phân phối chuẩn với phương sai đã biết, (2) với phương sai chưa biết, và (3) chọn mẫu từ quần thể không phân phối chuẩn. Trường hợp chuẩn với phương sai đã biết hiếm gặp nhưng minh họa tốt quy trình.

Khi chọn mẫu từ quần thể chuẩn với phương sai đã biết, kiểm định $H_0: \mu = \mu_0$ dùng

$$z = \frac{\bar{x} - \mu_0}{\sigma/\sqrt{n}} \tag{7.2.1}$$

tuân theo phân phối chuẩn tắc khi $H_0$ đúng.

**Ví dụ 7.2.1 (kiểm định *z* hai phía).** Có thể kết luận tuổi trung bình của một quần thể khác 30 tuổi? Mẫu $n = 10$ cho $\bar{x} = 27$; giả định xấp xỉ chuẩn với $\sigma^2 = 20$ đã biết. Giả thuyết: $H_0: \mu = 30$ đối $H_A: \mu \ne 30$. Với $\alpha = .05$ chia đều hai đuôi, các giá trị tới hạn là $\pm 1.96$ (<FigRef figs="7.2.1">Hình 7.2.1</FigRef>). Thống kê tính được là $z = (27 - 30)/\sqrt{20/10} = -2.12$, rơi vào miền bác bỏ nên bác bỏ $H_0$ ở mức .05; số trung bình khác 30. Giá trị *p* hai phía là $.0170 + .0170 = .0340$. Cùng kết luận thu được từ khoảng tin cậy 95% của $\mu$, $\bar{x} \pm 1.96\sqrt{20/10}$, không chứa 30: nói chung, khoảng tin cậy hai phía $100(1-\alpha)$% bác bỏ $H_0$ ở mức $\alpha$ đúng khi tham số giả định nằm ngoài khoảng.

**Ví dụ 7.2.2 (kiểm định *z* một phía).** Nếu hỏi $\mu < 30$ thì $H_0: \mu \ge 30$ đối $H_A: \mu < 30$ (kiểm định thực hiện tại điểm bằng nhau $\mu = 30$). Với $\alpha = .05$ dồn hết vào đuôi dưới, giá trị tới hạn là $-1.645$ (<FigRef figs="7.2.2">Hình 7.2.2</FigRef>). Vì $-2.12 < -1.645$ nên bác bỏ $H_0$; *p* một phía là .0170. Nếu câu hỏi là $\mu > 30$, miền bác bỏ nằm hoàn toàn ở đuôi trên với giá trị tới hạn $+1.645$.

Khi phương sai quần thể chưa biết (trường hợp thường gặp), kiểm định $H_0: \mu = \mu_0$ dùng

$$t = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \tag{7.2.2}$$

tuân theo phân phối *t* Student với $n - 1$ bậc tự do (degrees of freedom) khi $H_0$ đúng.

**Ví dụ 7.2.3 (kiểm định *t* hai phía).** Nakamura và cộng sự nghiên cứu số ngày từ chấn thương đến lần chụp MRI đầu tiên ở 17 bệnh nhân rách ACL kèm rách MCL độ III (Bảng 7.2.1 trong sách: 14, 9, 18, 26, 12, 0, 10, 4, 8, 21, 28, 24, 24, 2, 3, 14, 9). Số ngày trung bình của quần thể có khác 15 ngày? Với $\bar{x} = 13.2941$, $s = 8.88654$, $t = (13.2941 - 15)/(8.88654/\sqrt{17}) = -.791$ trên 16 df; giá trị tới hạn ở $\alpha = .05$ là $\pm 2.1199$ (<FigRef figs="7.2.3">Hình 7.2.3</FigRef>) nên không bác bỏ $H_0$. Giá trị *p* vượt quá .20 (vì $t = 1.337$ cắt .10 mỗi đuôi mà $.791 < 1.337$; <FigRef figs="7.2.4">Hình 7.2.4</FigRef>).

Với quần thể không chuẩn nhưng mẫu lớn ($n \ge 30$), định lý giới hạn trung tâm (central limit theorem) cho phép dùng

$$z = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \tag{7.2.3}$$

xấp xỉ chuẩn tắc (dùng $s$ thay $\sigma$ chưa biết).

**Ví dụ 7.2.4 (kiểm định một phía mẫu lớn).** Trong 157 nam giới Mỹ gốc Phi đến cấp cứu vì đau ngực, huyết áp tâm thu trung bình là 146 mm Hg ($s = 27$). Kiểm định $H_0: \mu \le 140$ đối $H_A: \mu > 140$ ở $\alpha = .05$ (tới hạn 1.645; <FigRef figs="7.2.5">Hình 7.2.5</FigRef>), $z = (146 - 140)/(27/\sqrt{157}) = 2.78 \ge 1.645$ nên bác bỏ $H_0$; số trung bình vượt 140, với $p = 1 - .9973 = .0027$.

**Ví dụ 7.2.5 (phân tích bằng máy tính).** Với vòng đầu lúc sinh (cm) của 15 trẻ sơ sinh kiểm định $H_0: \mu = 34.5$ đối $H_A: \mu \ne 34.5$, thủ tục *t* một mẫu của MINITAB (Stat ➤ Basic Statistics ➤ 1-Sample t) cho $t = -4.31$ với $p = .001$; người dùng SAS lấy kiểm định từ PROC MEANS hoặc PROC UNIVARIATE. Hình 7.2.6 trong sách là ảnh chụp hộp thoại MINITAB, không có biểu đồ trích được nên không đặt hình ở đây. Khi cả *z* lẫn *t* đều không phù hợp, test dấu (sign test) ở Chương 13 là lựa chọn phi tham số. Hình 6.3.3 giúp quyết định nhanh nên dùng *z* hay *t*.

</template>
</Parallel>

<figure id="fig-7-2-1" data-figs="7.2.1">
  <img src="/figs/ch07/fig-7-2-1.png" alt="Fig. 7.2.1 Rejection and nonrejection regions for Example 7.2.1" />
  <figcaption><strong>Fig. 7.2.1</strong> Rejection and nonrejection regions for Example 7.2.1.<br><strong>Hình 7.2.1</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.2.1.</figcaption>
</figure>

<figure id="fig-7-2-2" data-figs="7.2.2">
  <img src="/figs/ch07/fig-7-2-2.png" alt="Fig. 7.2.2 Rejection and nonrejection regions for Example 7.2.2" />
  <figcaption><strong>Fig. 7.2.2</strong> Rejection and nonrejection regions for Example 7.2.2.<br><strong>Hình 7.2.2</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.2.2.</figcaption>
</figure>

<figure id="fig-7-2-3" data-figs="7.2.3">
  <img src="/figs/ch07/fig-7-2-3.png" alt="Fig. 7.2.3 Rejection and nonrejection regions for Example 7.2.3" />
  <figcaption><strong>Fig. 7.2.3</strong> Rejection and nonrejection regions for Example 7.2.3.<br><strong>Hình 7.2.3</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.2.3.</figcaption>
</figure>

<figure id="fig-7-2-4" data-figs="7.2.4">
  <img src="/figs/ch07/fig-7-2-4.png" alt="Fig. 7.2.4 Determination of p value for Example 7.2.3" />
  <figcaption><strong>Fig. 7.2.4</strong> Determination of p value for Example 7.2.3.<br><strong>Hình 7.2.4</strong> Xác định giá trị p cho Ví dụ 7.2.3.</figcaption>
</figure>

<figure id="fig-7-2-5" data-figs="7.2.5">
  <img src="/figs/ch07/fig-7-2-5.png" alt="Fig. 7.2.5 Rejection and nonrejection regions for Example 7.2.4" />
  <figcaption><strong>Fig. 7.2.5</strong> Rejection and nonrejection regions for Example 7.2.4.<br><strong>Hình 7.2.5</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.2.4.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.2 (ten-step procedure; state why one- or two-sided): 7.2.1 WOMAC function score of 76 women ($70.7 \pm 14.6$), test $< 75$ at $\alpha = .01$; 7.2.3 DMFT index ($n = 18$, mean 10.3, $s = 7.3$), test $> 9.0$ at $\alpha = .10$; 7.2.5 skin-test reaction ($n = 49$, mean 21, $s = 11$), test $< 30$ at $\alpha = .05$; 7.2.8 caloric intake ($n = 500$, mean 1985, $s = 210$), test $< 2000$ at $\alpha = .05$; 7.2.9 hospital census ($n = 100$, mean 27, $s = 6.5$), test $> 25$ at $\alpha = .05$; 7.2.11 ambulance times ($n = 16$, normal, $\sigma^2 = 9$, mean 13), test $> 10$ at $\alpha = .05$; 7.2.17 IQ scores ($n = 25$, $\sigma = 15$, mean 105), test $\ne 100$ at $\alpha = .05$; 7.2.18 systolic BP ($n = 64$, $\sigma = 16$, mean 133), test $> 130$ at $\alpha = .05$. The full section carries 19 exercises with complete data tables (see coverage note in [Part 2](/ch07/kiem-dinh-gia-thuyet-2#pham-vi-bao-phu)).

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.2 (quy trình 10 bước; nêu lý do một phía hay hai phía): 7.2.1 điểm chức năng WOMAC của 76 phụ nữ ($70.7 \pm 14.6$), kiểm định $< 75$ ở $\alpha = .01$; 7.2.3 chỉ số DMFT ($n = 18$, trung bình 10.3, $s = 7.3$), kiểm định $> 9.0$ ở $\alpha = .10$; 7.2.5 phản ứng test da ($n = 49$, trung bình 21, $s = 11$), kiểm định $< 30$ ở $\alpha = .05$; 7.2.8 năng lượng ăn vào ($n = 500$, trung bình 1985, $s = 210$), kiểm định $< 2000$ ở $\alpha = .05$; 7.2.9 số bệnh nhi nội trú ($n = 100$, trung bình 27, $s = 6.5$), kiểm định $> 25$ ở $\alpha = .05$; 7.2.11 thời gian xe cứu thương ($n = 16$, chuẩn, $\sigma^2 = 9$, trung bình 13), kiểm định $> 10$ ở $\alpha = .05$; 7.2.17 điểm IQ ($n = 25$, $\sigma = 15$, trung bình 105), kiểm định $\ne 100$ ở $\alpha = .05$; 7.2.18 huyết áp tâm thu ($n = 64$, $\sigma = 16$, trung bình 133), kiểm định $> 130$ ở $\alpha = .05$. Toàn mục có 19 bài tập với bảng số liệu đầy đủ (xem ghi chú phạm vi ở [Phần 2](/ch07/kiem-dinh-gia-thuyet-2#pham-vi-bao-phu)).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="hieu-hai-trung-binh" en="7.3 Hypothesis Testing: The Difference Between Two Population Means" vi="7.3 Kiểm định giả thuyết: hiệu hai trung bình quần thể" />

<Parallel>
<template #en>

Tests of $\mu_1 - \mu_2$ most often ask whether the two means are unequal ($H_0: \mu_1 = \mu_2$), though differences other than zero may be hypothesized. Three contexts parallel Section 7.2: normal populations with known variances, normal populations with unknown variances, and non-normal populations.

With known variances, two independent samples give

$$z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}} \tag{7.3.1}$$

standard normal when $H_0$ is true.

**Example 7.3.1 (known variances).** Serum uric acid: 12 Down's-syndrome subjects ($\bar{x}_1 = 4.5$, $\sigma_1^2 = 1$) and 15 normal subjects ($\bar{x}_2 = 3.4$, $\sigma_2^2 = 1.5$). Testing $H_0: \mu_1 = \mu_2$ versus $H_A: \mu_1 \ne \mu_2$ at $\alpha = .05$ (critical values $\pm 1.96$; <FigRef figs="7.3.1">Fig. 7.3.1</FigRef>), $z = 1.1/\sqrt{1/12 + 1.5/15} = 2.57$, so $H_0$ is rejected ($p = .0102$): the means differ. The 95% interval for $\mu_1 - \mu_2$ (.26 to 1.94) excludes 0, confirming the test.

With unknown but equal variances, pool the sample variances,

$$s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2},$$

and test $H_0: \mu_1 = \mu_2$ with

$$t = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_p^2/n_1 + s_p^2/n_2}} \tag{7.3.2}$$

on $n_1 + n_2 - 2$ df when $H_0$ is true. (Section 7.8 tests the equal-variance assumption.)

**Example 7.3.2 (equal variances, one-sided).** Tam et al. recorded ischial-tuberosity pressures (mm Hg) for 10 spinal-cord-injury (SCI) subjects and 10 controls (Table 7.3.1 in the book). Do healthy subjects have lower mean pressure? $H_0: \mu_C \ge \mu_{SCI}$ versus $H_A: \mu_C < \mu_{SCI}$; $\alpha = .05$, critical value $-1.7341$ on 18 df. Pooling gives $s_p = 27.5$ and $t = -0.569 \ge -1.7341$, so $H_0$ is not rejected ($p > .10$; MINITAB reports $t = -0.57$, $p = .288$): no evidence that control pressures are lower. The book's Figures 7.3.2 (MINITAB dialog and output) and 7.3.3 (SAS TTEST output, $t = -0.57$, two-sided $p = .5761$, folded-$F$ equality-of-variances $p = .2626$) are software screenshots reproduced as text tables in the source, so no figure images are shown here.

With unknown and unequal variances,

$$t' = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_1^2/n_1 + s_2^2/n_2}} \tag{7.3.3}$$

whose critical value (Cochran's approximation) is $t'_{1-\alpha/2} = (w_1t_1 + w_2t_2)/(w_1 + w_2)$ with $w_1 = s_1^2/n_1$, $w_2 = s_2^2/n_2$, and $t_1, t_2$ the $t$ critical values on $n_1 - 1$, $n_2 - 1$ df. Reject $H_0$ two-sided if $|t'|$ reaches the critical value (one-sided adaptations analogous).

**Example 7.3.3 (unequal variances).** Aortic stiffness index: 15 hypertension patients (mean 19.16, $s = 5.29$) versus 30 controls (mean 9.53, $s = 2.69$). With $w_1 = 1.8656$, $w_2 = .2412$, $t_1 = 2.1448$, $t_2 = 2.0452$, the critical value at $\alpha = .05$ is $2.133$; the computed $t' = 6.63 \ge 2.133$ rejects $H_0$ ($p < .05$): the population means differ.

For non-normal populations with large samples ($n_1, n_2 \ge 30$),

$$z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_1^2/n_1 + s_2^2/n_2}} \tag{7.3.5}$$

is approximately standard normal (variances not pooled).

**Example 7.3.4 (large samples).** Anticardiolipin IgG: 53 thrombosis subjects (mean 59.01, $s = 44.89$) versus 54 without thrombosis (mean 46.61, $s = 34.85$). Testing higher IgG with thrombosis at $\alpha = .01$ (critical value 2.33) gives $z = 1.59 < 2.33$ ($p = .0559$): no evidence of higher mean IgG. Figure 6.4.1 helps choose among *z*, *t*, and $t'$. The Mann–Whitney and median tests of Chapter 13 are nonparametric alternatives.

</template>
<template #vi>

Kiểm định $\mu_1 - \mu_2$ thường hỏi hai số trung bình có khác nhau ($H_0: \mu_1 = \mu_2$), dù cũng có thể giả định hiệu khác 0. Ba trường hợp song song với Mục 7.2: quần thể chuẩn với phương sai đã biết, quần thể chuẩn với phương sai chưa biết, và quần thể không chuẩn.

Với phương sai đã biết, hai mẫu độc lập cho

$$z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}} \tag{7.3.1}$$

chuẩn tắc khi $H_0$ đúng.

**Ví dụ 7.3.1 (phương sai đã biết).** Acid uric huyết thanh: 12 người hội chứng Down ($\bar{x}_1 = 4.5$, $\sigma_1^2 = 1$) và 15 người bình thường ($\bar{x}_2 = 3.4$, $\sigma_2^2 = 1.5$). Kiểm định $H_0: \mu_1 = \mu_2$ đối $H_A: \mu_1 \ne \mu_2$ ở $\alpha = .05$ (tới hạn $\pm 1.96$; <FigRef figs="7.3.1">Hình 7.3.1</FigRef>), $z = 1.1/\sqrt{1/12 + 1.5/15} = 2.57$ nên bác bỏ $H_0$ ($p = .0102$): hai số trung bình khác nhau. Khoảng 95% của $\mu_1 - \mu_2$ (.26 đến 1.94) loại trừ 0, khẳng định kết quả kiểm định.

Với phương sai chưa biết nhưng bằng nhau, gộp (pool) các phương sai mẫu,

$$s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2},$$

rồi kiểm định $H_0: \mu_1 = \mu_2$ bằng

$$t = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_p^2/n_1 + s_p^2/n_2}} \tag{7.3.2}$$

trên $n_1 + n_2 - 2$ df khi $H_0$ đúng. (Mục 7.8 kiểm định giả định phương sai bằng nhau.)

**Ví dụ 7.3.2 (phương sai bằng nhau, một phía).** Tam và cộng sự đo áp lực dưới ụ ngồi (mm Hg) ở 10 bệnh nhân chấn thương tủy sống (SCI) và 10 người chứng (Bảng 7.3.1 trong sách). Áp lực trung bình ở người khỏe có thấp hơn? $H_0: \mu_C \ge \mu_{SCI}$ đối $H_A: \mu_C < \mu_{SCI}$; $\alpha = .05$, tới hạn $-1.7341$ trên 18 df. Gộp cho $s_p = 27.5$ và $t = -0.569 \ge -1.7341$ nên không bác bỏ $H_0$ ($p > .10$; MINITAB báo $t = -0.57$, $p = .288$): chưa có bằng chứng áp lực ở nhóm chứng thấp hơn. Hình 7.3.2 (hộp thoại và kết quả MINITAB) và Hình 7.3.3 (kết quả SAS TTEST, $t = -0.57$, $p$ hai phía $= .5761$, kiểm định phương sai folded-$F$ $p = .2626$) trong sách là ảnh chụp phần mềm được trích dạng bảng chữ, nên không đặt ảnh hình ở đây.

Với phương sai chưa biết và không bằng nhau,

$$t' = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_1^2/n_1 + s_2^2/n_2}} \tag{7.3.3}$$

với giá trị tới hạn (xấp xỉ Cochran) $t'_{1-\alpha/2} = (w_1t_1 + w_2t_2)/(w_1 + w_2)$ trong đó $w_1 = s_1^2/n_1$, $w_2 = s_2^2/n_2$ và $t_1, t_2$ là các tới hạn *t* trên $n_1 - 1$, $n_2 - 1$ df. Bác bỏ $H_0$ hai phía nếu $|t'|$ đạt tới hạn (một phía suy biến tương tự).

**Ví dụ 7.3.3 (phương sai không bằng nhau).** Chỉ số cứng động mạch chủ: 15 bệnh nhân tăng huyết áp (trung bình 19.16, $s = 5.29$) đối 30 người chứng (trung bình 9.53, $s = 2.69$). Với $w_1 = 1.8656$, $w_2 = .2412$, $t_1 = 2.1448$, $t_2 = 2.0452$, tới hạn ở $\alpha = .05$ là $2.133$; $t' = 6.63 \ge 2.133$ nên bác bỏ $H_0$ ($p < .05$): hai trung bình quần thể khác nhau.

Với quần thể không chuẩn nhưng mẫu lớn ($n_1, n_2 \ge 30$),

$$z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_1^2/n_1 + s_2^2/n_2}} \tag{7.3.5}$$

xấp xỉ chuẩn tắc (không gộp phương sai).

**Ví dụ 7.3.4 (mẫu lớn).** Kháng thể IgG kháng cardiolipin: 53 người có huyết khối (trung bình 59.01, $s = 44.89$) đối 54 người không huyết khối (trung bình 46.61, $s = 34.85$). Kiểm định IgG cao hơn khi có huyết khối ở $\alpha = .01$ (tới hạn 2.33) cho $z = 1.59 < 2.33$ ($p = .0559$): chưa có bằng chứng IgG trung bình cao hơn. Hình 6.4.1 giúp chọn giữa *z*, *t* và $t'$. Test Mann–Whitney và test trung vị ở Chương 13 là lựa chọn phi tham số.

</template>
</Parallel>

<figure id="fig-7-3-1" data-figs="7.3.1">
  <img src="/figs/ch07/fig-7-3-1.png" alt="Fig. 7.3.1 Rejection and nonrejection regions for Example 7.3.1" />
  <figcaption><strong>Fig. 7.3.1</strong> Rejection and nonrejection regions for Example 7.3.1.<br><strong>Hình 7.3.1</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.3.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.3 (12 exercises with full data tables in the book): 7.3.1 BMI of multisport men (mean 22.41, $s = 1.27$, $n = 40$) versus rugby players (mean 27.75, $s = 2.64$, $n = 24$), test higher BMI in rugby players at $\alpha = .01$; 7.3.2 ankle-fracture stiffness index (76.9 $\pm$ 12.6, $n = 31$ versus 90.9 $\pm$ 12.5, $n = 31$), test higher mean in controls at $\alpha = .05$; 7.3.6 mothers' attitude scores (4.75 $\pm$ 1.0, $n = 15$ versus 3.00 $\pm$ 1.5, $n = 22$), test higher scores in attenders at $\alpha = .05$; 7.3.7 cortisol (435 $\pm$ 65, $n = 10$ versus 645 $\pm$ 80, $n = 12$), test difference at $\alpha = .05$; 7.3.8 protoporphyrin (340 $\pm$ 250, $n = 50$ versus 45 $\pm$ 25, $n = 40$), test higher in alcoholics at $\alpha = .01$.

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.3 (12 bài với bảng số liệu đầy đủ trong sách): 7.3.1 BMI của nam đa môn thể thao (trung bình 22.41, $s = 1.27$, $n = 40$) đối cầu thủ rugby (trung bình 27.75, $s = 2.64$, $n = 24$), kiểm định BMI cao hơn ở cầu thủ rugby ở $\alpha = .01$; 7.3.2 chỉ số cứng xương (76.9 $\pm$ 12.6, $n = 31$ đối 90.9 $\pm$ 12.5, $n = 31$), kiểm định trung bình cao hơn ở nhóm chứng ở $\alpha = .05$; 7.3.6 điểm thái độ của bà mẹ (4.75 $\pm$ 1.0, $n = 15$ đối 3.00 $\pm$ 1.5, $n = 22$), kiểm định điểm cao hơn ở nhóm dự lớp ở $\alpha = .05$; 7.3.7 cortisol (435 $\pm$ 65, $n = 10$ đối 645 $\pm$ 80, $n = 12$), kiểm định khác nhau ở $\alpha = .05$; 7.3.8 protoporphyrin (340 $\pm$ 250, $n = 50$ đối 45 $\pm$ 25, $n = 40$), kiểm định cao hơn ở người nghiện rượu ở $\alpha = .01$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="so-sanh-cap" en="7.4 Paired Comparisons" vi="7.4 So sánh cặp" />

<Parallel>
<template #en>

Independent samples can let extraneous variation mask — or mimic — a real difference: comparing two sunscreens on different subjects confounds the sunscreen effect with natural pigmentation. The remedy is pairing — applying both treatments to the same subject (or to matched litter mates, twins, or split specimens) — so that each pair is similar on everything except the treatment. The variable analyzed is then the difference $d_i$ within each of the $n$ pairs.

When the $n$ differences are a simple random sample from a normally distributed population of differences, hypotheses about the mean difference $\mu_d$ use

$$t = \frac{\bar{d} - \mu_{d0}}{s_d/\sqrt{n}} \tag{7.4.1}$$

distributed as Student's *t* with $n - 1$ df when $H_0$ is true (no equality-of-variances worry, since only one variable is involved — the same arithmetic as a single-sample test). If $\sigma_d$ were known, $z = (\bar{d} - \mu_{d0})/(\sigma_d/\sqrt{n})$ applies (7.4.2); for large $n$, $s_d$ estimates $\sigma_d$ by the central limit theorem.

**Example 7.4.1 (fundoplication and gallbladder function).** Morton et al. measured gallbladder ejection fraction (GBEF, %) before and after fundoplication in 12 patients (Table 7.4.1 in the book). With differences $d_i = \text{postop} - \text{preop}$, does fundoplication increase GBEF? $H_0: \mu_d \le 0$ versus $H_A: \mu_d > 0$; $\alpha = .05$, critical value $1.7959$ on 11 df (<FigRef figs="7.4.1">Fig. 7.4.1</FigRef>). From $\bar{d} = 18.075$, $s_d = 32.68$, $t = 18.075/(32.68/\sqrt{12}) = 1.9159 \ge 1.7959$, so $H_0$ is rejected (.025 $< p <$ .05; MINITAB paired *t* reports $t = 1.92$, $p = .041$): fundoplication increases GBEF. The 95% confidence interval for $\mu_d$ is computed analogously. The book's Figure 7.4.2 is a MINITAB paired-*t* output reproduced as text, so no figure image is shown here. Pairing costs $n - 1$ versus $2n - 2$ degrees of freedom plus matching effort, and should be weighed against the control of extraneous variation; the sign test of Chapter 13 is the nonparametric alternative.

</template>
<template #vi>

Mẫu độc lập có thể để biến thiên ngoại lai che lấp — hoặc giả tạo — một khác biệt thực: so sánh hai loại kem chống nắng trên hai nhóm người khác nhau sẽ lẫn lộn tác dụng kem với sắc tố da tự nhiên. Cách khắc phục là bắt cặp (pairing) — áp cả hai nghiệm thức trên cùng một đối tượng (hoặc cặp anh em cùng lứa, sinh đôi, hay mẫu vật chia đôi) — để mỗi cặp tương đồng mọi mặt trừ nghiệm thức. Biến được phân tích khi ấy là hiệu $d_i$ trong mỗi cặp trong $n$ cặp.

Khi $n$ hiệu là mẫu ngẫu nhiên đơn giản từ quần thể các hiệu phân phối chuẩn, giả thuyết về hiệu trung bình $\mu_d$ dùng

$$t = \frac{\bar{d} - \mu_{d0}}{s_d/\sqrt{n}} \tag{7.4.1}$$

tuân theo phân phối *t* Student với $n - 1$ df khi $H_0$ đúng (không lo đẳng phương sai, vì chỉ còn một biến — phép tính y hệt kiểm định một mẫu). Nếu $\sigma_d$ đã biết thì dùng $z = (\bar{d} - \mu_{d0})/(\sigma_d/\sqrt{n})$ (7.4.2); với $n$ lớn, $s_d$ ước lượng $\sigma_d$ theo định lý giới hạn trung tâm.

**Ví dụ 7.4.1 (phẫu thuật fundoplication và chức năng túi mật).** Morton và cộng sự đo phân suất tống máu túi mật (GBEF, %) trước và sau fundoplication ở 12 bệnh nhân (Bảng 7.4.1 trong sách). Với các hiệu $d_i = \text{sau mổ} - \text{trước mổ}$, fundoplication có làm tăng GBEF? $H_0: \mu_d \le 0$ đối $H_A: \mu_d > 0$; $\alpha = .05$, tới hạn $1.7959$ trên 11 df (<FigRef figs="7.4.1">Hình 7.4.1</FigRef>). Từ $\bar{d} = 18.075$, $s_d = 32.68$, $t = 18.075/(32.68/\sqrt{12}) = 1.9159 \ge 1.7959$ nên bác bỏ $H_0$ (.025 $< p <$ .05; MINITAB paired *t* báo $t = 1.92$, $p = .041$): fundoplication làm tăng GBEF. Khoảng tin cậy 95% của $\mu_d$ tính tương tự. Hình 7.4.2 trong sách là kết quả MINITAB paired-*t* được trích dạng chữ, nên không đặt ảnh hình ở đây. Bắt cặp phải trả giá $n - 1$ thay vì $2n - 2$ bậc tự do cộng công sức ghép cặp, cần cân với lợi ích kiểm soát biến thiên ngoại lai; test dấu ở Chương 13 là lựa chọn phi tham số.

</template>
</Parallel>

<figure id="fig-7-4-1" data-figs="7.4.1">
  <img src="/figs/ch07/fig-7-4-1.png" alt="Fig. 7.4.1 Rejection and nonrejection regions for Example 7.4.1" />
  <figcaption><strong>Fig. 7.4.1</strong> Rejection and nonrejection regions for Example 7.4.1.<br><strong>Hình 7.4.1</strong> Miền bác bỏ và miền không bác bỏ cho Ví dụ 7.4.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises from Section 7.4: 7.4.1 reminiscence therapy and Geriatric Depression Scale scores before/after in 15 women, test decline at $\alpha = .01$; 7.4.3 methadone versus placebo maximum pain intensity in 11 subjects (crossover), test lower pain on methadone at $\alpha = .05$; 7.4.4 UVB plus calcipotriol PASI scores at baseline and after eight treatments in 20 subjects, test reduction at $\alpha = .01$; 7.4.5 CD4 T-cell count at baseline and after 12 months of HAART plus interleukin-2 in 7 subjects, test change at $\alpha = .05$.

</template>
<template #vi>

Một số bài tập chọn lọc ở Mục 7.4: 7.4.1 liệu pháp hồi tưởng và điểm Trầm cảm Lão khoa (GDS) trước/sau ở 15 phụ nữ, kiểm định điểm giảm ở $\alpha = .01$; 7.4.3 methadone đối placebo về cường độ đau tối đa ở 11 đối tượng (chéo), kiểm định đau thấp hơn khi dùng methadone ở $\alpha = .05$; 7.4.4 điểm PASI lúc nền và sau tám đợt điều trị UVB kết hợp calcipotriol ở 20 đối tượng, kiểm định giảm ở $\alpha = .01$; 7.4.5 số lượng tế bào T CD4 lúc nền và sau 12 tháng HAART cộng interleukin-2 ở 7 đối tượng, kiểm định thay đổi ở $\alpha = .05$.

</template>
</Parallel>

</CalloutBox>
