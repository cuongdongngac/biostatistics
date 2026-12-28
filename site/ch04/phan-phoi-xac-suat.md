---
title: "Chapter 4: Probability Distributions"
description: "Chương 4: Phân phối xác suất — rời rạc, nhị thức, Poisson, liên tục, chuẩn và ứng dụng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Định lý Bayes và test sàng lọc</span><span class=\"nav-en\">Bayes and screening tests</span></span>"
  link: "/ch03/xac-suat-co-ban#dinh-ly-bayes"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lấy mẫu và phân phối mẫu</span><span class=\"nav-en\">Sampling distributions</span></span>"
  link: "/ch05/phan-phoi-mau"
---

<BiHeading :level="1" anchor="chuong-4" en="Chapter 4: Probability Distributions" vi="Chương 4: Phân phối xác suất" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

Probability distributions show all possible values of a random variable and their probabilities, letting researchers make objective decisions from samples. This chapter covers frequently used discrete and continuous distributions for later statistical inference.

- 4.1 Introduction
- 4.2 Probability distributions of discrete variables
- 4.3 The binomial distribution
- 4.4 The Poisson distribution
- 4.5 Continuous probability distributions
- 4.6 The normal distribution
- 4.7 Normal distribution applications
- 4.8 Summary

</template>
<template #vi>

Phân phối xác suất liệt kê mọi giá trị có thể của một biến ngẫu nhiên cùng xác suất của chúng, giúp nhà nghiên cứu ra quyết định khách quan từ mẫu. Chương này trình bày các phân phối rời rạc và liên tục thường dùng cho suy luận thống kê ở các chương sau.

- 4.1 Giới thiệu
- 4.2 Phân phối xác suất của biến rời rạc
- 4.3 Phân phối nhị thức (binomial)
- 4.4 Phân phối Poisson
- 4.5 Phân phối xác suất liên tục
- 4.6 Phân phối chuẩn (normal)
- 4.7 Ứng dụng phân phối chuẩn
- 4.8 Tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand selected discrete distributions and use them for real-world probability calculations.
2. understand selected continuous distributions and use them for real-world probability calculations.
3. explain similarities and differences between discrete- and continuous-type distributions and when each is appropriate.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu một số phân phối rời rạc chọn lọc và dùng chúng tính xác suất trong bài toán thực tế.
2. hiểu một số phân phối liên tục chọn lọc và dùng chúng tính xác suất trong bài toán thực tế.
3. giải thích điểm giống và khác giữa phân phối kiểu rời rạc và kiểu liên tục, và khi nào dùng loại nào.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="4.1 Introduction" vi="4.1 Giới thiệu" />

<Parallel>
<template #en>

Building on the probability concepts of the previous chapter, we now summarize the relationship between a random variable's values and their probabilities with a **probability distribution** — a table, graph, or formula. Knowing it gives clinicians and researchers a powerful tool for summarizing data and reaching conclusions about a population from a sample.

</template>
<template #vi>

Tiếp nối các khái niệm xác suất ở chương trước, ta tóm tắt mối quan hệ giữa các giá trị của biến ngẫu nhiên và xác suất của chúng bằng **phân phối xác suất (probability distribution)** — một bảng, đồ thị hay công thức. Nắm được nó, thầy thuốc và nhà nghiên cứu có công cụ mạnh để tóm tắt dữ liệu và kết luận về quần thể từ mẫu.

</template>
</Parallel>

<BiHeading anchor="bien-roi-rac" en="4.2 Probability Distributions of Discrete Variables" vi="4.2 Phân phối xác suất của biến rời rạc" />

<Parallel>
<template #en>

The **probability distribution of a discrete random variable** specifies all its possible values with their probabilities. If $X$ is discrete, $p(x) = P(X = x)$. **Example 4.2.1:** Holben et al. surveyed food-assistance programs used by families (Table 4.2.1, $n = 297$); dividing each frequency by 297 gives the distribution in Table 4.2.2, graphed in <FigRef figs="4.1">Fig. 4.1</FigRef>. Every $p(x)$ is positive, below 1, and they sum to 1 — the two essential properties of any discrete distribution:

$$p(x) \ge 0, \qquad \sum_x p(x) = 1$$

Each probability here is also the relative frequency of that value. The **cumulative distribution** $F(x) = P(X \le x)$ (Table 4.2.3, <FigRef figs="4.2">Fig. 4.2</FigRef>, called an **ogive**) answers questions quickly: $P(X \le 2) = .3670$ (Example 4.2.4); $P(X < 4) = P(X \le 3) = .4983$ (4.2.5); $P(X \ge 5) = 1 - P(X \le 4) = 1 - .6296 = .3704$ (4.2.6); $P(3 \le X \le 5) = .8249 - .3670 = .4579$ (4.2.7). Mean and variance:

$$\mu = \sum x\,p(x), \qquad \sigma^2 = \sum (x-\mu)^2 p(x) = \sum x^2 p(x) - \mu^2$$

(Example 4.2.8 applies these to Table 4.2.2.) Exercises 4.2.1–4.2.3 use gambling-treatment data (Table 4.2.4).

</template>
<template #vi>

**Phân phối xác suất của biến ngẫu nhiên rời rạc** liệt kê mọi giá trị có thể của nó cùng xác suất tương ứng. Nếu $X$ rời rạc, $p(x) = P(X = x)$. **Ví dụ 4.2.1:** Holben và cộng sự khảo sát số chương trình trợ giúp lương thực mà các gia đình dùng (Bảng 4.2.1, $n = 297$); chia mỗi tần số cho 297 được phân phối ở Bảng 4.2.2, vẽ ở <FigRef figs="4.1">Hình 4.1</FigRef>. Mọi $p(x)$ đều dương, nhỏ hơn 1 và tổng bằng 1 — hai tính chất cốt lõi của mọi phân phối rời rạc:

$$p(x) \ge 0, \qquad \sum_x p(x) = 1$$

Mỗi xác suất ở đây cũng chính là tần suất tương đối của giá trị đó. **Phân phối tích lũy** $F(x) = P(X \le x)$ (Bảng 4.2.3, <FigRef figs="4.2">Hình 4.2</FigRef>, gọi là **ogive**) giúp trả lời nhanh: $P(X \le 2) = 0{,}3670$ (ví dụ 4.2.4); $P(X < 4) = P(X \le 3) = 0{,}4983$ (4.2.5); $P(X \ge 5) = 1 - P(X \le 4) = 1 - 0{,}6296 = 0{,}3704$ (4.2.6); $P(3 \le X \le 5) = 0{,}8249 - 0{,}3670 = 0{,}4579$ (4.2.7). Số trung bình và phương sai:

$$\mu = \sum x\,p(x), \qquad \sigma^2 = \sum (x-\mu)^2 p(x) = \sum x^2 p(x) - \mu^2$$

(ví dụ 4.2.8 áp dụng cho Bảng 4.2.2). Bài tập 4.2.1–4.2.3 dùng dữ liệu điều trị nghiện cờ bạc (Bảng 4.2.4).

</template>
</Parallel>

| Number of Programs (x) / Số chương trình (x) | Frequency / Tần số | P(X = x) | Cumulative P(X ≤ x) / Tích lũy |
|---|---|---|---|
| 1 | 62 | .2088 | .2088 |
| 2 | 47 | .1582 | .3670 |
| 3 | 39 | .1313 | .4983 |
| 4 | 39 | .1313 | .6296 |
| 5 | 58 | .1953 | .8249 |
| 6 | 37 | .1246 | .9495 |
| 7 | 4 | .0135 | .9630 |
| 8 | 11 | .0370 | 1.0000 |
| Total / Tổng | 297 | 1.0000 | — |

*Table 4.2.1–4.2.3 / Bảng 4.2.1–4.2.3 — Assistance programs used by families (Holben et al.).*

<figure id="fig-4-1" data-figs="4.1">
  <img src="/figs/ch04/fig-4-1.png" alt="Fig. 4.1 probability distribution bar graph" />
  <figcaption><strong>Fig. 4.1</strong> Graphical representation of the probability distribution in Table 4.2.2.<br><strong>Hình 4.1</strong> Biểu diễn bằng đồ thị phân phối xác suất ở Bảng 4.2.2.</figcaption>
</figure>

<figure id="fig-4-2" data-figs="4.2">
  <img src="/figs/ch04/fig-4-2.png" alt="Fig. 4.2 cumulative distribution ogive" />
  <figcaption><strong>Fig. 4.2</strong> Cumulative probability distribution (ogive) of Example 4.2.1.<br><strong>Hình 4.2</strong> Phân phối xác suất tích lũy (ogive) của Ví dụ 4.2.1.</figcaption>
</figure>

<BiHeading anchor="phan-phoi-nhi-thuc" en="4.3 The Binomial Distribution" vi="4.3 Phân phối nhị thức" />

<Parallel>
<template #en>

A **Bernoulli trial** has only two mutually exclusive outcomes (success/failure); a **Bernoulli process** is a sequence of trials with constant $p = P(\text{success})$, $q = 1-p$, and independent trials. **Example 4.3.1:** with $p = .858$ for full-term births, the probability of the ordered sequence FPFFP is $qp^3q = p^3q^2$; there are $\binom{5}{3} = 10$ such sequences, so $P(X = 3) = 10\,p^3q^2$. In general, with $nCx = n!/[x!(n-x)!]$ **combinations** (Eq. 4.3.1), the **binomial distribution** (Eq. 4.3.2) is:

$$f(x) = {}_nC_x\,p^x q^{n-x}, \qquad x = 0, 1, \dots, n$$

with $f(x) \ge 0$ and $\sum f(x) = (q+p)^n = 1$ (binomial expansion, Table 4.3.1). **Example 4.3.2:** $n = 10$, $p = .14$ (smoking in pregnancy), $P(X = 4) = {}_{10}C_4(.14)^4(.86)^6 \approx .0330$. Table B gives cumulative probabilities: e.g. $P(X = 4) = P(X \le 4) - P(X \le 3) = .9927 - .9600 = .0327$ (rounding aside). **Example 4.3.3** ($n = 25$, $p = .10$ color blind): (a) $P(X \le 5) = .9666$; (b) $P(X \ge 6) = 1 - .9666$; (c) $P(6 \le X \le 9) = P(X \le 9) - P(X \le 5)$; (d) $P(2 \le X \le 4) = P(X \le 4) - P(X \le 1)$. For $p > .5$, restate in failures (Eqs. 4.3.3–4.3.5): **Example 4.3.4** ($n = 12$, $p = .55$ "serious problem"), e.g. $P(X = 7) = P(X = 5 \mid n, 1-p)$ as sketched in <FigRef figs="4.3">Fig. 4.3</FigRef>. Excel and MINITAB screenshots (called Figure 4.3.2 and Figure 4.3.3 in the book, shown here as text output) illustrate individual and cumulative binomial calculations; the binomial parameters are $\mu = np$, $\sigma^2 = np(1-p)$, valid when sampling with replacement or $N \ge 10n$. Exercises 4.3.1–4.3.9.

</template>
<template #vi>

Một **phép thử Bernoulli (Bernoulli trial)** chỉ có hai kết cục xung khắc (thành công/thất bại); một **quá trình Bernoulli** là dãy phép thử với $p = P(\text{thành công})$ không đổi, $q = 1-p$, và các phép thử độc lập. **Ví dụ 4.3.1:** với $p = 0{,}858$ cho sinh đủ tháng, xác suất của dãy có thứ tự FPFFP là $qp^3q = p^3q^2$; có $\binom{5}{3} = 10$ dãy như vậy nên $P(X = 3) = 10\,p^3q^2$. Tổng quát, với **tổ hợp** $nCx = n!/[x!(n-x)!]$ (PT 4.3.1), **phân phối nhị thức (binomial)** (PT 4.3.2) là:

$$f(x) = {}_nC_x\,p^x q^{n-x}, \qquad x = 0, 1, \dots, n$$

với $f(x) \ge 0$ và $\sum f(x) = (q+p)^n = 1$ (khai triển nhị thức, Bảng 4.3.1). **Ví dụ 4.3.2:** $n = 10$, $p = 0{,}14$ (hút thuốc khi mang thai), $P(X = 4) = {}_{10}C_4(0{,}14)^4(0{,}86)^6 \approx 0{,}0330$. Bảng B cho xác suất tích lũy: ví dụ $P(X = 4) = P(X \le 4) - P(X \le 3) = 0{,}9927 - 0{,}9600 = 0{,}0327$ (sai khác do làm tròn). **Ví dụ 4.3.3** ($n = 25$, $p = 0{,}10$ mù màu): (a) $P(X \le 5) = 0{,}9666$; (b) $P(X \ge 6) = 1 - 0{,}9666$; (c) $P(6 \le X \le 9) = P(X \le 9) - P(X \le 5)$; (d) $P(2 \le X \le 4) = P(X \le 4) - P(X \le 1)$. Khi $p > 0{,}5$, đổi sang đếm thất bại (PT 4.3.3–4.3.5): **ví dụ 4.3.4** ($n = 12$, $p = 0{,}55$ trả lời "vấn đề nghiêm trọng"), chẳng hạn $P(X = 7) = P(X = 5 \mid n, 1-p)$ như phác họa ở <FigRef figs="4.3">Hình 4.3</FigRef>. Ảnh chụp màn hình Excel và MINITAB (trong sách gọi là Hình 4.3.2 và Hình 4.3.3, ở đây trình bày dạng kết quả chữ) minh họa tính xác suất nhị thức đơn và tích lũy; tham số nhị thức là $\mu = np$, $\sigma^2 = np(1-p)$, áp dụng khi chọn mẫu có hoàn lại hoặc $N \ge 10n$. Bài tập 4.3.1–4.3.9.

</template>
</Parallel>

| x | f(x) for n = 6, p = .3 / f(x) với n = 6, p = 0,3 |
|---|---|
| 0 | 0.117649 |
| 1 | 0.302526 |
| 2 | 0.324135 |
| 3 | 0.185220 |
| 4 | 0.059535 |
| 5 | 0.010206 |
| 6 | 0.000729 |

*Figure 4.3.2 (text) / Hình 4.3.2 (dạng chữ) — Excel individual binomial probabilities.*

| x | P(X ≤ x), n = 6, p = .3 |
|---|---|
| 0 | 0.1176 |
| 1 | 0.4202 |
| 2 | 0.7443 |
| 3 | 0.9295 |
| 4 | 0.9891 |
| 5 | 0.9993 |
| 6 | 1.0000 |

*Figure 4.3.3 (text) / Hình 4.3.3 (dạng chữ) — MINITAB cumulative binomial probabilities.*

<figure id="fig-4-3" data-figs="4.3">
  <img src="/figs/ch04/fig-4-3.png" alt="Fig. 4.3 schematic of Example 4.3.4 solutions" />
  <figcaption><strong>Fig. 4.3</strong> Schematic representation of solutions to Example 4.3.4 (relevant numbers of successes and failures circled).<br><strong>Hình 4.3</strong> Sơ đồ lời giải Ví dụ 4.3.4 (khoanh tròn số thành công và thất bại liên quan).</figcaption>
</figure>

<figure id="fig-4-4" data-figs="4.4">
  <img src="/figs/ch04/fig-4-4.png" alt="Fig. 4.4 Excel binomial calculation screenshot" />
  <figcaption><strong>Fig. 4.4</strong> Excel calculation of individual binomial probabilities (book Fig. 4.3.2).<br><strong>Hình 4.4</strong> Tính xác suất nhị thức đơn bằng Excel (Hình 4.3.2 trong sách).</figcaption>
</figure>

<BiHeading anchor="phan-phoi-poisson" en="4.4 The Poisson Distribution" vi="4.4 Phân phối Poisson" />

<Parallel>
<template #en>

The **Poisson distribution** (S. D. Poisson, 1837) models counts $x$ of random events in an interval of time/space/volume (Eq. 4.4.1):

$$f(x) = \frac{e^{-\lambda}\lambda^x}{x!}, \qquad x = 0, 1, 2, \dots$$

where $\lambda$ is the mean count and $e \approx 2.7183$; $f(x) \ge 0$ and $\sum f(x) = 1$. The **Poisson process** assumes independent occurrences, unbounded possible counts, probability proportional to interval length, and negligible multiple events in an infinitesimal subinterval. Mean equals variance. Use it for randomly scattered counts — or to approximate the binomial when $n$ is large and $p$ small ($\lambda = np$). **Example 4.4.1:** rocuronium anaphylaxis $\lambda = 12$/year, $P(X = 3) = e^{-12}12^3/3! \approx .0018$; **4.4.2:** $P(X \ge 3) = 1 - P(X \le 2)$. Table C gives cumulative values: **4.4.3** ($\lambda = 2$ organisms/sample), $P(X \le 1) = .406$; **4.4.4:** $P(X = 3) = P(X \le 3) - P(X \le 2)$; **4.4.5:** $P(X > 5) = 1 - P(X \le 5)$. MINITAB individual and cumulative Poisson output for $\lambda = .7$ (book Figures 4.4.1–4.4.2, shown here as text tables). Exercises 4.4.1–4.4.5.

</template>
<template #vi>

**Phân phối Poisson** (S. D. Poisson, 1837) mô hình số lần $x$ một biến cố ngẫu nhiên xảy ra trong một khoảng thời gian/không gian/thể tích (PT 4.4.1):

$$f(x) = \frac{e^{-\lambda}\lambda^x}{x!}, \qquad x = 0, 1, 2, \dots$$

trong đó $\lambda$ là số lần trung bình và $e \approx 2{,}7183$; $f(x) \ge 0$ và $\sum f(x) = 1$. **Quá trình Poisson** giả định các lần xảy ra độc lập, số lần có thể không giới hạn, xác suất tỷ lệ với độ dài khoảng, và xác suất nhiều hơn một lần trong đoạn vô cùng nhỏ là không đáng kể. Số trung bình bằng phương sai. Dùng nó cho các đếm phân bố ngẫu nhiên — hoặc xấp xỉ nhị thức khi $n$ lớn và $p$ nhỏ ($\lambda = np$). **Ví dụ 4.4.1:** sốc phản vệ do rocuronium $\lambda = 12$/năm, $P(X = 3) = e^{-12}12^3/3! \approx 0{,}0018$; **4.4.2:** $P(X \ge 3) = 1 - P(X \le 2)$. Bảng C cho giá trị tích lũy: **4.4.3** ($\lambda = 2$ sinh vật/mẫu), $P(X \le 1) = 0{,}406$; **4.4.4:** $P(X = 3) = P(X \le 3) - P(X \le 2)$; **4.4.5:** $P(X > 5) = 1 - P(X \le 5)$. Kết quả MINITAB cho xác suất Poisson đơn và tích lũy với $\lambda = 0{,}7$ (Hình 4.4.1–4.4.2 trong sách, ở đây trình bày dạng bảng chữ). Bài tập 4.4.1–4.4.5.

</template>
</Parallel>

| x | P(X = x), Poisson λ = .7 / Xác suất đơn | P(X ≤ x) / Tích lũy |
|---|---|---|
| 0 | 0.4966 | 0.4966 |
| 1 | 0.3476 | 0.8442 |
| 2 | 0.1217 | 0.9659 |
| 3 | 0.0284 | 0.9942 |
| 4 | 0.0050 | 0.9992 |
| 5 | 0.0007 | 0.9999 |
| 6 | 0.0001 | 1.0000 |

*Figures 4.4.1–4.4.2 (text) / Hình 4.4.1–4.4.2 (dạng chữ) — MINITAB Poisson probabilities, λ = .7.*

<BiHeading anchor="lien-tuc" en="4.5 Continuous Probability Distributions" vi="4.5 Phân phối xác suất liên tục" />

<Parallel>
<template #en>

A **continuous variable** takes any value in an interval, with infinitely many values between any two points. As $n \to \infty$ and class widths $\to 0$, a histogram (<FigRef figs="4.5">Fig. 4.5</FigRef>) becomes a smooth curve (<FigRef figs="4.6">Fig. 4.6</FigRef>). Total area under the curve is 1; $P(a < X < b)$ is the area bounded by the curve, the $x$-axis, and perpendiculars at $a, b$ (<FigRef figs="4.7">Fig. 4.7</FigRef>) — while $P(X = \text{any single value}) = 0$. Subareas come from integrating the **density function** $f(x)$. Definition: a nonnegative $f(x)$ with total area 1, whose subareas give interval probabilities.

</template>
<template #vi>

Một **biến liên tục** nhận mọi giá trị trong một khoảng, với vô số giá trị nằm giữa hai điểm bất kỳ. Khi $n \to \infty$ và độ rộng lớp $\to 0$, histogram (<FigRef figs="4.5">Hình 4.5</FigRef>) trở thành đường cong trơn (<FigRef figs="4.6">Hình 4.6</FigRef>). Tổng diện tích dưới đường cong bằng 1; $P(a < X < b)$ là diện tích giới hạn bởi đường cong, trục $x$ và hai đường vuông góc tại $a, b$ (<FigRef figs="4.7">Hình 4.7</FigRef>) — còn $P(X = \text{một giá trị đơn lẻ}) = 0$. Các diện tích con tính bằng tích phân **hàm mật độ** $f(x)$. Định nghĩa: một $f(x)$ không âm có tổng diện tích bằng 1, mà diện tích con của nó cho xác suất trên khoảng.

</template>
</Parallel>

<figure id="fig-4-5" data-figs="4.5">
  <img src="/figs/ch04/fig-4-5.png" alt="Fig. 4.5 histogram with many values" />
  <figcaption><strong>Fig. 4.5</strong> Histogram from many values with small class intervals.<br><strong>Hình 4.5</strong> Histogram từ nhiều giá trị với khoảng lớp nhỏ.</figcaption>
</figure>

<figure id="fig-4-6" data-figs="4.6">
  <img src="/figs/ch04/fig-4-6.png" alt="Fig. 4.6 continuous distribution curve" />
  <figcaption><strong>Fig. 4.6</strong> Graphical representation of a continuous distribution.<br><strong>Hình 4.6</strong> Biểu diễn bằng đồ thị một phân phối liên tục.</figcaption>
</figure>

<figure id="fig-4-7" data-figs="4.7">
  <img src="/figs/ch04/fig-4-7.png" alt="Fig. 4.7 area between a and b" />
  <figcaption><strong>Fig. 4.7</strong> Area between a and b under a continuous distribution.<br><strong>Hình 4.7</strong> Diện tích giữa a và b dưới phân phối liên tục.</figcaption>
</figure>

<BiHeading anchor="phan-phoi-chuan" en="4.6 The Normal Distribution" vi="4.6 Phân phối chuẩn" />

<Parallel>
<template #en>

The **normal distribution** (De Moivre 1733; Gauss 1777–1855, hence "Gaussian") has density (Eq. 4.6.1):

$$f(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-(x-\mu)^2/(2\sigma^2)}, \qquad -\infty < x < \infty$$

with mean $\mu$ and standard deviation $\sigma$ ($\pi \approx 3.14159$, $e \approx 2.71828$), graphed as the bell curve in <FigRef figs="4.8">Fig. 4.8</FigRef>. Properties: symmetric about $\mu$; mean = median = mode; total area 1 (50% each side); ≈68% within $\mu \pm \sigma$, ≈95% within $\mu \pm 2\sigma$, ≈99.7% within $\mu \pm 3\sigma$ (<FigRef figs="4.9">Fig. 4.9</FigRef>); fully set by $\mu$ (location, <FigRef figs="4.10">Fig. 4.10</FigRef>) and $\sigma$ (shape, <FigRef figs="4.11">Fig. 4.11</FigRef>). The **standard normal** ($\mu = 0$, $\sigma = 1$, <FigRef figs="4.12">Fig. 4.12</FigRef>, Eq. 4.6.3 $f(z) = (2\pi)^{-1/2}e^{-z^2/2}$) is reached by the **z-transformation** (Eq. 4.6.2) $z = (x-\mu)/\sigma$ — the number of standard deviations above/below the mean. Table D lists areas from $-\infty$ to $z_0$ (<FigRef figs="4.13">Fig. 4.13</FigRef>): **Example 4.6.1:** $P(-\infty < z < 2) = .9772$ (<FigRef figs="4.14">Fig. 4.14</FigRef>); **4.6.2:** $P(-2.55 < z < 2.55) = .9946 - .0054 = .9892$ (<FigRef figs="4.15">Fig. 4.15</FigRef>); **4.6.3:** $P(-2.74 < z < 1.53) = .9370 - .0031 = .9339$ (<FigRef figs="4.16">Fig. 4.16</FigRef>); **4.6.4:** $P(z \ge 2.71) = 1 - .9966 = .0034$ (<FigRef figs="4.17">Fig. 4.17</FigRef>); **4.6.5:** $P(.84 \le z \le 2.45)$ = area to $2.45$ minus area to $.84$ (<FigRef figs="4.18">Fig. 4.18</FigRef>). Since $P(z = z_0) = 0$, inclusive/exclusive endpoints agree. Exercises 4.6.1–4.6.15.

</template>
<template #vi>

**Phân phối chuẩn (normal)** (De Moivre 1733; Gauss 1777–1855, nên còn gọi là "Gaussian") có mật độ (PT 4.6.1):

$$f(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-(x-\mu)^2/(2\sigma^2)}, \qquad -\infty < x < \infty$$

với số trung bình $\mu$ và độ lệch chuẩn $\sigma$ ($\pi \approx 3{,}14159$, $e \approx 2{,}71828$), đồ thị là đường cong hình chuông ở <FigRef figs="4.8">Hình 4.8</FigRef>. Tính chất: đối xứng qua $\mu$; trung bình = trung vị = mode; tổng diện tích 1 (mỗi bên 50%); ≈68% trong $\mu \pm \sigma$, ≈95% trong $\mu \pm 2\sigma$, ≈99,7% trong $\mu \pm 3\sigma$ (<FigRef figs="4.9">Hình 4.9</FigRef>); hoàn toàn xác định bởi $\mu$ (vị trí, <FigRef figs="4.10">Hình 4.10</FigRef>) và $\sigma$ (hình dạng, <FigRef figs="4.11">Hình 4.11</FigRef>). **Phân phối chuẩn tắc (standard normal)** ($\mu = 0$, $\sigma = 1$, <FigRef figs="4.12">Hình 4.12</FigRef>, PT 4.6.3 $f(z) = (2\pi)^{-1/2}e^{-z^2/2}$) đạt được qua **phép biến đổi z** (PT 4.6.2) $z = (x-\mu)/\sigma$ — số độ lệch chuẩn nằm trên/dưới số trung bình. Bảng D cho diện tích từ $-\infty$ đến $z_0$ (<FigRef figs="4.13">Hình 4.13</FigRef>): **ví dụ 4.6.1:** $P(-\infty < z < 2) = 0{,}9772$ (<FigRef figs="4.14">Hình 4.14</FigRef>); **4.6.2:** $P(-2{,}55 < z < 2{,}55) = 0{,}9946 - 0{,}0054 = 0{,}9892$ (<FigRef figs="4.15">Hình 4.15</FigRef>); **4.6.3:** $P(-2{,}74 < z < 1{,}53) = 0{,}9370 - 0{,}0031 = 0{,}9339$ (<FigRef figs="4.16">Hình 4.16</FigRef>); **4.6.4:** $P(z \ge 2{,}71) = 1 - 0{,}9966 = 0{,}0034$ (<FigRef figs="4.17">Hình 4.17</FigRef>); **4.6.5:** $P(0{,}84 \le z \le 2{,}45)$ = diện tích đến $2{,}45$ trừ diện tích đến $0{,}84$ (<FigRef figs="4.18">Hình 4.18</FigRef>). Vì $P(z = z_0) = 0$ nên bao hàm hay loại trừ đầu mút đều như nhau. Bài tập 4.6.1–4.6.15.

</template>
</Parallel>

<figure id="fig-4-8" data-figs="4.8">
  <img src="/figs/ch04/fig-4-8.png" alt="Fig. 4.8 normal distribution bell curve" />
  <figcaption><strong>Fig. 4.8</strong> Graph of a normal distribution.<br><strong>Hình 4.8</strong> Đồ thị một phân phối chuẩn.</figcaption>
</figure>

<figure id="fig-4-9" data-figs="4.9">
  <img src="/figs/ch04/fig-4-9.png" alt="Fig. 4.9 68-95-99.7 rule areas" />
  <figcaption><strong>Fig. 4.9</strong> Subdivision of the area under the normal curve (approximate).<br><strong>Hình 4.9</strong> Chia diện tích dưới đường cong chuẩn (xấp xỉ).</figcaption>
</figure>

<figure id="fig-4-10" data-figs="4.10">
  <img src="/figs/ch04/fig-4-10.png" alt="Fig. 4.10 normals with different means" />
  <figcaption><strong>Fig. 4.10</strong> Three normal distributions with different means, same variability.<br><strong>Hình 4.10</strong> Ba phân phối chuẩn khác trung bình, cùng độ biến thiên.</figcaption>
</figure>

<figure id="fig-4-11" data-figs="4.11">
  <img src="/figs/ch04/fig-4-11.png" alt="Fig. 4.11 normals with different standard deviations" />
  <figcaption><strong>Fig. 4.11</strong> Three normal distributions with different standard deviations, same mean.<br><strong>Hình 4.11</strong> Ba phân phối chuẩn khác độ lệch chuẩn, cùng trung bình.</figcaption>
</figure>

<figure id="fig-4-12" data-figs="4.12">
  <img src="/figs/ch04/fig-4-12.png" alt="Fig. 4.12 standard normal distribution" />
  <figcaption><strong>Fig. 4.12</strong> The standard normal distribution.<br><strong>Hình 4.12</strong> Phân phối chuẩn tắc.</figcaption>
</figure>

<figure id="fig-4-13" data-figs="4.13">
  <img src="/figs/ch04/fig-4-13.png" alt="Fig. 4.13 area given by Table D" />
  <figcaption><strong>Fig. 4.13</strong> Area given by Appendix Table D.<br><strong>Hình 4.13</strong> Diện tích mà Bảng D phụ lục cho.</figcaption>
</figure>

<figure id="fig-4-14" data-figs="4.14">
  <img src="/figs/ch04/fig-4-14.png" alt="Fig. 4.14 area between -infinity and z=2" />
  <figcaption><strong>Fig. 4.14</strong> Area between $-\infty$ and $z = 2$.<br><strong>Hình 4.14</strong> Diện tích giữa $-\infty$ và $z = 2$.</figcaption>
</figure>

<figure id="fig-4-15" data-figs="4.15">
  <img src="/figs/ch04/fig-4-15.png" alt="Fig. 4.15 P between -2.55 and 2.55" />
  <figcaption><strong>Fig. 4.15</strong> Standard normal curve showing $P(-2.55 < z < 2.55)$.<br><strong>Hình 4.15</strong> Đường cong chuẩn tắc với $P(-2{,}55 < z < 2{,}55)$.</figcaption>
</figure>

<figure id="fig-4-16" data-figs="4.16">
  <img src="/figs/ch04/fig-4-16.png" alt="Fig. 4.16 proportion between -2.74 and 1.53" />
  <figcaption><strong>Fig. 4.16</strong> Proportion of $z$ values between $-2.74$ and $1.53$.<br><strong>Hình 4.16</strong> Tỷ lệ giá trị $z$ giữa $-2{,}74$ và $1{,}53$.</figcaption>
</figure>

<figure id="fig-4-17" data-figs="4.17">
  <img src="/figs/ch04/fig-4-17.png" alt="Fig. 4.17 P z at least 2.71" />
  <figcaption><strong>Fig. 4.17</strong> Standard normal distribution showing $P(z \ge 2.71)$.<br><strong>Hình 4.17</strong> Phân phối chuẩn tắc với $P(z \ge 2{,}71)$.</figcaption>
</figure>

<figure id="fig-4-18" data-figs="4.18">
  <img src="/figs/ch04/fig-4-18.png" alt="Fig. 4.18 P between 0.84 and 2.45" />
  <figcaption><strong>Fig. 4.18</strong> Standard normal curve showing $P(.84 \le z \le 2.45)$.<br><strong>Hình 4.18</strong> Đường cong chuẩn tắc với $P(0{,}84 \le z \le 2{,}45)$.</figcaption>
</figure>

<BiHeading anchor="ung-dung-chuan" en="4.7 Normal Distribution Applications" vi="4.7 Ứng dụng phân phối chuẩn" />

<Parallel>
<template #en>

"Normal" here means statistical shape, not health. Many variables (stature, intelligence) are approximately normal; others (with $t$, chi-square, $F$ distributions later) are not. **Example 4.7.1:** children's upright time, $\mu = 5.4$ h, $\sigma = 1.3$ h (<FigRef figs="4.19">Fig. 4.19</FigRef>–<FigRef figs="4.20">Fig. 4.20</FigRef>); $z = (3.0-5.4)/1.3 = -1.85$, so $P(X < 3.0) = P(z < -1.85) = .0322$. **Example 4.7.2:** ammonia for subject A, $\mu = 491$, $\sigma = 119$ ppb (<FigRef figs="4.21">Fig. 4.21</FigRef>); $z_1 = (292-491)/119 = -1.67$, $z_2 = (649-491)/119 = 1.33$; $P(292 < X < 649) = .9082 - .0475 = .8607$. **Example 4.7.3:** in 10,000 children, $P(X > 8.5) = .0087$ gives $10{,}000 \times .0087 = 87$ expected upright over 8.5 h. MINITAB cumulative standard-normal output for $z = -3, \dots, 3$ (book Figure 4.7.4, shown here as text). Exercises 4.7.1–4.7.7.

</template>
<template #vi>

"Chuẩn" ở đây chỉ hình dạng thống kê, không hàm ý sức khỏe. Nhiều biến (chiều cao, trí tuệ) xấp xỉ chuẩn; số khác (với phân phối $t$, khi-bình-phương, $F$ ở sau) thì không. **Ví dụ 4.7.1:** thời gian đứng của trẻ, $\mu = 5{,}4$ giờ, $\sigma = 1{,}3$ giờ (<FigRef figs="4.19">Hình 4.19</FigRef>–<FigRef figs="4.20">Hình 4.20</FigRef>); $z = (3{,}0-5{,}4)/1{,}3 = -1{,}85$ nên $P(X < 3{,}0) = P(z < -1{,}85) = 0{,}0322$. **Ví dụ 4.7.2:** amoniac của đối tượng A, $\mu = 491$, $\sigma = 119$ ppb (<FigRef figs="4.21">Hình 4.21</FigRef>); $z_1 = (292-491)/119 = -1{,}67$, $z_2 = (649-491)/119 = 1{,}33$; $P(292 < X < 649) = 0{,}9082 - 0{,}0475 = 0{,}8607$. **Ví dụ 4.7.3:** trong 10 000 trẻ, $P(X > 8{,}5) = 0{,}0087$ nên số trẻ đứng trên 8,5 giờ kỳ vọng là $10\,000 \times 0{,}0087 = 87$. Kết quả chuẩn tắc tích lũy bằng MINITAB cho $z = -3, \dots, 3$ (Hình 4.7.4 trong sách, ở đây trình bày dạng chữ). Bài tập 4.7.1–4.7.7.

</template>
</Parallel>

| z | P(Z ≤ z) |
|---|---|
| -3 | 0.0013 |
| -2 | 0.0228 |
| -1 | 0.1587 |
| 0 | 0.5000 |
| 1 | 0.8413 |
| 2 | 0.9772 |
| 3 | 0.9987 |

*Figure 4.7.4 (text) / Hình 4.7.4 (dạng chữ) — MINITAB cumulative standard normal probabilities.*

<figure id="fig-4-19" data-figs="4.19">
  <img src="/figs/ch04/fig-4-19.png" alt="Fig. 4.19 upright-time normal distribution" />
  <figcaption><strong>Fig. 4.19</strong> Normal distribution of children's upright time (Example 4.7.1).<br><strong>Hình 4.19</strong> Phân phối chuẩn thời gian đứng của trẻ (Ví dụ 4.7.1).</figcaption>
</figure>

<figure id="fig-4-20" data-figs="4.20">
  <img src="/figs/ch04/fig-4-20.png" alt="Fig. 4.20 x and z distributions side by side" />
  <figcaption><strong>Fig. 4.20</strong> The $x$ distribution and the corresponding standard normal ($z$) distribution.<br><strong>Hình 4.20</strong> Phân phối $x$ và phân phối chuẩn tắc ($z$) tương ứng.</figcaption>
</figure>

<figure id="fig-4-21" data-figs="4.21">
  <img src="/figs/ch04/fig-4-21.png" alt="Fig. 4.21 ammonia distribution and z" />
  <figcaption><strong>Fig. 4.21</strong> Distribution of ammonia concentration and the corresponding $z$ distribution (Example 4.7.2).<br><strong>Hình 4.21</strong> Phân phối nồng độ amoniac và phân phối $z$ tương ứng (Ví dụ 4.7.2).</figcaption>
</figure>

<BiHeading anchor="tom-tat" en="4.8 Summary" vi="4.8 Tóm tắt" />

<Parallel>
<template #en>

- Discrete distributions: $p(x) \ge 0$, $\sum p(x) = 1$; cumulative $F(x) = P(X \le x)$; $\mu = \sum xp(x)$, $\sigma^2 = \sum x^2p(x) - \mu^2$.
- Binomial (Bernoulli trials, constant $p$, independence): $f(x) = {}_nC_x p^x q^{n-x}$; $\mu = np$, $\sigma^2 = npq$; Table B; restate in failures when $p > .5$.
- Poisson (random counts in time/space): $f(x) = e^{-\lambda}\lambda^x/x!$; mean = variance = $\lambda$; approximates binomial when $n$ large, $p$ small ($\lambda = np$); Table C.
- Continuous distributions: area under $f(x)$ is 1; $P(a < X < b)$ is subarea; $P(X = \text{point}) = 0$.
- Normal: $f(x) = (2\pi\sigma^2)^{-1/2}\exp[-(x-\mu)^2/2\sigma^2]$; symmetric; 68–95–99.7 rule; $z = (x-\mu)/\sigma$ with Table D; "normal" is statistical only. Formula summary table, review questions, and exercises follow the book (4.2–4.7 plus review 1–35).

</template>
<template #vi>

- Phân phối rời rạc: $p(x) \ge 0$, $\sum p(x) = 1$; tích lũy $F(x) = P(X \le x)$; $\mu = \sum xp(x)$, $\sigma^2 = \sum x^2p(x) - \mu^2$.
- Nhị thức (phép thử Bernoulli, $p$ không đổi, độc lập): $f(x) = {}_nC_x p^x q^{n-x}$; $\mu = np$, $\sigma^2 = npq$; tra Bảng B; khi $p > 0{,}5$ thì đổi sang đếm thất bại.
- Poisson (đếm ngẫu nhiên theo thời gian/không gian): $f(x) = e^{-\lambda}\lambda^x/x!$; trung bình = phương sai = $\lambda$; xấp xỉ nhị thức khi $n$ lớn, $p$ nhỏ ($\lambda = np$); tra Bảng C.
- Phân phối liên tục: diện tích dưới $f(x)$ bằng 1; $P(a < X < b)$ là diện tích con; $P(X = \text{điểm}) = 0$.
- Chuẩn: $f(x) = (2\pi\sigma^2)^{-1/2}\exp[-(x-\mu)^2/2\sigma^2]$; đối xứng; quy tắc 68–95–99,7; $z = (x-\mu)/\sigma$ tra Bảng D; "chuẩn" chỉ mang nghĩa thống kê. Bảng tóm tắt công thức, câu hỏi ôn tập và bài tập theo sách (4.2–4.7 cùng ôn tập 1–35).

</template>
</Parallel>
