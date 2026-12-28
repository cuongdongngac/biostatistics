---
title: "Chapter 5: Some Important Sampling Distributions (Part 1)"
description: "Chương 5 (phần 1): phân phối chọn mẫu, phân phối của số trung bình mẫu và hiệu hai số trung bình mẫu"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân phối xác suất</span><span class=\"nav-en\">Probability Distributions</span></span>"
  link: "/ch04/phan-phoi-xac-suat"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân phối tỷ lệ và tóm tắt</span><span class=\"nav-en\">Proportions and Summary</span></span>"
  link: "/ch05/phan-phoi-ty-le-va-tom-tat"
---

<BiHeading :level="1" anchor="chuong-5" en="Chapter 5: Some Important Sampling Distributions" vi="Chương 5: Một số phân phối chọn mẫu quan trọng" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter ties together the foundations of applied statistics: descriptive measures, basic probability, and inferential procedures. It also discusses one of the most important theorems in statistics, the central limit theorem. Students may find it helpful to revisit this chapter while studying the remaining chapters.

- 5.1 Introduction
- 5.2 Sampling distributions
- 5.3 Distribution of the sample mean
- 5.4 Distribution of the difference between two sample means
- 5.5 Distribution of the sample proportion (part 2)
- 5.6 Distribution of the difference between two sample proportions (part 2)
- 5.7 Summary (part 2)

</template>
<template #vi>

Chương này kết nối các nền tảng của thống kê ứng dụng: các số đo mô tả, xác suất cơ bản và quy trình suy luận. Chương cũng trình bày một trong những định lý quan trọng nhất của thống kê là định lý giới hạn trung tâm (central limit theorem). Người học nên quay lại chương này khi học các chương còn lại.

- 5.1 Giới thiệu
- 5.2 Phân phối chọn mẫu (sampling distributions)
- 5.3 Phân phối của số trung bình mẫu (sample mean)
- 5.4 Phân phối của hiệu hai số trung bình mẫu
- 5.5 Phân phối của tỷ lệ mẫu (phần 2)
- 5.6 Phân phối của hiệu hai tỷ lệ mẫu (phần 2)
- 5.7 Tóm tắt (phần 2)

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. be able to construct a sampling distribution of a statistic.
2. understand how to use a sampling distribution to calculate basic probabilities.
3. understand the central limit theorem and when to apply it.
4. understand the basic concepts of sampling with replacement and without replacement.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. xây dựng được phân phối chọn mẫu (sampling distribution) của một thống kê (statistic).
2. biết dùng phân phối chọn mẫu để tính các xác suất cơ bản.
3. hiểu định lý giới hạn trung tâm và biết khi nào áp dụng.
4. hiểu khái niệm cơ bản về chọn mẫu có hoàn lại (with replacement) và không hoàn lại (without replacement).

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="5.1 Introduction" vi="5.1 Giới thiệu" />

<Parallel>
<template #en>

Chapter 1 introduced statistical vocabulary and data collection; Chapter 2 covered organization, central tendency, and dispersion; Chapter 3 introduced probability; and Chapter 4 covered probability distributions. These ideas are fundamental to statistical inference, which makes up most of this book.

This chapter is a bridge between the descriptive material above and the inferential topics in the remaining chapters.

</template>
<template #vi>

Chương 1 giới thiệu từ vựng thống kê và thu thập dữ liệu; Chương 2 trình bày tổ chức dữ liệu, xu hướng trung tâm và độ phân tán; Chương 3 giới thiệu xác suất; Chương 4 trình bày phân phối xác suất. Các ý tưởng này là nền tảng của suy luận thống kê (statistical inference), vốn chiếm phần lớn cuốn sách.

Chương này là cầu nối giữa phần mô tả ở trên và các chủ đề suy luận ở các chương còn lại.

</template>
</Parallel>

<BiHeading anchor="phan-phoi-chon-mau" en="5.2 Sampling Distributions" vi="5.2 Phân phối chọn mẫu" />

<Parallel>
<template #en>

Sampling distributions are the key to statistical inference. They serve two purposes: (1) they let us answer probability questions about sample statistics, and (2) they provide the theory that makes inference procedures valid. In this chapter we use them to answer probability questions; recall from Chapter 2 that a sample statistic is a descriptive measure (mean, median, variance, standard deviation) computed from a sample.

**Definition.** The distribution of all possible values that can be assumed by some statistic, computed from samples of the same size randomly drawn from the same population, is called the **sampling distribution** of that statistic.

To construct one empirically from a finite discrete population: (1) draw all possible samples of size $n$ from the population of size $N$; (2) compute the statistic for each sample; (3) list the distinct observed values with their frequencies of occurrence.

A full construction is formidable for large populations and impossible for infinite ones; in those cases we approximate the distribution with a large number of samples. Usually we want three things about a sampling distribution: its **mean**, its **variance**, and its **functional form** (its shape on a graph). These can also be derived mathematically; see Larsen and Marx or Rice.

</template>
<template #vi>

Phân phối chọn mẫu là chìa khóa của suy luận thống kê. Chúng có hai mục đích: (1) giúp trả lời câu hỏi xác suất về các thống kê mẫu (sample statistics), và (2) cung cấp lý thuyết để các quy trình suy luận có giá trị. Trong chương này ta dùng chúng để trả lời câu hỏi xác suất; nhớ lại từ Chương 2 rằng thống kê mẫu là một số đo mô tả (số trung bình, số trung vị, phương sai, độ lệch chuẩn) tính từ dữ liệu mẫu.

**Định nghĩa.** Phân phối của mọi giá trị có thể có của một thống kê nào đó, tính từ các mẫu cùng cỡ rút ngẫu nhiên từ cùng một quần thể (population), gọi là **phân phối chọn mẫu** của thống kê đó.

Để xây dựng thực nghiệm từ một quần thể rời rạc hữu hạn: (1) rút mọi mẫu có thể cỡ $n$ từ quần thể cỡ $N$; (2) tính thống kê cho mỗi mẫu; (3) liệt kê các giá trị khác nhau quan sát được kèm tần số xuất hiện.

Việc xây dựng đầy đủ rất nặng nhọc khi quần thể lớn và bất khả thi khi quần thể vô hạn; khi đó ta xấp xỉ phân phối bằng nhiều mẫu. Thường ta quan tâm ba điều: **số trung bình**, **phương sai** và **dạng hàm** (hình dáng đồ thị) của phân phối chọn mẫu. Các đặc trưng này cũng có thể suy ra bằng toán học; xem Larsen và Marx hoặc Rice.

</template>
</Parallel>

<BiHeading anchor="phan-phoi-trung-binh-mau" en="5.3 Distribution of the Sample Mean" vi="5.3 Phân phối của số trung bình mẫu" />

<Parallel>
<template #en>

An important sampling distribution is the distribution of the sample mean $\bar{x}$. Example 5.3.1 builds it from a small population: the ages of five children at a community mental health center, $x_1 = 6$, $x_2 = 8$, $x_3 = 10$, $x_4 = 12$, $x_5 = 14$ ($N = 5$). The population mean is $\mu = 10$ and the population variance is $\sigma^2 = 8$. With samples of size $n = 2$ drawn **with replacement** there are $N^n = 25$ possible samples; Table 5.3.1 lists them with their means, and Table 5.3.2 collects the sampling distribution of $\bar{x}$.

| $\bar{x}$ | Frequency | Relative frequency |
|---|---|---|
| 6 | 1 | 1/25 |
| 7 | 2 | 2/25 |
| 8 | 3 | 3/25 |
| 9 | 4 | 4/25 |
| 10 | 5 | 5/25 |
| 11 | 4 | 4/25 |
| 12 | 3 | 3/25 |
| 13 | 2 | 2/25 |
| 14 | 1 | 1/25 |

The relative frequencies satisfy the requirements of a probability distribution: each exceeds 0 and they sum to 1. The population histogram is flat (uniform), while the sampling distribution of $\bar{x}$ rises to a peak and falls symmetrically, as <FigRef figs="5.3.1">Fig. 5.3.1</FigRef> shows.

The mean of this sampling distribution is $\mu_{\bar{x}} = 10$, the same as the population mean. Its variance is $\sigma_{\bar{x}}^2 = \sigma^2/n = 8/2 = 4$. The square root $\sigma_{\bar{x}} = \sigma/\sqrt{n}$ is called the **standard error of the mean** (standard error).

</template>
<template #vi>

Một phân phối chọn mẫu quan trọng là phân phối của số trung bình mẫu $\bar{x}$. Ví dụ 5.3.1 xây dựng nó từ một quần thể nhỏ: tuổi của năm trẻ em tại một trung tâm sức khỏe tâm thần cộng đồng, $x_1 = 6$, $x_2 = 8$, $x_3 = 10$, $x_4 = 12$, $x_5 = 14$ ($N = 5$). Số trung bình quần thể là $\mu = 10$ và phương sai quần thể là $\sigma^2 = 8$. Với mẫu cỡ $n = 2$ rút **có hoàn lại** có $N^n = 25$ mẫu khả dĩ; Bảng 5.3.1 liệt kê chúng kèm số trung bình, còn Bảng 5.3.2 tổng hợp phân phối chọn mẫu của $\bar{x}$.

| $\bar{x}$ | Tần số | Tần suất tương đối |
|---|---|---|
| 6 | 1 | 1/25 |
| 7 | 2 | 2/25 |
| 8 | 3 | 3/25 |
| 9 | 4 | 4/25 |
| 10 | 5 | 5/25 |
| 11 | 4 | 4/25 |
| 12 | 3 | 3/25 |
| 13 | 2 | 2/25 |
| 14 | 1 | 1/25 |

Các tần suất tương đối thỏa yêu cầu của một phân phối xác suất: mỗi giá trị đều lớn hơn 0 và tổng bằng 1. Histogram quần thể phẳng (đều), còn phân phối chọn mẫu của $\bar{x}$ tăng tới đỉnh rồi giảm đối xứng, như <FigRef figs="5.3.1">Hình 5.3.1</FigRef> cho thấy.

Số trung bình của phân phối chọn mẫu này là $\mu_{\bar{x}} = 10$, bằng số trung bình quần thể. Phương sai của nó là $\sigma_{\bar{x}}^2 = \sigma^2/n = 8/2 = 4$. Căn bậc hai $\sigma_{\bar{x}} = \sigma/\sqrt{n}$ gọi là **sai số chuẩn của số trung bình** (standard error).

</template>
</Parallel>

<figure id="fig-5-3-1" data-figs="5.3.1">
  <img src="/figs/ch05/fig-5-3-1.png" alt="Fig. 5.3.1 population and sampling distribution of x-bar" />
  <figcaption><strong>Fig. 5.3.1</strong> Distribution of the population and sampling distribution of $\bar{x}$ (Example 5.3.1).<br><strong>Hình 5.3.1</strong> Phân phối của quần thể và phân phối chọn mẫu của $\bar{x}$ (Ví dụ 5.3.1).</figcaption>
</figure>

<BiHeading anchor="dinh-ly-gioi-han-trung-tam" en="Central Limit Theorem and Sampling Without Replacement" vi="Định lý giới hạn trung tâm và chọn mẫu không hoàn lại" />

<Parallel>
<template #en>

**Sampling from normal populations.** When sampling from a normally distributed population, the distribution of $\bar{x}$ is normal with mean $\mu_{\bar{x}} = \mu$ and variance $\sigma_{\bar{x}}^2 = \sigma^2/n$.

**Sampling from nonnormal populations — the central limit theorem.** Given a population of any nonnormal form with mean $\mu$ and finite variance $\sigma^2$, the sampling distribution of $\bar{x}$ from samples of size $n$ has mean $\mu$ and variance $\sigma^2/n$ and is approximately normal when $n$ is large. Formally, the distribution of

$$z = \frac{\bar{x} - \mu}{\sigma/\sqrt{n}}$$

approaches standard normal (mean 0, variance 1) as $n \to \infty$. Hence a large sample gives nearly the same results as a normal population. A common rule of thumb is $n = 30$; the approximation improves as $n$ grows.

**Sampling without replacement.** Above the principal diagonal of Table 5.3.1 (ignoring order) there are $\binom{N}{n} = \binom{5}{2} = 10$ possible samples. Their mean is still $\mu_{\bar{x}} = 10$, but the variance is $\sigma_{\bar{x}}^2 = 3$, not $\sigma^2/n = 4$. Multiplying by the **finite population correction** $(N-n)/(N-1)$ gives $4 \times (5-2)/(5-1) = 3$. In general,

$$\mu_{\bar{x}} = \mu, \qquad \sigma_{\bar{x}}^2 = \frac{\sigma^2}{n}\cdot\frac{N-n}{N-1}.$$

The correction is ignored when $n/N \le 0.05$; e.g. for $N = 10{,}000$ and $n = 25$ it equals $0.9976 \approx 1$. Summary: (1) from a normal population with known variance, $\bar{x}$ is normal with $\mu_{\bar{x}} = \mu$, $\sigma_{\bar{x}} = \sigma/\sqrt{n}$; (2) from a nonnormal population, $\bar{x}$ is approximately normal with the same mean and standard error when $n$ is large.

The $z$-transformation for the sample mean is

$$z = \frac{\bar{x} - \mu_{\bar{x}}}{\sigma/\sqrt{n}}.$$

</template>
<template #vi>

**Chọn mẫu từ quần thể chuẩn.** Khi chọn mẫu từ quần thể phân phối chuẩn, phân phối của $\bar{x}$ là chuẩn với số trung bình $\mu_{\bar{x}} = \mu$ và phương sai $\sigma_{\bar{x}}^2 = \sigma^2/n$.

**Chọn mẫu từ quần thể không chuẩn — định lý giới hạn trung tâm.** Cho một quần thể có dạng hàm bất kỳ (không chuẩn) với số trung bình $\mu$ và phương sai hữu hạn $\sigma^2$, phân phối chọn mẫu của $\bar{x}$ từ các mẫu cỡ $n$ có số trung bình $\mu$ và phương sai $\sigma^2/n$, và xấp xỉ chuẩn khi $n$ lớn. Dạng phát biểu toán học: phân phối của

$$z = \frac{\bar{x} - \mu}{\sigma/\sqrt{n}}$$

tiến tới chuẩn tắc (số trung bình 0, phương sai 1) khi $n \to \infty$. Vì vậy mẫu lớn cho kết quả gần như khi quần thể chuẩn. Quy tắc kinh nghiệm thường dùng là $n = 30$; xấp xỉ càng tốt khi $n$ càng tăng.

**Chọn mẫu không hoàn lại.** Phía trên đường chéo chính của Bảng 5.3.1 (bỏ qua thứ tự) có $\binom{N}{n} = \binom{5}{2} = 10$ mẫu khả dĩ. Số trung bình của chúng vẫn là $\mu_{\bar{x}} = 10$, nhưng phương sai là $\sigma_{\bar{x}}^2 = 3$ chứ không phải $\sigma^2/n = 4$. Nhân với **hiệu chỉnh quần thể hữu hạn** (finite population correction) $(N-n)/(N-1)$ được $4 \times (5-2)/(5-1) = 3$. Tổng quát,

$$\mu_{\bar{x}} = \mu, \qquad \sigma_{\bar{x}}^2 = \frac{\sigma^2}{n}\cdot\frac{N-n}{N-1}.$$

Bỏ qua hiệu chỉnh khi $n/N \le 0{,}05$; ví dụ với $N = 10{,}000$ và $n = 25$, hệ số bằng $0{,}9976 \approx 1$. Tóm lại: (1) từ quần thể chuẩn với phương sai đã biết, $\bar{x}$ phân phối chuẩn với $\mu_{\bar{x}} = \mu$, $\sigma_{\bar{x}} = \sigma/\sqrt{n}$; (2) từ quần thể không chuẩn, $\bar{x}$ xấp xỉ chuẩn với cùng số trung bình và sai số chuẩn khi $n$ lớn.

Phép chuyển $z$ cho số trung bình mẫu là

$$z = \frac{\bar{x} - \mu_{\bar{x}}}{\sigma/\sqrt{n}}.$$

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 5.3.2.** Cranial length in a large population is approximately normal with $\mu = 185.6$ mm, $\sigma = 12.7$ mm. For a sample of $n = 10$, $P(\bar{x} > 190)$? The standard error is $12.7/\sqrt{10} = 4.0161$, so $z = (190 - 185.6)/4.0161 = 1.10$. From Table D the area to the right is $0.1357$. <FigRef figs="5.3.2">Fig. 5.3.2</FigRef> links the population, the sampling distribution, and the standard normal curve.

**Example 5.3.3.** Serum iron for healthy men: $\mu = 120$, $\sigma = 15$ µg/100 ml (form unspecified). For $n = 50$, by the central limit theorem $\sigma_{\bar{x}} = 15/\sqrt{50} = 2.1213$; $P(115 < \bar{x} < 125)$ is the area between $z = \pm 2.36$, about $0.9818$.

</template>
<template #vi>

**Ví dụ 5.3.2.** Chiều dài sọ trong một quần thể lớn xấp xỉ chuẩn với $\mu = 185{,}6$ mm, $\sigma = 12{,}7$ mm. Với mẫu $n = 10$, $P(\bar{x} > 190)$ bằng bao nhiêu? Sai số chuẩn là $12{,}7/\sqrt{10} = 4{,}0161$, nên $z = (190 - 185{,}6)/4{,}0161 = 1{,}10$. Tra Bảng D, diện tích phía phải bằng $0{,}1357$. <FigRef figs="5.3.2">Hình 5.3.2</FigRef> liên hệ quần thể, phân phối chọn mẫu và đường chuẩn tắc.

**Ví dụ 5.3.3.** Sắt huyết thanh ở nam giới khỏe mạnh: $\mu = 120$, $\sigma = 15$ µg/100 ml (không nói rõ dạng phân phối). Với $n = 50$, theo định lý giới hạn trung tâm $\sigma_{\bar{x}} = 15/\sqrt{50} = 2{,}1213$; $P(115 < \bar{x} < 125)$ là diện tích giữa $z = \pm 2{,}36$, khoảng $0{,}9818$.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-5-3-2" data-figs="5.3.2">
  <img src="/figs/ch05/fig-5-3-2.png" alt="Fig. 5.3.2 population, sampling and standard normal distributions" />
  <figcaption><strong>Fig. 5.3.2</strong> Population distribution, sampling distribution of $\bar{x}$ ($n = 10$), and standard normal distribution (Example 5.3.2).<br><strong>Hình 5.3.2</strong> Phân phối quần thể, phân phối chọn mẫu của $\bar{x}$ ($n = 10$) và phân phối chuẩn tắc (Ví dụ 5.3.2).</figcaption>
</figure>

<BiHeading anchor="hieu-hai-trung-binh" en="5.4 Distribution of the Difference Between Two Sample Means" vi="5.4 Phân phối của hiệu hai số trung bình mẫu" />

<Parallel>
<template #en>

Investigators often compare two population means, e.g. mean serum cholesterol in sedentary office workers versus laborers. The relevant statistic is $\bar{x}_1 - \bar{x}_2$. Conceptually, take all possible samples of size $n_1$ from population 1 and of size $n_2$ from population 2, then all pairwise differences (Table 5.4.1). For independent samples from normal populations with means $\mu_1, \mu_2$ and variances $\sigma_1^2, \sigma_2^2$, the sampling distribution of $\bar{x}_1 - \bar{x}_2$ is normal with

$$\mu_{\bar{x}_1-\bar{x}_2} = \mu_1 - \mu_2, \qquad \sigma_{\bar{x}_1-\bar{x}_2}^2 = \frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}.$$

Note that means subtract normally, but variances always add (for independent distributions). The $z$-transformation is

$$z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}.$$

For nonnormal or unknown populations, large samples invoke the central limit theorem and the same formulas apply approximately.

</template>
<template #vi>

Nhà nghiên cứu thường so sánh hai số trung bình quần thể, ví dụ số trung bình cholesterol huyết thanh ở nhân viên văn phòng ít vận động với công nhân lao động. Thống kê liên quan là $\bar{x}_1 - \bar{x}_2$. Về mặt khái niệm, lấy mọi mẫu có thể cỡ $n_1$ từ quần thể 1 và cỡ $n_2$ từ quần thể 2, rồi lấy mọi hiệu từng cặp (Bảng 5.4.1). Với các mẫu độc lập từ quần thể chuẩn có số trung bình $\mu_1, \mu_2$ và phương sai $\sigma_1^2, \sigma_2^2$, phân phối chọn mẫu của $\bar{x}_1 - \bar{x}_2$ là chuẩn với

$$\mu_{\bar{x}_1-\bar{x}_2} = \mu_1 - \mu_2, \qquad \sigma_{\bar{x}_1-\bar{x}_2}^2 = \frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}.$$

Lưu ý các số trung bình trừ nhau theo số học thông thường, nhưng các phương sai luôn cộng lại (với các phân phối độc lập). Phép chuyển $z$ là

$$z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}.$$

Với quần thể không chuẩn hoặc chưa biết dạng, mẫu lớn cho phép dùng định lý giới hạn trung tâm và áp dụng xấp xỉ các công thức trên.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 5.4.1.** Intelligence scores in two populations are approximately normal with $\sigma = 20$. Samples of $n_1 = n_2 = 15$ give $\bar{x}_1 = 92$, $\bar{x}_2 = 105$. If $\mu_1 - \mu_2 = 0$, the sampling distribution of $\bar{x}_1 - \bar{x}_2$ is normal with mean 0 and variance $20^2/15 + 20^2/15 = 53.3333$ (standard error $7.3030$), shown in <FigRef figs="5.4.1">Fig. 5.4.1</FigRef>. For the observed difference $-13$, $z = -13/7.3030 = -1.78$; the left-tail area is $0.0375$. So the probability of a difference this large or larger under no true difference is $0.0375$.

**Example 5.4.2.** Home-visit lengths: type 1 ($\mu_1 = 45$, $\sigma_1 = 15$) and type 2 ($\mu_2 = 30$, $\sigma_2 = 20$). With $n_1 = 35$, $n_2 = 40$, the mean difference is $15$ and the variance is $15^2/35 + 20^2/40 = 16.4286$ (standard error $4.0533$); see <FigRef figs="5.4.2">Fig. 5.4.2</FigRef>. For a difference of 20, $z = (20-15)/4.0533 = 1.23$; the right-tail area is $1 - 0.8907 = 0.1093$.

</template>
<template #vi>

**Ví dụ 5.4.1.** Điểm trí tuệ ở hai quần thể xấp xỉ chuẩn với $\sigma = 20$. Hai mẫu $n_1 = n_2 = 15$ cho $\bar{x}_1 = 92$, $\bar{x}_2 = 105$. Nếu $\mu_1 - \mu_2 = 0$, phân phối chọn mẫu của $\bar{x}_1 - \bar{x}_2$ là chuẩn với số trung bình 0 và phương sai $20^2/15 + 20^2/15 = 53{,}3333$ (sai số chuẩn $7{,}3030$), như <FigRef figs="5.4.1">Hình 5.4.1</FigRef>. Với hiệu quan sát $-13$, $z = -13/7{,}3030 = -1{,}78$; diện tích đuôi trái là $0{,}0375$. Vậy xác suất gặp hiệu lớn như thế hoặc lớn hơn khi thực ra không khác biệt là $0{,}0375$.

**Ví dụ 5.4.2.** Thời gian thăm nhà: loại 1 ($\mu_1 = 45$, $\sigma_1 = 15$) và loại 2 ($\mu_2 = 30$, $\sigma_2 = 20$). Với $n_1 = 35$, $n_2 = 40$, hiệu số trung bình là $15$ và phương sai là $15^2/35 + 20^2/40 = 16{,}4286$ (sai số chuẩn $4{,}0533$); xem <FigRef figs="5.4.2">Hình 5.4.2</FigRef>. Với hiệu bằng 20, $z = (20-15)/4{,}0533 = 1{,}23$; diện tích đuôi phải là $1 - 0{,}8907 = 0{,}1093$.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-5-4-1" data-figs="5.4.1">
  <img src="/figs/ch05/fig-5-4-1.png" alt="Fig. 5.4.1 sampling distribution of difference between means" />
  <figcaption><strong>Fig. 5.4.1</strong> Sampling distribution of $\bar{x}_1 - \bar{x}_2$ when there is no difference between population means (Example 5.4.1).<br><strong>Hình 5.4.1</strong> Phân phối chọn mẫu của $\bar{x}_1 - \bar{x}_2$ khi hai quần thể không khác biệt (Ví dụ 5.4.1).</figcaption>
</figure>

<figure id="fig-5-4-2" data-figs="5.4.2">
  <img src="/figs/ch05/fig-5-4-2.png" alt="Fig. 5.4.2 sampling distribution home visit example" />
  <figcaption><strong>Fig. 5.4.2</strong> Sampling distribution of $\bar{x}_1 - \bar{x}_2$ and the corresponding standard normal distribution (home-visit example).<br><strong>Hình 5.4.2</strong> Phân phối chọn mẫu của $\bar{x}_1 - \bar{x}_2$ và phân phối chuẩn tắc tương ứng (ví dụ thăm nhà).</figcaption>
</figure>

<BiHeading anchor="bai-tap-5-3-5-4" en="Exercises 5.3–5.4 (selection)" vi="Bài tập 5.3–5.4 (trích)" />

<Parallel>
<template #en>

- 5.3.1 NHANES III: mean serum cholesterol for U.S. females 20–74 is 204 mg/dl, SD 44. For samples of $n = 50$, find the mean and standard error of the sampling distribution.
- 5.3.3 Uric acid in normal adult males is approximately normal ($\mu = 5.7$, $\sigma = 1$ mg%). For $n = 9$, find $P(\bar{x} > 6)$, $P(5 < \bar{x} < 6)$, $P(\bar{x} < 5.2)$.
- 5.3.8 Population $\{1, 3, 5, 7, 9\}$: construct the sampling distribution of $\bar{x}$ for $n = 2$ without replacement; find its mean and variance.
- 5.4.1 Serum cholesterol: population A (20–29, $\mu = 183$, $\sigma = 37.2$) and B (30–39, $\mu = 189$, $\sigma = 34.7$). With $n_A = n_B = 50$, find $P(\bar{x}_B - \bar{x}_A > 8)$.
- 5.4.3 Two normal populations with equal means, $\sigma_1^2 = 100$, $\sigma_2^2 = 80$, $n_1 = 25$, $n_2 = 16$: find $P(\bar{x}_1 - \bar{x}_2 \ge 8)$.

</template>
<template #vi>

- 5.3.1 NHANES III: số trung bình cholesterol huyết thanh ở nữ Hoa Kỳ 20–74 tuổi là 204 mg/dl, độ lệch chuẩn 44. Với mẫu $n = 50$, tìm số trung bình và sai số chuẩn của phân phối chọn mẫu.
- 5.3.3 Acid uric ở nam trưởng thành bình thường xấp xỉ chuẩn ($\mu = 5{,}7$, $\sigma = 1$ mg%). Với $n = 9$, tìm $P(\bar{x} > 6)$, $P(5 < \bar{x} < 6)$, $P(\bar{x} < 5{,}2)$.
- 5.3.8 Quần thể $\{1, 3, 5, 7, 9\}$: xây dựng phân phối chọn mẫu của $\bar{x}$ với $n = 2$ không hoàn lại; tìm số trung bình và phương sai.
- 5.4.1 Cholesterol huyết thanh: quần thể A (20–29 tuổi, $\mu = 183$, $\sigma = 37{,}2$) và B (30–39 tuổi, $\mu = 189$, $\sigma = 34{,}7$). Với $n_A = n_B = 50$, tìm $P(\bar{x}_B - \bar{x}_A > 8)$.
- 5.4.3 Hai quần thể chuẩn có số trung bình bằng nhau, $\sigma_1^2 = 100$, $\sigma_2^2 = 80$, $n_1 = 25$, $n_2 = 16$: tìm $P(\bar{x}_1 - \bar{x}_2 \ge 8)$.

</template>
</Parallel>
