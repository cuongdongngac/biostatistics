---
title: "Chapter 3: Some Basic Probability Concepts"
description: "Chương 3: Một số khái niệm xác suất cơ bản — quy tắc, Bayes, test sàng lọc"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Số đo mô tả</span><span class=\"nav-en\">Descriptive measures</span></span>"
  link: "/ch02/do-luong-mo-ta"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân phối xác suất</span><span class=\"nav-en\">Probability Distributions</span></span>"
  link: "/ch04/phan-phoi-xac-suat"
---

<BiHeading :level="1" anchor="chuong-3" en="Chapter 3: Some Basic Probability Concepts" vi="Chương 3: Một số khái niệm xác suất cơ bản" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

Probability lays the foundation for statistical inference. This chapter reviews the probability concepts needed for the chapters that follow and sets the context for the probability distributions used in inference.

- 3.1 Introduction
- 3.2 Two views of probability: objective and subjective
- 3.3 Elementary properties of probability
- 3.4 Calculating the probability of an event
- 3.5 Bayes' theorem, screening tests, sensitivity, specificity, and predictive values
- 3.6 Summary

</template>
<template #vi>

Xác suất đặt nền móng cho suy luận thống kê. Chương này ôn lại các khái niệm xác suất cần cho các chương sau và tạo bối cảnh cho các phân phối xác suất dùng trong suy luận.

- 3.1 Giới thiệu
- 3.2 Hai quan điểm về xác suất: khách quan và chủ quan
- 3.3 Các tính chất cơ bản của xác suất
- 3.4 Tính xác suất của một biến cố
- 3.5 Định lý Bayes, test sàng lọc, độ nhạy, độ đặc hiệu và giá trị dự báo
- 3.6 Tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand classical, relative frequency, and subjective probability.
2. understand the properties of probability and selected probability rules.
3. be able to calculate the probability of an event.
4. be able to apply Bayes' theorem when calculating screening test results.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu xác suất cổ điển, xác suất tần suất tương đối và xác suất chủ quan.
2. hiểu các tính chất của xác suất và một số quy tắc xác suất.
3. tính được xác suất của một biến cố.
4. vận dụng được định lý Bayes khi tính kết quả test sàng lọc.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="3.1 Introduction" vi="3.1 Giới thiệu" />

<Parallel>
<template #en>

The theory of probability — a branch of mathematics — underlies statistical inference, though only its fundamentals are covered here. The idea is familiar to health workers: a "50-50 chance" of surviving an operation, or being "95 percent certain" of a diagnosis. Researchers constantly ask whether their results could have occurred by chance alone: if six of ten patients are cured by a treatment, is that rate likely under chance, or did some other force produce it? Answering such questions requires probability.

</template>
<template #vi>

Lý thuyết xác suất — một ngành của toán học — là nền tảng của suy luận thống kê, dù ở đây chỉ trình bày các khái niệm căn bản. Ý tưởng này quen thuộc với nhân viên y tế: "50–50 cơ hội" sống sót sau ca mổ, hay "chắc chắn 95%" về một chẩn đoán. Nhà nghiên cứu luôn tự hỏi liệu kết quả có thể do ngẫu nhiên thuần túy: nếu 6 trong 10 bệnh nhân khỏi bệnh nhờ một điều trị, tỷ lệ đó có dễ xảy ra do may rủi, hay có yếu tố khác tạo ra? Trả lời những câu hỏi ấy cần đến xác suất.

</template>
</Parallel>

<BiHeading anchor="hai-quan-diem" en="3.2 Two Views of Probability: Objective and Subjective" vi="3.2 Hai quan điểm về xác suất: Khách quan và Chủ quan" />

<Parallel>
<template #en>

**Objective probability** comes in two forms. **Classical (a priori) probability** dates to Pascal and Fermat (17th century) and games of chance: if an event $E$ can occur in $m$ out of $N$ mutually exclusive, equally likely ways,

$$P(E) = \frac{m}{N}$$

**Relative frequency (a posteriori) probability** depends on repeating a process: if in $n$ repetitions event $E$ occurs $m$ times, then $m/n$ estimates $P(E)$ — strictly speaking, only an estimate of the true probability.

**Subjective probability** (Savage, 1950s) measures one individual's confidence in a proposition — no repeatability required, so it can even assess one-off events such as "a cure will be found." Traditional statisticians never fully embraced it.

**Bayesian methods** (after Rev. Thomas Bayes, 1702–1761) are subjective: they combine a **prior probability** (from prior knowledge or data) with new information into a **posterior probability**. As more data arrive, the posterior approaches the "true" probability. Despite clashing with frequency philosophy, Bayesian techniques are widely used.

</template>
<template #vi>

**Xác suất khách quan** có hai dạng. **Xác suất cổ điển (classical / a priori)** bắt nguồn từ Pascal và Fermat (thế kỷ 17) cùng các trò may rủi: nếu biến cố $E$ xảy ra theo $m$ trong $N$ cách loại trừ nhau, đồng khả năng,

$$P(E) = \frac{m}{N}$$

**Xác suất tần suất tương đối (relative frequency / a posteriori)** dựa vào lặp lại một quá trình: nếu trong $n$ lần lặp biến cố $E$ xảy ra $m$ lần thì $m/n$ ước lượng $P(E)$ — nói chặt chẽ, đó mới chỉ là ước lượng của xác suất thực.

**Xác suất chủ quan** (Savage, thập niên 1950) đo mức tin tưởng của một cá nhân vào một mệnh đề — không cần lặp lại, nên có thể đánh giá cả biến cố chỉ xảy ra một lần như "sẽ tìm ra cách chữa". Các nhà thống kê truyền thống chưa bao giờ hoàn toàn chấp nhận nó.

**Phương pháp Bayes** (theo Linh mục Thomas Bayes, 1702–1761) mang tính chủ quan: kết hợp **xác suất tiên nghiệm (prior)** (từ hiểu biết hay dữ liệu trước) với thông tin mới thành **xác suất hậu nghiệm (posterior)**. Càng nhiều dữ liệu, hậu nghiệm càng tiệm cận xác suất "thực". Dù trái với triết lý tần suất, kỹ thuật Bayes được dùng rộng rãi.

</template>
</Parallel>

<BiHeading anchor="tinh-chat-co-ban" en="3.3 Elementary Properties of Probability" vi="3.3 Các tính chất cơ bản của xác suất" />

<Parallel>
<template #en>

Kolmogorov's (1933) three axioms:

1. **Nonnegativity.** Each of $n$ mutually exclusive outcomes $E_1, E_2, \dots, E_n$ gets a nonnegative number: $P(E_i) \ge 0$. (Mutually exclusive = cannot occur simultaneously.)
2. **Exhaustiveness.** The probabilities of all mutually exclusive outcomes sum to 1: $\sum P(E_i) = 1$.
3. **Additivity.** For two mutually exclusive events $E_i, E_j$: $P(E_i \text{ or } E_j) = P(E_i) + P(E_j)$. With overlap, the computation complicates — see the addition rule below.

We define probability as a number between 0 and 1 measuring how likely an event is.

</template>
<template #vi>

Ba tiên đề của Kolmogorov (1933):

1. **Không âm.** Mỗi kết cục trong $n$ kết cục xung khắc $E_1, E_2, \dots, E_n$ được gán một số không âm: $P(E_i) \ge 0$. (Xung khắc — mutually exclusive — nghĩa là không thể xảy ra đồng thời.)
2. **Bao quát toàn bộ (exhaustiveness).** Tổng xác suất của mọi kết cục xung khắc bằng 1: $\sum P(E_i) = 1$.
3. **Cộng tính.** Với hai biến cố xung khắc $E_i, E_j$: $P(E_i \text{ hoặc } E_j) = P(E_i) + P(E_j)$. Khi có giao nhau, phép tính phức tạp hơn — xem quy tắc cộng bên dưới.

Ta định nghĩa xác suất là một số từ 0 đến 1 đo mức khả năng xảy ra của một biến cố.

</template>
</Parallel>

<BiHeading anchor="tinh-xac-suat" en="3.4 Calculating the Probability of an Event" vi="3.4 Tính xác suất của một biến cố" />

<Parallel>
<template #en>

**Example 3.4.1 (marginal/unconditional).** Carter et al. studied age at onset of bipolar disorder vs family history of mood disorders (Table 3.4.1, $n = 318$; Early = onset at 18 or younger, Later = over 18). Picking one subject at random, $P(\text{Early}) = 141/318 = .4434$ — an **unconditional** (or **marginal**) probability, using the total as denominator.

**Conditional probability.** Restrict the denominator to a subset: **Example 3.4.2** — given the subject is Early, $P(\text{no family history} \mid \text{Early}) = 28/141 = .1986$.

**Joint probability.** Both characteristics at once: **Example 3.4.3** — $P(\text{Early and no history}) = P(E \cap A) = 28/318 = .0881$.

**Multiplication rule** (Eq. 3.4.1): $P(A \cap B) = P(B)\,P(A \mid B)$, or $P(A \cap B) = P(A)\,P(B \mid A)$. Rearranged, it defines **conditional probability** (Eq. 3.4.2):

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) \ne 0$$

**Example 3.4.5:** $P(A \mid E) = .0881 / .4434 = .1987$ (rounding aside), matching the direct count.

**Addition rule** (Eq. 3.4.3):

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

**Example 3.4.6:** $P(\text{Early or no history}) = .4434 + .1981 - .0881 = .5534$ (the 28 double-counted subjects subtracted once). With no overlap, the last term is 0 ("exclusive or").

**Independent events.** If knowing $B$ occurred leaves $P(A)$ unchanged — $P(A \mid B) = P(A)$ — then $A, B$ are **independent**, and $P(A \cap B) = P(A)P(B)$ (Eq. 3.4.4). **Example 3.4.7:** in a class of 60 girls and 40 boys, 24 girls and 16 boys wear glasses — $P(\text{glasses} \mid \text{boy}) = 16/40 = .4 = P(\text{glasses})$, so sex and glasses are independent; $P(\text{boy and glasses}) = .4 \times .4 = .16$. Note: independent $\ne$ mutually exclusive.

**Complementary events** (Eq. 3.4.5): $P(\bar{A}) = 1 - P(A)$. **Example 3.4.8:** 750 of 1200 admissions are private ($P = .625$), so non-private $P = 450/1200 = .375$.

**Marginal probability** (Eq. 3.4.6): $P(A_i) = \sum_j P(A_i \cap B_j)$ — sum joint probabilities across the other variable's categories. **Example 3.4.9:** $P(\text{Early}) = (28 + 19 + 41 + 53)/318 = 141/318 = .4434$.

</template>
<template #vi>

**Ví dụ 3.4.1 (biên / vô điều kiện).** Carter và cộng sự nghiên cứu tuổi khởi phát rối loạn lưỡng cực theo tiền sử gia đình về rối loạn khí sắc (Bảng 3.4.1, $n = 318$; Early = khởi phát lúc 18 tuổi trở xuống, Later = trên 18). Chọn ngẫu nhiên một người, $P(\text{Early}) = 141/318 = 0{,}4434$ — xác suất **vô điều kiện** (hay **biên — marginal**), lấy tổng toàn bảng làm mẫu số.

**Xác suất có điều kiện (conditional).** Thu hẹp mẫu số vào một nhóm con: **Ví dụ 3.4.2** — biết người đó thuộc nhóm Early, $P(\text{không tiền sử} \mid \text{Early}) = 28/141 = 0{,}1986$.

**Xác suất đồng thời (joint).** Cả hai đặc tính cùng lúc: **Ví dụ 3.4.3** — $P(\text{Early và không tiền sử}) = P(E \cap A) = 28/318 = 0{,}0881$.

**Quy tắc nhân** (PT 3.4.1): $P(A \cap B) = P(B)\,P(A \mid B)$, hay $P(A \cap B) = P(A)\,P(B \mid A)$. Viết lại, nó định nghĩa **xác suất có điều kiện** (PT 3.4.2):

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) \ne 0$$

**Ví dụ 3.4.5:** $P(A \mid E) = 0{,}0881 / 0{,}4434 = 0{,}1987$ (sai khác do làm tròn), khớp với cách đếm trực tiếp.

**Quy tắc cộng** (PT 3.4.3):

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

**Ví dụ 3.4.6:** $P(\text{Early hoặc không tiền sử}) = 0{,}4434 + 0{,}1981 - 0{,}0881 = 0{,}5534$ (28 người bị cộng trùng hai lần được trừ đi một lần). Không giao nhau thì số hạng cuối bằng 0 ("hoặc loại trừ").

**Biến cố độc lập.** Nếu biết $B$ đã xảy ra mà $P(A)$ không đổi — $P(A \mid B) = P(A)$ — thì $A, B$ **độc lập**, và $P(A \cap B) = P(A)P(B)$ (PT 3.4.4). **Ví dụ 3.4.7:** lớp có 60 nữ, 40 nam; 24 nữ và 16 nam đeo kính — $P(\text{kính} \mid \text{nam}) = 16/40 = 0{,}4 = P(\text{kính})$, nên giới tính và đeo kính độc lập; $P(\text{nam và kính}) = 0{,}4 \times 0{,}4 = 0{,}16$. Lưu ý: độc lập $\ne$ xung khắc.

**Biến cố bù (complementary)** (PT 3.4.5): $P(\bar{A}) = 1 - P(A)$. **Ví dụ 3.4.8:** 750 trong 1200 ca nhập viện là điều trị tự nguyện ($P = 0{,}625$), nên không tự nguyện $P = 450/1200 = 0{,}375$.

**Xác suất biên** (PT 3.4.6): $P(A_i) = \sum_j P(A_i \cap B_j)$ — cộng các xác suất đồng thời theo mọi loại của biến còn lại. **Ví dụ 3.4.9:** $P(\text{Early}) = (28 + 19 + 41 + 53)/318 = 141/318 = 0{,}4434$.

</template>
</Parallel>

| Family History of Mood Disorders | Early ≤ 18 (E) | Later > 18 (L) | Total |
|---|---|---|---|
| Negative (A) | 28 | 35 | 63 |
| Bipolar disorder (B) | 19 | 38 | 57 |
| Unipolar (C) | 41 | 44 | 85 |
| Unipolar and bipolar (D) | 53 | 60 | 113 |
| Total | 141 | 177 | 318 |

*Table 3.4.1 / Bảng 3.4.1 — Frequency of family history of mood disorder by age group among bipolar subjects. Carter et al., Journal of Psychiatric Research, 37 (2003), 297–303.*

<BiHeading anchor="dinh-ly-bayes" en="3.5 Bayes' Theorem, Screening Tests, Sensitivity, Specificity, and Predictive Values" vi="3.5 Định lý Bayes, test sàng lọc, độ nhạy, độ đặc hiệu và giá trị dự báo" />

<Parallel>
<template #en>

Screening tests are fallible: a **false positive** reports positive when truth is negative; a **false negative** reports negative when truth is positive. Evaluating a test means answering four questions (Table 3.5.1 notation: $a$ = true positives, $b$ = false positives, $c$ = false negatives, $d$ = true negatives; $D$ = disease present, $T$ = test positive):

1. $P(T \mid D) = a/(a+c)$ — the **sensitivity**: probability of positive given disease.
2. $P(\bar{T} \mid \bar{D}) = d/(b+d)$ — the **specificity**: probability of negative given no disease.
3. $P(D \mid T)$ — the **predictive value positive**: probability of disease given a positive result.
4. $P(\bar{D} \mid \bar{T})$ — the **predictive value negative**: probability of no disease given a negative result.

Predictive values follow from sensitivity, specificity, and disease **prevalence** $P(D)$ via **Bayes' theorem** (Eq. 3.5.1):

$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T \mid D)\,P(D) + P(T \mid \bar{D})\,P(\bar{D})}$$

The denominator is the total probability of a positive result — via disease or not (multiplication rule). Similarly (Eq. 3.5.4):

$$P(\bar{D} \mid \bar{T}) = \frac{P(\bar{T} \mid \bar{D})\,P(\bar{D})}{P(\bar{T} \mid \bar{D})\,P(\bar{D}) + P(\bar{T} \mid D)\,P(D)}$$

**Example 3.5.1 (Alzheimer's screening).** 450 patients with and 500 without Alzheimer's (age 65+): 436 true positives, 5 false positives, 14 false negatives, 495 true negatives. Sensitivity $= 436/450 = .9689$; specificity $= 495/500 = .99$; $P(T \mid \bar{D}) = 5/500 = .01$; $P(\bar{T} \mid D) = 14/450 = .0311$. The predictive values then depend on the population prevalence $P(D)$ — which cannot come from the study sample and must be known from the general 65+ population:

$$PV^+ = \frac{.9689 \times P(D)}{.9689 \times P(D) + .01 \times (1 - P(D))}, \qquad PV^- = \frac{.99 \times (1 - P(D))}{.99 \times (1 - P(D)) + .0311 \times P(D)}$$

With realistic prevalence, both predictive values are very high — the test discriminates well.

</template>
<template #vi>

Test sàng lọc không bao giờ tuyệt đối đúng: **dương tính giả** báo dương tính khi thực tế âm tính; **âm tính giả** báo âm tính khi thực tế dương tính. Đánh giá một test là trả lời bốn câu hỏi (ký hiệu Bảng 3.5.1: $a$ = dương tính thật, $b$ = dương tính giả, $c$ = âm tính giả, $d$ = âm tính thật; $D$ = có bệnh, $T$ = test dương tính):

1. $P(T \mid D) = a/(a+c)$ — **độ nhạy (sensitivity)**: xác suất dương tính khi có bệnh.
2. $P(\bar{T} \mid \bar{D}) = d/(b+d)$ — **độ đặc hiệu (specificity)**: xác suất âm tính khi không bệnh.
3. $P(D \mid T)$ — **giá trị dự báo dương tính**: xác suất có bệnh khi test dương tính.
4. $P(\bar{D} \mid \bar{T})$ — **giá trị dự báo âm tính**: xác suất không bệnh khi test âm tính.

Giá trị dự báo suy từ độ nhạy, độ đặc hiệu và **tỷ lệ hiện mắc (prevalence)** $P(D)$ qua **định lý Bayes** (PT 3.5.1):

$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T \mid D)\,P(D) + P(T \mid \bar{D})\,P(\bar{D})}$$

Mẫu số là xác suất toàn phần của kết quả dương tính — qua đường có bệnh hay không (quy tắc nhân). Tương tự (PT 3.5.4):

$$P(\bar{D} \mid \bar{T}) = \frac{P(\bar{T} \mid \bar{D})\,P(\bar{D})}{P(\bar{T} \mid \bar{D})\,P(\bar{D}) + P(\bar{T} \mid D)\,P(D)}$$

**Ví dụ 3.5.1 (sàng lọc Alzheimer).** 450 bệnh nhân có và 500 người không có Alzheimer (từ 65 tuổi trở lên): 436 dương tính thật, 5 dương tính giả, 14 âm tính giả, 495 âm tính thật. Độ nhạy $= 436/450 = 0{,}9689$; độ đặc hiệu $= 495/500 = 0{,}99$; $P(T \mid \bar{D}) = 5/500 = 0{,}01$; $P(\bar{T} \mid D) = 14/450 = 0{,}0311$. Giá trị dự báo khi đó phụ thuộc vào tỷ lệ hiện mắc $P(D)$ trong quần thể — không thể lấy từ mẫu nghiên cứu mà phải biết từ quần thể chung từ 65 tuổi trở lên:

$$PV^+ = \frac{0{,}9689 \times P(D)}{0{,}9689 \times P(D) + 0{,}01 \times (1 - P(D))}, \qquad PV^- = \frac{0{,}99 \times (1 - P(D))}{0{,}99 \times (1 - P(D)) + 0{,}0311 \times P(D)}$$

Với tỷ lệ hiện mắc thực tế, cả hai giá trị dự báo đều rất cao — test phân biệt tốt.

</template>
</Parallel>

| Test Result | Disease Present (D) | Disease Absent (D̄) | Total |
|---|---|---|---|
| Positive (T) | $a$ | $b$ | $a + b$ |
| Negative (T̄) | $c$ | $d$ | $c + d$ |
| Total | $a + c$ | $b + d$ | $n$ |

*Table 3.5.1 / Bảng 3.5.1 — Subjects cross-classified by disease status and screening test result.*

| Test Result | Alzheimer's Yes (D) | Alzheimer's No (D̄) | Total |
|---|---|---|---|
| Positive | 436 | 5 | 441 |
| Negative | 14 | 495 | 509 |
| Total | 450 | 500 | 950 |

*Example 3.5.1 / Ví dụ 3.5.1 — Alzheimer's screening test results.*

<BiHeading anchor="tom-tat" en="3.6 Summary" vi="3.6 Tóm tắt" />

<Parallel>
<template #en>

- Probability (0 to 1) measures likelihood: **classical** ($m/N$), **relative frequency** ($m/n$ as estimate), or **subjective** (degree of belief; Bayes uses **prior → posterior** updating).
- Kolmogorov's axioms: nonnegativity, total 1, additivity for mutually exclusive events.
- **Conditional** $P(A \mid B) = P(A \cap B)/P(B)$; **multiplication** $P(A \cap B) = P(A)P(B \mid A)$; **addition** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$; **independence** $P(A \cap B) = P(A)P(B)$ (not the same as mutually exclusive); **complement** $P(\bar{A}) = 1 - P(A)$; **marginal** $P(A_i) = \sum_j P(A_i \cap B_j)$.
- Screening: **sensitivity** $P(T \mid D)$, **specificity** $P(\bar{T} \mid \bar{D})$, and **Bayes** predictive values $P(D \mid T)$, $P(\bar{D} \mid \bar{T})$ — which additionally need the population **prevalence**.

</template>
<template #vi>

- Xác suất (0 đến 1) đo mức khả năng: **cổ điển** ($m/N$), **tần suất tương đối** ($m/n$ là ước lượng), hoặc **chủ quan** (mức tin tưởng; Bayes cập nhật **tiên nghiệm → hậu nghiệm**).
- Tiên đề Kolmogorov: không âm, tổng bằng 1, cộng tính cho biến cố xung khắc.
- **Có điều kiện** $P(A \mid B) = P(A \cap B)/P(B)$; **nhân** $P(A \cap B) = P(A)P(B \mid A)$; **cộng** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$; **độc lập** $P(A \cap B) = P(A)P(B)$ (khác với xung khắc); **bù** $P(\bar{A}) = 1 - P(A)$; **biên** $P(A_i) = \sum_j P(A_i \cap B_j)$.
- Sàng lọc: **độ nhạy** $P(T \mid D)$, **độ đặc hiệu** $P(\bar{T} \mid \bar{D})$, và giá trị dự báo **Bayes** $P(D \mid T)$, $P(\bar{D} \mid \bar{T})$ — cần thêm **tỷ lệ hiện mắc** quần thể.

</template>
</Parallel>
