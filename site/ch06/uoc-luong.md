---
title: "Chapter 6: Estimation"
description: "Chương 6: Ước lượng — khoảng tin cậy cho trung bình, hiệu hai trung bình, tỷ lệ, cỡ mẫu, phương sai và tỷ số phương sai"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân phối tỷ lệ và tóm tắt</span><span class=\"nav-en\">Proportions and Summary</span></span>"
  link: "/ch05/phan-phoi-ty-le-va-tom-tat"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiểm định giả thuyết</span><span class=\"nav-en\">Hypothesis Testing</span></span>"
  link: "/ch07/kiem-dinh-gia-thuyet"
---

<BiHeading :level="1" anchor="chuong-6" en="Chapter 6: Estimation" vi="Chương 6: Ước lượng" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

Estimation is one of the two general areas of statistical inference (the other is hypothesis testing, covered in Chapter 7). Statistics such as means and variances computed from samples serve as estimates of the corresponding population parameters, and this chapter introduces procedures that take sampling variability into account.

- 6.1 Introduction
- 6.2 Confidence interval for a population mean
- 6.3 The *t* distribution
- 6.4 Confidence interval for the difference between two population means
- 6.5 Confidence interval for a population proportion
- 6.6 Confidence interval for the difference between two population proportions
- 6.7 Determination of sample size for estimating means
- 6.8 Determination of sample size for estimating proportions
- 6.9 Confidence interval for the variance of a normally distributed population
- 6.10 Confidence interval for the ratio of the variances of two normally distributed populations
- 6.11 Summary

</template>
<template #vi>

Ước lượng (estimation) là một trong hai lĩnh vực tổng quát của suy luận thống kê (lĩnh vực còn lại là kiểm định giả thuyết, trình bày ở Chương 7). Các thống kê như số trung bình và phương sai tính từ mẫu đóng vai trò ước lượng cho các tham số (parameter) tương ứng của quần thể, và chương này giới thiệu các thủ tục tính đến biến thiên do chọn mẫu.

- 6.1 Giới thiệu
- 6.2 Khoảng tin cậy cho trung bình một quần thể
- 6.3 Phân phối *t*
- 6.4 Khoảng tin cậy cho hiệu hai trung bình quần thể
- 6.5 Khoảng tin cậy cho tỷ lệ một quần thể
- 6.6 Khoảng tin cậy cho hiệu hai tỷ lệ quần thể
- 6.7 Xác định cỡ mẫu để ước lượng số trung bình
- 6.8 Xác định cỡ mẫu để ước lượng tỷ lệ
- 6.9 Khoảng tin cậy cho phương sai của quần thể phân phối chuẩn
- 6.10 Khoảng tin cậy cho tỷ số phương sai của hai quần thể phân phối chuẩn
- 6.11 Tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand the importance and basic principles of estimation.
2. be able to calculate interval estimates for a variety of parameters.
3. be able to interpret a confidence interval from both a practical and a probabilistic viewpoint.
4. understand the basic properties and uses of the *t* distribution, the chi-square distribution, and the *F* distribution.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu tầm quan trọng và các nguyên tắc cơ bản của ước lượng.
2. tính được ước lượng khoảng cho nhiều tham số khác nhau.
3. diễn giải được khoảng tin cậy theo cả quan điểm thực tiễn lẫn quan điểm xác suất.
4. hiểu các tính chất cơ bản và cách dùng của phân phối *t*, phân phối khi bình phương (chi-square) và phân phối *F*.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu-6-1" en="6.1 Introduction" vi="6.1 Giới thiệu" />

<Parallel>
<template #en>

Statistical inference is the procedure by which we reach a conclusion about a population on the basis of the information contained in a sample drawn from that population. The process of estimation entails calculating, from the data of a sample, some statistic that is offered as an approximation of the corresponding population parameter.

A hospital administrator may sample patient records to estimate the mean age of patients admitted during a year; a physician may wish to estimate the proportion of patients who suffer side effects from a drug. Other parameters estimated in this chapter are the difference between two means, the difference between two proportions, the population variance, and the ratio of two variances. For each parameter we can compute two types of estimate: a point estimate and an interval estimate.

A **point estimate** is a single numerical value used to estimate the corresponding population parameter. An **interval estimate** consists of two numerical values defining a range of values that, with a specified degree of confidence, most likely includes the parameter being estimated.

</template>
<template #vi>

Suy luận thống kê (statistical inference) là thủ tục giúp ta đi đến kết luận về một quần thể (population) dựa trên thông tin chứa trong một mẫu (sample) rút từ quần thể đó. Quá trình ước lượng bao gồm việc tính toán, từ dữ liệu của mẫu, một thống kê nào đó được đưa ra như một giá trị xấp xỉ của tham số quần thể tương ứng.

Một giám đốc bệnh viện có thể khảo sát mẫu hồ sơ bệnh án để ước lượng tuổi trung bình của bệnh nhân nhập viện trong năm; một bác sĩ có thể muốn ước lượng tỷ lệ (proportion) bệnh nhân gặp tác dụng phụ của một thuốc. Các tham số khác được ước lượng trong chương này là hiệu hai số trung bình, hiệu hai tỷ lệ, phương sai quần thể và tỷ số hai phương sai. Với mỗi tham số, ta có thể tính hai loại ước lượng: ước lượng điểm và ước lượng khoảng.

**Ước lượng điểm** (point estimate) là một giá trị số duy nhất dùng để ước lượng tham số quần thể tương ứng. **Ước lượng khoảng** (interval estimate) gồm hai giá trị số xác định một khoảng giá trị mà, với một mức tin cậy (confidence) xác định, khả năng cao chứa tham số cần ước lượng.

</template>
</Parallel>

<Parallel>
<template #en>

The rule that tells us how to compute an estimate is called an **estimator** (usually presented as a formula, e.g. $\bar{x}$ is an estimator of the population mean $\mu$). An estimator $T$ of a parameter $\theta$ is **unbiased** if $E(T) = \theta$. The sample mean, the sample proportion, the difference between two sample means, and the difference between two sample proportions are each unbiased estimators of their corresponding parameters.

Researchers must also distinguish the **sampled population** (the population actually sampled) from the **target population** (the population about which one wishes to make an inference). Statistical procedures yield inferences about the sampled population; extending them to a different target population requires nonstatistical justification. The procedures in this book assume random samples; when convenience samples are used, generalizations rest on nonstatistical considerations.

</template>
<template #vi>

Quy tắc cho biết cách tính một ước lượng được gọi là **hàm ước lượng** (estimator) — thường trình bày dưới dạng công thức, ví dụ $\bar{x}$ là một hàm ước lượng của trung bình quần thể $\mu$. Một hàm ước lượng $T$ của tham số $\theta$ được gọi là **không chệch** (unbiased) nếu $E(T) = \theta$. Số trung bình mẫu, tỷ lệ mẫu, hiệu hai số trung bình mẫu và hiệu hai tỷ lệ mẫu đều là các ước lượng không chệch của các tham số tương ứng.

Người nghiên cứu cũng phải phân biệt **quần thể được chọn mẫu** (sampled population — quần thể thực sự được rút mẫu) với **quần thể đích** (target population — quần thể mà ta muốn đưa ra kết luận). Các thủ tục thống kê cho kết luận về quần thể được chọn mẫu; muốn mở rộng sang một quần thể đích khác cần lý lẽ ngoài thống kê. Các thủ tục trong sách giả định mẫu ngẫu nhiên; khi dùng mẫu thuận tiện (convenience sample), việc khái quát hóa dựa trên các cân nhắc ngoài thống kê.

</template>
</Parallel>

<BiHeading anchor="khoang-tin-cay-trung-binh-6-2" en="6.2 Confidence Interval for a Population Mean" vi="6.2 Khoảng tin cậy cho trung bình một quần thể" />

<Parallel>
<template #en>

Suppose researchers wish to estimate the mean $\mu$ of a normally distributed population with known variance. They draw a random sample of size $n$ and compute $\bar{x}$, but because of sampling chance $\bar{x}$ cannot be expected to equal $\mu$. It is far more meaningful to estimate $\mu$ by an interval built from the sampling distribution of $\bar{x}$: about 95 percent of all possible sample means fall within two standard errors of $\mu$, so about 95 percent of intervals of the form $\bar{x} \pm 2\sigma_{\bar{x}}$ contain $\mu$, where $\sigma_{\bar{x}} = \sigma / \sqrt{n}$.

These ideas are illustrated in <FigRef figs="6.2.1">Fig. 6.2.1</FigRef>: the sample means $\bar{x}_1$, $\bar{x}_2$ and $\bar{x}_3$ fall within $\mu \pm 2\sigma_{\bar{x}}$, so the intervals about them include $\mu$, while $\bar{x}_4$ and $\bar{x}_5$ do not.

</template>
<template #vi>

Giả sử người nghiên cứu muốn ước lượng số trung bình $\mu$ của một quần thể phân phối chuẩn với phương sai đã biết. Họ rút một mẫu ngẫu nhiên cỡ $n$ và tính $\bar{x}$, nhưng do ngẫu nhiên chọn mẫu nên không thể kỳ vọng $\bar{x}$ bằng đúng $\mu$. Sẽ ý nghĩa hơn nhiều nếu ước lượng $\mu$ bằng một khoảng dựa trên phân phối chọn mẫu của $\bar{x}$: khoảng 95% mọi số trung bình mẫu có thể rơi trong phạm vi hai sai số chuẩn quanh $\mu$, nên khoảng 95% các khoảng dạng $\bar{x} \pm 2\sigma_{\bar{x}}$ chứa $\mu$, trong đó $\sigma_{\bar{x}} = \sigma / \sqrt{n}$.

Các ý này được minh họa trong <FigRef figs="6.2.1">Hình 6.2.1</FigRef>: các số trung bình mẫu $\bar{x}_1$, $\bar{x}_2$ và $\bar{x}_3$ nằm trong khoảng $\mu \pm 2\sigma_{\bar{x}}$ nên các khoảng dựng quanh chúng chứa $\mu$, trong khi $\bar{x}_4$ và $\bar{x}_5$ thì không.

</template>
</Parallel>

<figure id="fig-6-2-1" data-figs="6.2.1">
  <img src="/figs/ch06/fig-6-2-1.png" alt="Fig. 6.2.1 The 95 percent confidence interval for μ" />
  <figcaption><strong>Fig. 6.2.1</strong> The 95 percent confidence interval for $\mu$.<br><strong>Hình 6.2.1</strong> Khoảng tin cậy 95% cho $\mu$.</figcaption>
</figure>

<Parallel>
<template #en>

An interval estimate has the general form

$$ \text{estimator} \pm (\text{reliability coefficient}) \times (\text{standard error of the estimator}) \tag{6.2.1} $$

When sampling is from a normal distribution with known standard deviation, the $100(1-\alpha)$ percent confidence interval for $\mu$ is

$$ \bar{x} \pm z_{(1-\alpha/2)}\sigma_{\bar{x}} \tag{6.2.2} $$

where $z_{(1-\alpha/2)}$ leaves $(1-\alpha/2)$ of the area to its left under the standard normal curve. **Probabilistic interpretation:** in repeated sampling, $100(1-\alpha)$ percent of all such intervals will include $\mu$. **Practical interpretation:** we are $100(1-\alpha)$ percent confident that the single computed interval contains $\mu$. The most used confidence coefficients are .90, .95, and .99, with reliability factors 1.645, 1.96, and 2.58. The product of the reliability factor and the standard error is called the **precision** (or margin of error) of the estimate.

</template>
<template #vi>

Một ước lượng khoảng có dạng tổng quát

$$ \text{hàm ước lượng} \pm (\text{hệ số tin cậy}) \times (\text{sai số chuẩn của hàm ước lượng}) \tag{6.2.1} $$

Khi chọn mẫu từ phân phối chuẩn với độ lệch chuẩn đã biết, khoảng tin cậy $100(1-\alpha)$% cho $\mu$ là

$$ \bar{x} \pm z_{(1-\alpha/2)}\sigma_{\bar{x}} \tag{6.2.2} $$

trong đó $z_{(1-\alpha/2)}$ là giá trị mà phía trái nó chiếm $(1-\alpha/2)$ diện tích dưới đường cong chuẩn tắc. **Diễn giải xác suất:** khi lặp lại chọn mẫu, $100(1-\alpha)$% mọi khoảng như vậy sẽ chứa $\mu$. **Diễn giải thực tiễn:** ta tin cậy $100(1-\alpha)$% rằng khoảng duy nhất tính được chứa $\mu$. Các mức tin cậy hay dùng nhất là .90, .95 và .99 với các hệ số tin cậy (reliability coefficient) tương ứng là 1.645, 1.96 và 2.58. Tích của hệ số tin cậy với sai số chuẩn được gọi là **độ chính xác** (precision, hay biên sai số — margin of error) của ước lượng.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.2.1.** A sample of 10 individuals has mean enzyme level $\bar{x} = 22$; the variable is approximately normal with variance 45 ($\sigma = 6.708$). The standard error is $\sigma_{\bar{x}} = 6.708/\sqrt{10} = 2.121$, so an approximate 95% interval is $22 \pm 2(2.121)$, i.e. **17.76 to 26.24**.

**Example 6.2.2.** For muscle strength, $n = 15$, $\bar{x} = 84.3$, $\sigma^2 = 144$. With $z = 2.58$ and standard error $12/\sqrt{15} = 3.0984$, the 99% interval is $84.3 \pm 2.58(3.0984)$, i.e. **76.3 to 92.3**.

**Example 6.2.3.** For lateness at appointments, $n = 35$, $\bar{x} = 17.2$ minutes, $\sigma = 8$ (nonnormal population, but $n > 30$ so the central limit theorem applies). With $z = 1.645$ and standard error $8/\sqrt{35} = 1.3522$, the 90% interval is $17.2 \pm 1.645(1.3522)$, i.e. **14.98 to 19.42**.

</template>
<template #vi>

**Ví dụ 6.2.1.** Một mẫu 10 người có mức enzyme trung bình $\bar{x} = 22$; biến này xấp xỉ chuẩn với phương sai 45 ($\sigma = 6{,}708$). Sai số chuẩn là $\sigma_{\bar{x}} = 6{,}708/\sqrt{10} = 2{,}121$, nên khoảng xấp xỉ 95% là $22 \pm 2(2{,}121)$, tức **17,76 đến 26,24**.

**Ví dụ 6.2.2.** Với sức mạnh cơ, $n = 15$, $\bar{x} = 84{,}3$, $\sigma^2 = 144$. Với $z = 2{,}58$ và sai số chuẩn $12/\sqrt{15} = 3{,}0984$, khoảng 99% là $84{,}3 \pm 2{,}58(3{,}0984)$, tức **76,3 đến 92,3**.

**Ví dụ 6.2.3.** Với thời gian trễ hẹn, $n = 35$, $\bar{x} = 17{,}2$ phút, $\sigma = 8$ (quần thể không chuẩn, nhưng $n > 30$ nên áp dụng được định lý giới hạn trung tâm). Với $z = 1{,}645$ và sai số chuẩn $8/\sqrt{35} = 1{,}3522$, khoảng 90% là $17{,}2 \pm 1{,}645(1{,}3522)$, tức **14,98 đến 19,42**.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

When $n$ is large enough for the central limit theorem, an unknown population variance may be replaced by the sample variance $s^2$. **Example 6.2.4** uses MINITAB on 35 gastric-tissue enzyme values (assumed $\sigma = .6$): $\bar{x} = .718$, standard error $.6/\sqrt{35} = .101$, giving the 95% interval **.519 to .917**. The MINITAB dialog-box steps for this one-sample *z* interval are described in the text (they appear as a software screenshot with no extractable figure image, so no figure is shown here).

Robust alternatives to the mean exist when outliers are present: the sample median (usable for a confidence interval for the population median) and the trimmed mean — order the data, discard the smallest and largest $100\alpha$ percent (recommended $\alpha$ between .1 and .2), and average the rest. The median is a 50% trimmed mean.

</template>
<template #vi>

Khi $n$ đủ lớn để áp dụng định lý giới hạn trung tâm, phương sai quần thể chưa biết có thể thay bằng phương sai mẫu $s^2$. **Ví dụ 6.2.4** dùng MINITAB trên 35 giá trị enzyme mô dạ dày (giả định $\sigma = 0{,}6$): $\bar{x} = 0{,}718$, sai số chuẩn $0{,}6/\sqrt{35} = 0{,}101$, cho khoảng 95% là **0,519 đến 0,917**. Các bước hộp thoại MINITAB cho khoảng *z* một mẫu này được mô tả bằng chữ trong sách (ảnh chụp màn hình phần mềm, không trích xuất được hình, nên ở đây không có hình minh họa).

Khi có giá trị ngoại lai (outlier), có các lựa chọn bền (robust) thay cho số trung bình: trung vị mẫu (có thể dùng cho khoảng tin cậy của trung vị quần thể) và số trung bình cắt tỉa (trimmed mean) — sắp xếp dữ liệu, loại bỏ $100\alpha$% giá trị nhỏ nhất và lớn nhất ($\alpha$ nên từ .1 đến .2), rồi lấy trung bình phần còn lại. Trung vị chính là số trung bình cắt tỉa 50%.

</template>
</Parallel>

<BiHeading anchor="phan-phoi-t-6-3" en="6.3 The t Distribution" vi="6.3 Phân phối t" />

<Parallel>
<template #en>

When the population variance is unknown — the usual case — the statistic $(\bar{x} - \mu)/(\sigma/\sqrt{n})$ cannot be used. Replacing $\sigma$ by the sample standard deviation $s$ gives the **t-transformation**

$$ t = \frac{\bar{x} - \mu}{s/\sqrt{n}} \tag{6.3.1} $$

which follows Student's *t* distribution (Gosset, writing as "Student"). A strictly valid use of *t* requires sampling from a normal population, though moderate departures (at least a mound-shaped distribution) are tolerated in practice.

Properties of the *t* distribution: mean 0; symmetric about the mean; variance $df/(df-2)$ for $df > 2$ (approaching 1 as $n$ grows); $t$ ranges from $-\infty$ to $+\infty$; it is a family of distributions indexed by degrees of freedom $df = n - 1$ (<FigRef figs="6.3.1">Fig. 6.3.1</FigRef>); compared with the normal it is less peaked with thicker tails (<FigRef figs="6.3.2">Fig. 6.3.2</FigRef>); and it approaches the normal distribution as $n - 1 \to \infty$.

</template>
<template #vi>

Khi phương sai quần thể chưa biết — trường hợp thường gặp — thống kê $(\bar{x} - \mu)/(\sigma/\sqrt{n})$ không dùng được. Thay $\sigma$ bằng độ lệch chuẩn mẫu $s$ ta được **phép biến đổi *t***

$$ t = \frac{\bar{x} - \mu}{s/\sqrt{n}} \tag{6.3.1} $$

tuân theo phân phối *t* Student (Gosset, ký bút danh "Student"). Dùng *t* chặt chẽ đúng đòi hỏi mẫu rút từ quần thể chuẩn, nhưng thực tế chấp nhận được sai lệch vừa phải (ít nhất phân phối quần thể có dạng gò — mound-shaped).

Các tính chất của phân phối *t*: trung bình bằng 0; đối xứng quanh trung bình; phương sai $df/(df-2)$ với $df > 2$ (tiến về 1 khi $n$ lớn); $t$ chạy từ $-\infty$ đến $+\infty$; nó là một họ phân phối được đánh chỉ số theo bậc tự do (degrees of freedom) $df = n - 1$ (<FigRef figs="6.3.1">Hình 6.3.1</FigRef>); so với phân phối chuẩn thì nó ít nhọn ở giữa và đuôi dày hơn (<FigRef figs="6.3.2">Hình 6.3.2</FigRef>); và nó tiến về phân phối chuẩn khi $n - 1 \to \infty$.

</template>
</Parallel>

<figure id="fig-6-3-1" data-figs="6.3.1">
  <img src="/figs/ch06/fig-6-3-1.png" alt="Fig. 6.3.1 The t distribution for different degrees-of-freedom values" />
  <figcaption><strong>Fig. 6.3.1</strong> The *t* distribution for different degrees-of-freedom values.<br><strong>Hình 6.3.1</strong> Phân phối *t* với các giá trị bậc tự do khác nhau.</figcaption>
</figure>

<figure id="fig-6-3-2" data-figs="6.3.2">
  <img src="/figs/ch06/fig-6-3-2.png" alt="Fig. 6.3.2 Comparison of normal distribution and t distribution" />
  <figcaption><strong>Fig. 6.3.2</strong> Comparison of normal distribution and *t* distribution.<br><strong>Hình 6.3.2</strong> So sánh phân phối chuẩn và phân phối *t*.</figcaption>
</figure>

<Parallel>
<template #en>

When sampling is from a normal distribution with unknown $\sigma$, the $100(1-\alpha)$ percent confidence interval for $\mu$ is

$$ \bar{x} \pm t_{(1-\alpha/2)} s/\sqrt{n} \tag{6.3.2} $$

where the reliability coefficient comes from the *t* table (Appendix Table E) with $n - 1$ degrees of freedom. <FigRef figs="6.3.3">Fig. 6.3.3</FigRef> gives a flowchart for deciding whether the reliability factor should be $z$ or $t$ (with a nonparametric procedure, Chapter 13, when neither applies).

</template>
<template #vi>

Khi chọn mẫu từ phân phối chuẩn với $\sigma$ chưa biết, khoảng tin cậy $100(1-\alpha)$% cho $\mu$ là

$$ \bar{x} \pm t_{(1-\alpha/2)} s/\sqrt{n} \tag{6.3.2} $$

trong đó hệ số tin cậy tra từ bảng phân phối *t* (Bảng E phụ lục) với $n - 1$ bậc tự do. <FigRef figs="6.3.3">Hình 6.3.3</FigRef> là lưu đồ giúp quyết định nhanh hệ số tin cậy nên là $z$ hay $t$ (dùng thủ tục phi tham số, Chương 13, khi cả hai đều không phù hợp).

</template>
</Parallel>

<figure id="fig-6-3-3" data-figs="6.3.3">
  <img src="/figs/ch06/fig-6-3-3.png" alt="Fig. 6.3.3 Flowchart for use in deciding between z and t" />
  <figcaption><strong>Fig. 6.3.3</strong> Flowchart for use in deciding between *z* and *t* when making inferences about population means. (*Use a nonparametric procedure. See Chapter 13.)<br><strong>Hình 6.3.3</strong> Lưu đồ quyết định dùng *z* hay *t* khi suy luận về trung bình quần thể. (*Dùng thủ tục phi tham số. Xem Chương 13.)</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.3.1.** Maffulli et al. measured isometric gastrocsoleus strength after Achilles-tendon repair: $n = 19$, $\bar{x} = 250.8$ newtons, $s = 130.9$. The standard error is $130.9/\sqrt{19} = 30.0305$; with $df = 18$, $t_{.975} = 2.1009$. The 95% interval is $250.8 \pm 2.1009(30.0305)$, i.e. **187.7 to 313.9** newtons.

</template>
<template #vi>

**Ví dụ 6.3.1.** Maffulli và cộng sự đo sức mạnh đẳng trường (isometric) cơ bụng chân–cá soleus sau mổ gân Achilles: $n = 19$, $\bar{x} = 250{,}8$ newton, $s = 130{,}9$. Sai số chuẩn là $130{,}9/\sqrt{19} = 30{,}0305$; với $df = 18$, $t_{0{,}975} = 2{,}1009$. Khoảng 95% là $250{,}8 \pm 2{,}1009(30{,}0305)$, tức **187,7 đến 313,9** newton.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="hieu-hai-trung-binh-6-4" en="6.4 Confidence Interval for the Difference Between Two Population Means" vi="6.4 Khoảng tin cậy cho hiệu hai trung bình quần thể" />

<Parallel>
<template #en>

From two independent samples, $\bar{x}_1 - \bar{x}_2$ unbiasedly estimates $\mu_1 - \mu_2$. If the constructed interval excludes zero, it is evidence that the two population means differ; if it includes zero, the means may be equal. When the population variances are known, the $100(1-\alpha)$ percent interval is

$$ (\bar{x}_1 - \bar{x}_2) \pm z_{(1-\alpha/2)} \sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2} \tag{6.4.1} $$

with the same form usable for large samples from nonnormal populations (central limit theorem), substituting $s_1^2$, $s_2^2$ when the population variances are unknown.

</template>
<template #vi>

Từ hai mẫu độc lập, $\bar{x}_1 - \bar{x}_2$ ước lượng không chệch cho $\mu_1 - \mu_2$. Nếu khoảng dựng được không chứa số 0, đó là bằng chứng hai trung bình quần thể khác nhau; nếu chứa 0, hai trung bình có thể bằng nhau. Khi các phương sai quần thể đã biết, khoảng $100(1-\alpha)$% là

$$ (\bar{x}_1 - \bar{x}_2) \pm z_{(1-\alpha/2)} \sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2} \tag{6.4.1} $$

dạng này vẫn dùng được cho mẫu lớn từ quần thể không chuẩn (nhờ định lý giới hạn trung tâm), thay $\sigma_1^2$, $\sigma_2^2$ bằng $s_1^2$, $s_2^2$ khi phương sai quần thể chưa biết.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.4.1 (variances known).** Serum uric acid: Down's syndrome group $n_1 = 12$, $\bar{x}_1 = 4.5$; normal group $n_2 = 15$, $\bar{x}_2 = 3.4$ (mg/100 ml); $\sigma_1^2 = 1$, $\sigma_2^2 = 1.5$. Point estimate $1.1$; standard error $\sqrt{1/12 + 1.5/15} = .4282$; 95% interval $1.1 \pm 1.96(.4282)$, i.e. **.26 to 1.94** — zero excluded, so the means differ.

**Example 6.4.2 (large samples, variances unknown).** Smoking cessation program: completers $n_1 = 328$, $\bar{x}_1 = 4.3$, $s_1 = 5.22$; noncompleters $n_2 = 64$, $\bar{x}_2 = 13$, $s_2 = 8.97$. Difference $-8.7$; estimated standard error $1.1576$; with $z = 2.58$ the 99% interval is $-8.7 \pm 2.58(1.1576)$, i.e. **$-11.7$ to $-5.7$**: completers smoke 5.7 to 11.7 cigarettes per day fewer.

</template>
<template #vi>

**Ví dụ 6.4.1 (phương sai đã biết).** Acid uric huyết thanh: nhóm Down $n_1 = 12$, $\bar{x}_1 = 4{,}5$; nhóm bình thường $n_2 = 15$, $\bar{x}_2 = 3{,}4$ (mg/100 ml); $\sigma_1^2 = 1$, $\sigma_2^2 = 1{,}5$. Ước lượng điểm $1{,}1$; sai số chuẩn $\sqrt{1/12 + 1{,}5/15} = 0{,}4282$; khoảng 95% là $1{,}1 \pm 1{,}96(0{,}4282)$, tức **0,26 đến 1,94** — không chứa 0 nên hai trung bình khác nhau.

**Ví dụ 6.4.2 (mẫu lớn, phương sai chưa biết).** Chương trình cai thuốc lá: nhóm hoàn thành $n_1 = 328$, $\bar{x}_1 = 4{,}3$, $s_1 = 5{,}22$; nhóm bỏ dở $n_2 = 64$, $\bar{x}_2 = 13$, $s_2 = 8{,}97$. Hiệu $-8{,}7$; sai số chuẩn ước lượng $1{,}1576$; với $z = 2{,}58$, khoảng 99% là $-8{,}7 \pm 2{,}58(1{,}1576)$, tức **$-11{,}7$ đến $-5{,}7$**: nhóm hoàn thành hút ít hơn mỗi ngày từ 5,7 đến 11,7 điếu.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

When both populations are normal with **equal** (but unknown) variances, pool them:

$$ s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2} \tag{6.4.2} $$

$$ s_{(\bar{x}_1-\bar{x}_2)} = \sqrt{s_p^2/n_1 + s_p^2/n_2} \tag{6.4.3} $$

$$ (\bar{x}_1 - \bar{x}_2) \pm t_{(1-\alpha/2)}\, s_{(\bar{x}_1-\bar{x}_2)} \tag{6.4.4} $$

with $n_1 + n_2 - 2$ degrees of freedom. **Example 6.4.3** (Granholm et al., inpatient days: schizophrenia $n_1 = 18$, $\bar{x}_1 = 4.7$, $s_1 = 9.3$; bipolar $n_2 = 10$, $\bar{x}_2 = 8.8$, $s_2 = 11.5$): $s_p^2 = 102.33$, standard error $3.99$, $t = 2.0555$ ($df = 26$), giving $-4.1 \pm 2.0555(3.99)$, i.e. **$-12.3$ to $4.10$** — zero included, so the means may be equal.

When the variances are **not equal**, use the $t'$ statistic (Cochran–Cox/Satterthwaite-type reliability factor, Expression 6.4.5–6.4.6). **Example 6.4.4** reworks the same data ($t_1 = 2.1098$ with 9 df, $t_2 = 2.2622$ with 17 df); the resulting 95% interval again includes zero, so the means may be equal. <FigRef figs="6.4.1">Fig. 6.4.1</FigRef> summarizes when the reliability factor should be $z$, $t$, or $t'$.

</template>
<template #vi>

Khi cả hai quần thể đều chuẩn với phương sai **bằng nhau** (nhưng chưa biết), gộp chúng lại:

$$ s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2} \tag{6.4.2} $$

$$ s_{(\bar{x}_1-\bar{x}_2)} = \sqrt{s_p^2/n_1 + s_p^2/n_2} \tag{6.4.3} $$

$$ (\bar{x}_1 - \bar{x}_2) \pm t_{(1-\alpha/2)}\, s_{(\bar{x}_1-\bar{x}_2)} \tag{6.4.4} $$

với $n_1 + n_2 - 2$ bậc tự do. **Ví dụ 6.4.3** (Granholm và cộng sự, số ngày điều trị nội trú: tâm thần phân liệt $n_1 = 18$, $\bar{x}_1 = 4{,}7$, $s_1 = 9{,}3$; lưỡng cực $n_2 = 10$, $\bar{x}_2 = 8{,}8$, $s_2 = 11{,}5$): $s_p^2 = 102{,}33$, sai số chuẩn $3{,}99$, $t = 2{,}0555$ ($df = 26$), cho $-4{,}1 \pm 2{,}0555(3{,}99)$, tức **$-12{,}3$ đến $4{,}10$** — chứa 0 nên hai trung bình có thể bằng nhau.

Khi các phương sai **không bằng nhau**, dùng thống kê $t'$ (hệ số tin cậy kiểu Cochran–Cox/Satterthwaite, công thức 6.4.5–6.4.6). **Ví dụ 6.4.4** làm lại cùng dữ liệu ($t_1 = 2{,}1098$ với 9 df, $t_2 = 2{,}2622$ với 17 df); khoảng 95% thu được vẫn chứa 0, nên hai trung bình có thể bằng nhau. <FigRef figs="6.4.1">Hình 6.4.1</FigRef> tóm tắt khi nào hệ số tin cậy nên là $z$, $t$ hay $t'$.

</template>
</Parallel>

<figure id="fig-6-4-1" data-figs="6.4.1">
  <img src="/figs/ch06/fig-6-4-1.png" alt="Fig. 6.4.1 Flowchart for deciding whether the reliability factor should be z, t, or t-prime" />
  <figcaption><strong>Fig. 6.4.1</strong> Flowchart for use in deciding whether the reliability factor should be $z$, $t$, or $t'$ when making inferences about the difference between two population means. (*Use a nonparametric procedure. See Chapter 13.)<br><strong>Hình 6.4.1</strong> Lưu đồ quyết định hệ số tin cậy nên là $z$, $t$ hay $t'$ khi suy luận về hiệu hai trung bình quần thể. (*Dùng thủ tục phi tham số. Xem Chương 13.)</figcaption>
</figure>

<BiHeading anchor="ty-le-mot-quan-the-6-5" en="6.5 Confidence Interval for a Population Proportion" vi="6.5 Khoảng tin cậy cho tỷ lệ một quần thể" />

<Parallel>
<template #en>

The point estimator of a population proportion $p$ is the sample proportion $\hat{p} = x/n$. For large samples the sampling distribution of $\hat{p}$ is approximately normal, giving

$$ \hat{p} \pm z_{(1-\alpha/2)} \sqrt{\hat{p}(1-\hat{p})/n} \tag{6.5.1} $$

</template>
<template #vi>

Hàm ước lượng điểm của tỷ lệ quần thể $p$ là tỷ lệ mẫu $\hat{p} = x/n$. Với mẫu lớn, phân phối chọn mẫu của $\hat{p}$ xấp xỉ chuẩn, cho

$$ \hat{p} \pm z_{(1-\alpha/2)} \sqrt{\hat{p}(1-\hat{p})/n} \tag{6.5.1} $$

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.5.1.** Pew survey: 18% of $n = 1220$ adult Internet users searched for experimental treatments ($\hat{p} = .18$). Estimated standard error $\sqrt{.18(.82)/1220} = .0110$; with $z = 1.96$ the 95% interval is $.18 \pm 1.96(.0110)$, i.e. **.158 to .202** (15.8% to 20.2%).

</template>
<template #vi>

**Ví dụ 6.5.1.** Khảo sát Pew: 18% trong $n = 1220$ người dùng Internet trưởng thành tìm kiếm thông tin về phương pháp điều trị thử nghiệm ($\hat{p} = 0{,}18$). Sai số chuẩn ước lượng $\sqrt{0{,}18(0{,}82)/1220} = 0{,}0110$; với $z = 1{,}96$, khoảng 95% là $0{,}18 \pm 1{,}96(0{,}0110)$, tức **0,158 đến 0,202** (15,8% đến 20,2%).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="hieu-hai-ty-le-6-6" en="6.6 Confidence Interval for the Difference Between Two Population Proportions" vi="6.6 Khoảng tin cậy cho hiệu hai tỷ lệ quần thể" />

<Parallel>
<template #en>

For two independent samples the $100(1-\alpha)$ percent interval for $p_1 - p_2$ is

$$ (\hat{p}_1 - \hat{p}_2) \pm z_{(1-\alpha/2)} \sqrt{\hat{p}_1(1-\hat{p}_1)/n_1 + \hat{p}_2(1-\hat{p}_2)/n_2} \tag{6.6.1} $$

</template>
<template #vi>

Với hai mẫu độc lập, khoảng $100(1-\alpha)$% cho $p_1 - p_2$ là

$$ (\hat{p}_1 - \hat{p}_2) \pm z_{(1-\alpha/2)} \sqrt{\hat{p}_1(1-\hat{p}_1)/n_1 + \hat{p}_2(1-\hat{p}_2)/n_2} \tag{6.6.1} $$

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.6.1.** Connor et al.: 31 of 68 females ($\hat{p}_F = .4559$) and 53 of 255 males ($\hat{p}_M = .2078$) reported sexual abuse. Difference $.2481$; estimated standard error $.0655$; with $z = 2.58$ the 99% interval is $.2481 \pm 2.58(.0655)$, i.e. **.0791 to .4171** — zero excluded, so the proportions differ.

</template>
<template #vi>

**Ví dụ 6.6.1.** Connor và cộng sự: 31 trong 68 nữ ($\hat{p}_F = 0{,}4559$) và 53 trong 255 nam ($\hat{p}_M = 0{,}2078$) báo cáo bị lạm dụng tình dục. Hiệu $0{,}2481$; sai số chuẩn ước lượng $0{,}0655$; với $z = 2{,}58$, khoảng 99% là $0{,}2481 \pm 2{,}58(0{,}0655)$, tức **0,0791 đến 0,4171** — không chứa 0 nên hai tỷ lệ khác nhau.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="co-mau-trung-binh-6-7" en="6.7 Determination of Sample Size for Estimating Means" vi="6.7 Xác định cỡ mẫu để ước lượng số trung bình" />

<Parallel>
<template #en>

Before data are collected, the statistician needs three items: the desired width of the interval (margin of error $d$), the confidence level, and the population variance (from experience or a pilot sample). With $d = z\sigma/\sqrt{n}$,

$$ n = \frac{z^2\sigma^2}{d^2} \tag{6.7.3} $$

(ignoring the finite population correction for large populations). Always round the computed $n$ **up**.

</template>
<template #vi>

Trước khi thu thập dữ liệu, nhà thống kê cần ba thông tin: độ rộng mong muốn của khoảng (biên sai số $d$), mức tin cậy, và phương sai quần thể (từ kinh nghiệm hoặc mẫu thí điểm). Với $d = z\sigma/\sqrt{n}$,

$$ n = \frac{z^2\sigma^2}{d^2} \tag{6.7.3} $$

(bỏ qua hiệu chỉnh quần thể hữu hạn khi quần thể lớn). Luôn làm tròn $n$ tính được **lên**.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.7.1.** A nutritionist wants the mean daily protein intake of teenage girls within $d = 5$ grams, with 95% confidence ($z = 1.96$), and prior experience suggests $\sigma = 20$ grams. Then $n = (1.96^2 \cdot 20^2)/5^2 = 61.47$, so take **$n = 62$**.

</template>
<template #vi>

**Ví dụ 6.7.1.** Một chuyên gia dinh dưỡng muốn ước lượng lượng đạm trung bình hằng ngày của nữ tuổi teen trong phạm vi $d = 5$ gam, với độ tin cậy 95% ($z = 1{,}96$), và kinh nghiệm trước đây cho thấy $\sigma = 20$ gam. Khi đó $n = (1{,}96^2 \cdot 20^2)/5^2 = 61{,}47$, nên lấy **$n = 62$**.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="co-mau-ty-le-6-8" en="6.8 Determination of Sample Size for Estimating Proportions" vi="6.8 Xác định cỡ mẫu để ước lượng tỷ lệ" />

<Parallel>
<template #en>

Analogously, with margin of error $d = z\sqrt{p(1-p)/n}$,

$$ n = \frac{z^2 p(1-p)}{d^2} \tag{6.8.1} $$

using an anticipated value of $p$ (or a pilot estimate); if none is available, use $p = .5$, which gives the largest (safest) sample size.

</template>
<template #vi>

Tương tự, với biên sai số $d = z\sqrt{p(1-p)/n}$,

$$ n = \frac{z^2 p(1-p)}{d^2} \tag{6.8.1} $$

dùng giá trị $p$ dự kiến (hoặc ước lượng từ mẫu thí điểm); nếu không có, dùng $p = 0{,}5$ vì cho cỡ mẫu lớn nhất (an toàn nhất).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.8.1.** To estimate the proportion of medically indigent families (believed $\le .35$) with a 95% interval of half-width $d = .05$: $n = (1.96^2 \cdot .35 \cdot .65)/.05^2 = 349.6$, so select **$n = 350$** families.

</template>
<template #vi>

**Ví dụ 6.8.1.** Để ước lượng tỷ lệ hộ gia đình nghèo y tế (cho rằng $\le 0{,}35$) với khoảng 95% có nửa độ rộng $d = 0{,}05$: $n = (1{,}96^2 \cdot 0{,}35 \cdot 0{,}65)/0{,}05^2 = 349{,}6$, nên chọn **$n = 350$** hộ.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="phuong-sai-6-9" en="6.9 Confidence Interval for the Variance of a Normally Distributed Population" vi="6.9 Khoảng tin cậy cho phương sai của quần thể phân phối chuẩn" />

<Parallel>
<template #en>

The sample variance $s^2 = \sum(x_i - \bar{x})^2/(n-1)$ is an unbiased estimator of $\sigma^2$ (illustrated in the text by enumerating all samples of size 2 from $\{6, 8, 10, 12, 14\}$). Interval estimation uses the chi-square distribution: with $df = n - 1$,

$$ \frac{(n-1)s^2}{\chi^2_{1-\alpha/2}} < \sigma^2 < \frac{(n-1)s^2}{\chi^2_{\alpha/2}} \tag{6.9.1} $$

where the percentiles come from Appendix Table F. <FigRef figs="6.9.1">Fig. 6.9.1</FigRef> shows chi-square distributions for several degrees of freedom $k$. Two cautions: normality of the parent population is crucial, and the interval is **not** symmetric about $s^2$ because the chi-square distribution is skewed — taking square roots gives the corresponding interval for $\sigma$.

</template>
<template #vi>

Phương sai mẫu $s^2 = \sum(x_i - \bar{x})^2/(n-1)$ là ước lượng không chệch của $\sigma^2$ (sách minh họa bằng cách liệt kê mọi mẫu cỡ 2 từ $\{6, 8, 10, 12, 14\}$). Ước lượng khoảng dùng phân phối khi bình phương (chi-square): với $df = n - 1$,

$$ \frac{(n-1)s^2}{\chi^2_{1-\alpha/2}} < \sigma^2 < \frac{(n-1)s^2}{\chi^2_{\alpha/2}} \tag{6.9.1} $$

trong đó các phân vị tra từ Bảng F phụ lục. <FigRef figs="6.9.1">Hình 6.9.1</FigRef> vẽ các phân phối khi bình phương với nhiều bậc tự do $k$ khác nhau. Hai lưu ý: giả định quần thể chuẩn là then chốt, và khoảng này **không** đối xứng quanh $s^2$ vì phân phối khi bình phương lệch — lấy căn bậc hai sẽ được khoảng tương ứng cho $\sigma$.

</template>
</Parallel>

<figure id="fig-6-9-1" data-figs="6.9.1">
  <img src="/figs/ch06/fig-6-9-1.png" alt="Fig. 6.9.1 Chi-square distributions for several values of degrees of freedom" />
  <figcaption><strong>Fig. 6.9.1</strong> Chi-square distributions for several values of degrees of freedom $k$.<br><strong>Hình 6.9.1</strong> Các phân phối khi bình phương với nhiều giá trị bậc tự do $k$.</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.9.1.** Hummel et al.: IAA levels of 7 subjects on a gluten-free diet give $s^2 = 39.763$ ($df = 6$). With $\chi^2_{.975} = 14.449$ and $\chi^2_{.025} = 1.237$, the 95% interval for $\sigma^2$ is $[6(39.763)/14.449,\; 6(39.763)/1.237]$, i.e. **16.51 to 192.87**.

</template>
<template #vi>

**Ví dụ 6.9.1.** Hummel và cộng sự: mức IAA của 7 người ăn kiêng không gluten cho $s^2 = 39{,}763$ ($df = 6$). Với $\chi^2_{0{,}975} = 14{,}449$ và $\chi^2_{0{,}025} = 1{,}237$, khoảng 95% cho $\sigma^2$ là $[6(39{,}763)/14{,}449;\; 6(39{,}763)/1{,}237]$, tức **16,51 đến 192,87**.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="ty-so-phuong-sai-6-10" en="6.10 Confidence Interval for the Ratio of the Variances of Two Normally Distributed Populations" vi="6.10 Khoảng tin cậy cho tỷ số phương sai của hai quần thể phân phối chuẩn" />

<Parallel>
<template #en>

To compare two variances, estimate their ratio $\sigma_1^2/\sigma_2^2$ (if the variances are equal, the ratio is 1). The sampling distribution of $(s_1^2/\sigma_1^2)/(s_2^2/\sigma_2^2)$ is the **F distribution** with numerator and denominator degrees of freedom, shown for several combinations in <FigRef figs="6.10.1">Fig. 6.10.1</FigRef>. If the confidence interval for the ratio includes 1, the two population variances may be equal. This underlies the $F$-max (Hartley) variance-ratio test of equal variances, an assumption required by many procedures in later chapters.

The $100(1-\alpha)$ percent interval (Expression 6.10.1) is

$$ \frac{s_1^2/s_2^2}{F_{1-\alpha/2}} < \frac{\sigma_1^2}{\sigma_2^2} < \frac{s_1^2}{s_2^2}\, F_{1-\alpha/2} \tag{6.10.1} $$

with the two $F$ percentiles taken at the appropriate $(n_1 - 1,\; n_2 - 1)$ degrees of freedom. Lower-tail $F$ values are obtained from the reciprocal relationship $F_{1-\alpha/2} = 1/F'_{\alpha/2}$ with numerator and denominator degrees of freedom interchanged.

</template>
<template #vi>

Để so sánh hai phương sai, ta ước lượng tỷ số $\sigma_1^2/\sigma_2^2$ (nếu hai phương sai bằng nhau thì tỷ số bằng 1). Phân phối chọn mẫu của $(s_1^2/\sigma_1^2)/(s_2^2/\sigma_2^2)$ là phân phối **F** với bậc tự do tử số và mẫu số, vẽ cho một số tổ hợp trong <FigRef figs="6.10.1">Hình 6.10.1</FigRef>. Nếu khoảng tin cậy cho tỷ số chứa 1, hai phương sai quần thể có thể bằng nhau. Đây là cơ sở của kiểm định tỷ số phương sai $F$-max (Hartley) về sự bằng nhau của các phương sai — giả định cần cho nhiều thủ tục ở các chương sau.

Khoảng $100(1-\alpha)$% (công thức 6.10.1) là

$$ \frac{s_1^2/s_2^2}{F_{1-\alpha/2}} < \frac{\sigma_1^2}{\sigma_2^2} < \frac{s_1^2}{s_2^2}\, F_{1-\alpha/2} \tag{6.10.1} $$

với hai phân vị $F$ tra theo bậc tự do $(n_1 - 1;\; n_2 - 1)$ tương ứng. Phân vị $F$ đuôi dưới lấy qua quan hệ nghịch đảo $F_{1-\alpha/2} = 1/F'_{\alpha/2}$ sau khi hoán đổi bậc tự do tử và mẫu.

</template>
</Parallel>

<figure id="fig-6-10-1" data-figs="6.10.1">
  <img src="/figs/ch06/fig-6-10-1.png" alt="Fig. 6.10.1 The F distribution for various degrees of freedom" />
  <figcaption><strong>Fig. 6.10.1</strong> The *F* distribution for various degrees of freedom.<br><strong>Hình 6.10.1</strong> Phân phối *F* với các bậc tự do khác nhau.</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 6.10.1.** Allen and Gross, BMI by sex in plantar-fasciitis subjects: 16 women, $s_1 = 8.1$; 4 men, $s_2 = 5.9$. With $F_{.975}(15, 3) = 14.25$ and $F_{.025} = 1/4.15 = .24096$, the 95% interval for $\sigma_1^2/\sigma_2^2$ is **.1323 to 7.8221** — it includes 1, so the two population variances may be equal.

</template>
<template #vi>

**Ví dụ 6.10.1.** Allen và Gross, BMI theo giới ở người viêm cân gan chân: 16 nữ, $s_1 = 8{,}1$; 4 nam, $s_2 = 5{,}9$. Với $F_{0{,}975}(15; 3) = 14{,}25$ và $F_{0{,}025} = 1/4{,}15 = 0{,}24096$, khoảng 95% cho $\sigma_1^2/\sigma_2^2$ là **0,1323 đến 7,8221** — chứa 1 nên hai phương sai quần thể có thể bằng nhau.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tom-tat-6-11" en="6.11 Summary" vi="6.11 Tóm tắt" />

<Parallel>
<template #en>

This chapter covered estimation: point estimation and interval estimation. Confidence-interval procedures were illustrated for means, the difference between two means, proportions, the difference between two proportions, variances, and the ratio of two variances, plus sample-size determination for means and proportions. Interval estimates are more desirable than point estimates because statements of confidence can be attached to them.

**Key formulas.** (6.2.1) estimator $\pm$ (reliability coefficient)(standard error); (6.2.2) $\bar{x} \pm z_{(1-\alpha/2)}\sigma_{\bar{x}}$; (6.3.1) $t = (\bar{x}-\mu)/(s/\sqrt{n})$; (6.3.2) $\bar{x} \pm t_{(1-\alpha/2)}s/\sqrt{n}$; (6.4.1)–(6.4.4) difference of means ($z$, pooled $s_p^2$, $t$); (6.5.1) $\hat{p} \pm z\sqrt{\hat{p}(1-\hat{p})/n}$; (6.6.1) difference of proportions; (6.7.3) $n = z^2\sigma^2/d^2$; (6.8.1) $n = z^2p(1-p)/d^2$; (6.9.1) chi-square interval for $\sigma^2$; (6.10.1) *F* interval for $\sigma_1^2/\sigma_2^2$.

Each section of the book closes with exercises (constructing 90/95/99% intervals, stating practical vs. probabilistic interpretations) and the chapter ends with review questions; these are left for classroom use and are not reproduced here.

</template>
<template #vi>

Chương này trình bày ước lượng: ước lượng điểm và ước lượng khoảng. Các thủ tục khoảng tin cậy được minh họa cho số trung bình, hiệu hai số trung bình, tỷ lệ, hiệu hai tỷ lệ, phương sai và tỷ số hai phương sai, cùng cách xác định cỡ mẫu cho trung bình và tỷ lệ. Ước lượng khoảng đáng mong muốn hơn ước lượng điểm vì có thể gắn kèm phát biểu về mức tin cậy.

**Các công thức chính.** (6.2.1) hàm ước lượng $\pm$ (hệ số tin cậy)(sai số chuẩn); (6.2.2) $\bar{x} \pm z_{(1-\alpha/2)}\sigma_{\bar{x}}$; (6.3.1) $t = (\bar{x}-\mu)/(s/\sqrt{n})$; (6.3.2) $\bar{x} \pm t_{(1-\alpha/2)}s/\sqrt{n}$; (6.4.1)–(6.4.4) hiệu hai trung bình ($z$, $s_p^2$ gộp, $t$); (6.5.1) $\hat{p} \pm z\sqrt{\hat{p}(1-\hat{p})/n}$; (6.6.1) hiệu hai tỷ lệ; (6.7.3) $n = z^2\sigma^2/d^2$; (6.8.1) $n = z^2p(1-p)/d^2$; (6.9.1) khoảng khi bình phương cho $\sigma^2$; (6.10.1) khoảng *F* cho $\sigma_1^2/\sigma_2^2$.

Mỗi mục trong sách khép lại bằng bài tập (dựng khoảng 90/95/99%, nêu diễn giải thực tiễn và xác suất) và chương kết thúc bằng câu hỏi ôn tập; các phần này dành cho lớp học nên không chép lại ở đây.

</template>
</Parallel>
