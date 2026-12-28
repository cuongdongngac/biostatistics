---
title: "Chapter 2: Descriptive Statistics (part 2)"
description: "Chương 2: các số đo khuynh hướng trung tâm, độ phân tán, box-plot"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở đầu & mảng đã sắp xếp</span><span class=\"nav-en\">Intro & ordered array</span></span>"
  link: "/ch02/mo-dau-thong-ke-mo-ta"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3 · Xác suất</span><span class=\"nav-en\">Chapter 3 · Probability</span></span>"
  link: "/ch03/mo-dau-xac-suat"
---

<BiHeading anchor="do-khuynh-huong-trung-tam" en="2.4 Descriptive Statistics: Measures of Central Tendency" vi="2.4 Thống kê mô tả: Các số đo khuynh hướng trung tâm" />

<Parallel>
<template #en>

Although frequency distributions serve useful purposes, many situations require other types of data summarization. What we need in many instances is the ability to summarize the data by means of a single number called a descriptive measure. A descriptive measure computed from the data of a **sample** is called a **statistic**; computed from the data of a **population**, it is called a **parameter**.

In this section we discuss three measures of central tendency — a single value considered typical of the data set as a whole. The three most commonly used are the **mean**, the **median**, and the **mode**.

**Arithmetic mean.** The most familiar measure of central tendency — what most people mean by the "average":

Population mean:

$$\mu = \frac{\sum x_i}{N}$$

Sample mean:

$$\bar{x} = \frac{\sum x_i}{n}$$

**Example 2.4.2.** The 10 sample ages (Table 1.4.2) are 43, 66, 61, 64, 65, 38, 59, 57, 57, 50. Their sum is 560, so $\bar{x} = 560/10 = 56$ years.

**Properties of the mean:** (1) uniqueness — one and only one mean per data set; (2) simplicity — easy to understand and compute; (3) every value enters the computation, so extreme values can distort it. For example, charges of \$75, \$75, \$80, \$80, and \$280 average \$118 — a value representative of none of the physicians.

**Median.** The value dividing an ordered set into two equal parts. **Example 2.4.3:** with 189 ordered ages, the middle (95th) value is 54 years. **Example 2.4.4:** the 10 sample ages ordered are 38, 43, 50, 57, 57, 59, 61, 64, 65, 66 — with an even count, the median is $(57 + 59)/2 = 58$. The median is barely affected by extreme values.

**Mode.** The most frequently occurring value. **Example 2.4.5:** age 53 occurs 17 times in Table 2.2.1 — the modal age is 53. A set may have two modes (e.g., ages with modes 20 and 27) or no mode at all. The mode is the only measure usable with qualitative data (e.g., the most frequent diagnosis in a clinic).

When the mean, median, and mode are all equal, the distribution has the famous "bell-shaped" symmetric form — the normal distribution.

**Skewness.** An asymmetric distribution is **skewed**: a long tail to the right means positively (right) skewed; a long tail to the left means negatively (left) skewed. A distribution is right-skewed when its mean exceeds its mode, left-skewed when its mean is smaller than its mode:

$$\text{skewness} = \frac{\text{mean} - \text{mode}}{s}$$

where $s$ is the sample standard deviation. Skewness $> 0$ indicates positive skew, $< 0$ negative skew. <FigRef figs="2.4.1">Figure 2.4.1</FigRef> illustrates all three cases (No Skew: mean = median = mode = 8; Right Skew: 6.67 / 6.00 / 5.00; Left Skew: 8.33 / 9.00 / 10.00).

</template>
<template #vi>

Dù phân phối tần số rất hữu ích, nhiều tình huống đòi hỏi cách tóm tắt khác: gom dữ liệu thành một con số duy nhất gọi là số đo mô tả (descriptive measure). Số đo tính từ dữ liệu **mẫu** gọi là **thống kê (statistic)**; tính từ dữ liệu **quần thể** gọi là **tham số (parameter)**.

Mục này bàn ba số đo khuynh hướng trung tâm — một giá trị đơn lẻ được xem là điển hình cho cả tập dữ liệu: **số trung bình (mean)**, **số trung vị (median)** và **số mode**.

**Số trung bình cộng.** Quen thuộc nhất — điều most people nghĩ tới khi nói "trung bình":

Trung bình quần thể:

$$\mu = \frac{\sum x_i}{N}$$

Trung bình mẫu:

$$\bar{x} = \frac{\sum x_i}{n}$$

**Ví dụ 2.4.2.** 10 tuổi trong mẫu (Bảng 1.4.2): 43, 66, 61, 64, 65, 38, 59, 57, 57, 50. Tổng bằng 560 nên $\bar{x} = 560/10 = 56$ tuổi.

**Tính chất của số trung bình:** (1) duy nhất — mỗi tập dữ liệu chỉ có một; (2) đơn giản — dễ hiểu, dễ tính; (3) mọi giá trị đều tham gia tính toán nên giá trị cực đoan có thể làm méo mó nó. Ví dụ, mức phí \$75, \$75, \$80, \$80 và \$280 cho trung bình \$118 — con số không đại diện cho bác sĩ nào cả.

**Số trung vị.** Giá trị chia tập đã sắp xếp thành hai nửa bằng nhau. **Ví dụ 2.4.3:** với 189 tuổi đã sắp xếp, giá trị giữa (thứ 95) là 54 tuổi. **Ví dụ 2.4.4:** 10 tuổi trong mẫu sắp xếp là 38, 43, 50, 57, 57, 59, 61, 64, 65, 66 — số lượng chẵn nên trung vị là $(57 + 59)/2 = 58$. Trung vị hầu như không chịu ảnh hưởng của giá trị cực đoan.

**Số mode.** Giá trị xuất hiện nhiều lần nhất. **Ví dụ 2.4.5:** tuổi 53 xuất hiện 17 lần trong Bảng 2.2.1 — mode của tuổi là 53. Một tập có thể có hai mode (ví dụ các tuổi với mode 20 và 27) hoặc không có mode nào. Mode là số đo duy nhất dùng được cho dữ liệu định tính (ví dụ chẩn đoán phổ biến nhất trong phòng khám).

Khi trung bình, trung vị và mode bằng nhau, phân phối có dạng "chuông" đối xứng nổi tiếng — phân phối chuẩn (normal distribution).

**Độ lệch (skewness).** Phân phối bất đối xứng gọi là lệch: đuôi dài về bên phải là lệch phải (dương); đuôi dài về bên trái là lệch trái (âm). Phân phối lệch phải khi trung bình lớn hơn mode, lệch trái khi trung bình nhỏ hơn mode:

$$\text{độ lệch} = \frac{\text{trung bình} - \text{mode}}{s}$$

trong đó $s$ là độ lệch chuẩn mẫu. Độ lệch $> 0$ là lệch dương, $< 0$ là lệch âm. <FigRef figs="2.4.1">Hình 2.4.1</FigRef> minh họa cả ba trường hợp (Không lệch: 8 / 8 / 8; Lệch phải: 6,67 / 6,00 / 5,00; Lệch trái: 8,33 / 9,00 / 10,00).

</template>
</Parallel>

<figure id="fig-2-4-1" data-figs="2.4.1">
  <img src="/figs/ch02/fig-2-4-1.png" alt="Fig. 2.4.1 Three histograms illustrating skewness" />
  <figcaption><strong>Fig. 2.4.1</strong> Three histograms illustrating skewness.<br><strong>Hình 2.4.1</strong> Ba histogram minh họa độ lệch.</figcaption>
</figure>

<BiHeading anchor="do-do-phan-tan" en="2.5 Descriptive Statistics: Measures of Dispersion" vi="2.5 Thống kê mô tả: Các số đo độ phân tán" />

<Parallel>
<template #en>

Dispersion refers to the variety exhibited by a set of observations. If all values are identical there is no dispersion; otherwise, dispersion measures the amount of variability. <FigRef figs="2.5.1">Figure 2.5.1</FigRef> shows two distributions with equal means but very different dispersion.

**Range.** The difference between the largest ($x_L$) and smallest ($x_S$) values:

$$R = x_L - x_S$$

**Example 2.5.1:** for the 10 sample ages (min 38, max 66), $R = 66 - 38 = 28$. Simple, but uses only two values.

**Variance.** Dispersion measured relative to the scatter about the mean. Sample variance:

$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}$$

**Example 2.5.2:** for the 10 sample ages, $s^2 = 90$. We divide by $n - 1$ (degrees of freedom) rather than $n$, because the deviations from the mean sum to zero — knowing $n - 1$ of them determines the last one. Population variance:

$$\sigma^2 = \frac{\sum (x_i - \mu)^2}{N}$$

**Standard deviation.** The square root of the variance, back in original units: $s = \sqrt{90} \approx 9.49$ years for our sample.

**Coefficient of variation.** The standard deviation as a percentage of the mean — unit-free, for comparing variability across scales:

$$CV = \frac{s}{\bar{x}} \times 100\%$$

**Example 2.5.3:** two samples of males both have SD = 10 pounds, but means of 145 vs 80 pounds give CVs of 6.9% and 12.5% — the younger group is far more variable.

**Percentiles and quartiles.** The $p$th percentile $P$ is the value with $p$ percent or less of observations below it and $(100 - p)$ percent or less above it. The 50th percentile is the median; the 25th is the first quartile ($Q_1$), the 75th the third quartile ($Q_3$). MINITAB and SAS printouts for our sample (mean 56.00, SD 9.49, $Q_1 = 48.25$, median 58.00, $Q_3 = 64.25$) are shown in the textbook figures.

**Interquartile range:**

$$IQR = Q_3 - Q_1$$

covering the middle 50% of observations.

**Kurtosis.** How "peaked" or flat a distribution is versus the normal (bell-shaped) distribution: **leptokurtic** (peaked, heavy tails), **mesokurtic** (normal-like), **platykurtic** (flat). <FigRef figs="2.5.4">Figure 2.5.4</FigRef> shows all three (each with mean = median = mode = 6.00).

**Box-and-whisker plot.** Five steps: (1) put the variable on the horizontal axis; (2) draw a box from $Q_1$ to $Q_3$; (3) split it with a line at the median $Q_2$; (4–5) extend whiskers to the smallest and largest measurements. **Example 2.5.5** (GRF in 20 dogs, Table 2.5.1): min 14.6, max 44.0, median ≈ 31, IQR covers about 27–33 — see <FigRef figs="2.5.5">Figure 2.5.5</FigRef>. Software versions (MINITAB, NCSS) are compared in <FigRef figs="2.5.6">Figure 2.5.6</FigRef>.

**Outlier.** An observation with $x > Q_3 + 1.5(IQR)$ or $x < Q_1 - 1.5(IQR)$. For Table 2.5.1 ($Q_1 = 27.25$, $Q_3 = 33.525$, $IQR = 6.275$): bounds are 17.84 and 42.94 — so 14.6 and 44.0 are outliers.

</template>
<template #vi>

Độ phân tán (dispersion) chỉ mức độ khác biệt giữa các quan sát. Mọi giá trị giống hệt nhau thì không có phân tán; ngược lại, số đo phân tán cho biết mức biến thiên. <FigRef figs="2.5.1">Hình 2.5.1</FigRef> cho thấy hai phân phối cùng trung bình nhưng phân tán rất khác nhau.

**Khoảng biến thiên.** Hiệu giữa giá trị lớn nhất ($x_L$) và nhỏ nhất ($x_S$):

$$R = x_L - x_S$$

**Ví dụ 2.5.1:** với 10 tuổi trong mẫu (nhỏ nhất 38, lớn nhất 66), $R = 66 - 38 = 28$. Đơn giản nhưng chỉ dùng hai giá trị.

**Phương sai.** Đo phân tán dựa vào độ tản mát quanh trung bình. Phương sai mẫu:

$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}$$

**Ví dụ 2.5.2:** với 10 tuổi trong mẫu, $s^2 = 90$. Ta chia cho $n - 1$ (bậc tự do — degrees of freedom) thay vì $n$, vì các độ lệch khỏi trung bình cộng lại bằng 0 — biết $n - 1$ độ lệch thì suy ra được độ lệch còn lại. Phương sai quần thể:

$$\sigma^2 = \frac{\sum (x_i - \mu)^2}{N}$$

**Độ lệch chuẩn.** Căn bậc hai của phương sai, trở lại đơn vị gốc: $s = \sqrt{90} \approx 9{,}49$ tuổi cho mẫu trên.

**Hệ số biến thiên.** Độ lệch chuẩn tính theo phần trăm của trung bình — không đơn vị, dùng để so sánh biến thiên giữa các thang đo khác nhau:

$$CV = \frac{s}{\bar{x}} \times 100\%$$

**Ví dụ 2.5.3:** hai mẫu nam giới cùng SD = 10 pound nhưng trung bình 145 so với 80 pound cho CV 6,9% và 12,5% — nhóm trẻ tuổi biến thiên lớn hơn nhiều.

**Phân vị và tứ phân vị.** Phân vị thứ $p$ ($P$) là giá trị mà có $p$ phần trăm quan sát trở xuống nằm dưới nó và $(100 - p)$ phần trăm trở xuống nằm trên nó. Phân vị 50 chính là trung vị; phân vị 25 là tứ phân vị thứ nhất ($Q_1$), phân vị 75 là tứ phân vị thứ ba ($Q_3$). Kết quả MINITAB và SAS cho mẫu trên (trung bình 56,00; SD 9,49; $Q_1 = 48{,}25$; trung vị 58,00; $Q_3 = 64{,}25$) được trình bày trong các hình của sách.

**Khoảng tứ phân vị:**

$$IQR = Q_3 - Q_1$$

bao phủ 50% quan sát ở giữa.

**Độ nhọn (kurtosis).** Mức độ "nhọn" hay bẹt của phân phối so với phân phối chuẩn hình chuông: **nhọn đuôi nặng (leptokurtic)**, **chuẩn (mesokurtic)**, **bẹt (platykurtic)**. <FigRef figs="2.5.4">Hình 2.5.4</FigRef> minh họa cả ba dạng (đều có trung bình = trung vị = mode = 6,00).

**Biểu đồ hộp–râu (box-and-whisker plot).** Năm bước: (1) đặt biến lên trục ngang; (2) vẽ hộp từ $Q_1$ đến $Q_3$; (3) kẻ vạch chia đôi hộp tại trung vị $Q_2$; (4–5) kéo râu tới giá trị nhỏ nhất và lớn nhất. **Ví dụ 2.5.5** (lực phản ứng mặt đất GRF ở 20 con chó, Bảng 2.5.1): nhỏ nhất 14,6; lớn nhất 44,0; trung vị ≈ 31; IQR khoảng 27–33 — xem <FigRef figs="2.5.5">Hình 2.5.5</FigRef>. Bản vẽ bằng phần mềm (MINITAB, NCSS) được so sánh trong <FigRef figs="2.5.6">Hình 2.5.6</FigRef>.

**Giá trị ngoại lai (outlier).** Quan sát có $x > Q_3 + 1{,}5(IQR)$ hoặc $x < Q_1 - 1{,}5(IQR)$. Với Bảng 2.5.1 ($Q_1 = 27{,}25$; $Q_3 = 33{,}525$; $IQR = 6{,}275$): ngưỡng là 17,84 và 42,94 — vậy 14,6 và 44,0 là ngoại lai.

</template>
</Parallel>

<figure id="fig-2-5-1" data-figs="2.5.1">
  <img src="/figs/ch02/fig-2-5-1.png" alt="Fig. 2.5.1 Two frequency distributions with equal means" />
  <figcaption><strong>Fig. 2.5.1</strong> Two frequency distributions with equal means but different amounts of dispersion.<br><strong>Hình 2.5.1</strong> Hai phân phối cùng trung bình nhưng độ phân tán khác nhau.</figcaption>
</figure>

<figure id="fig-2-5-4" data-figs="2.5.4">
  <img src="/figs/ch02/fig-2-5-4.png" alt="Fig. 2.5.4 Three histograms representing kurtosis" />
  <figcaption><strong>Fig. 2.5.4</strong> Three histograms representing kurtosis.<br><strong>Hình 2.5.4</strong> Ba histogram minh họa độ nhọn.</figcaption>
</figure>

<figure id="fig-2-5-5" data-figs="2.5.5">
  <img src="/figs/ch02/fig-2-5-5.png" alt="Fig. 2.5.5 Box-and-whisker plot for Example 2.5.5" />
  <figcaption><strong>Fig. 2.5.5</strong> Box-and-whisker plot for Example 2.5.5.<br><strong>Hình 2.5.5</strong> Biểu đồ hộp–râu cho Ví dụ 2.5.5.</figcaption>
</figure>

<figure id="fig-2-5-6" data-figs="2.5.6">
  <img src="/figs/ch02/fig-2-5-6.png" alt="Fig. 2.5.6 Box-and-whisker plot by MINITAB and NCSS" />
  <figcaption><strong>Fig. 2.5.6</strong> Box-and-whisker plot constructed by MINITAB (left) and by NCSS (right) from the data of Table 2.5.1.<br><strong>Hình 2.5.6</strong> Biểu đồ hộp–râu vẽ bằng MINITAB (trái) và NCSS (phải) từ dữ liệu Bảng 2.5.1.</figcaption>
</figure>

<BiHeading anchor="tom-tat" en="2.6 Summary" vi="2.6 Tóm tắt" />

<Parallel>
<template #en>

- An **ordered array** lists values from smallest to largest for quick reference.
- A **frequency distribution** groups values into class intervals; **histograms**, **frequency polygons**, and **stem-and-leaf displays** show the shape graphically.
- **Central tendency:** mean ($\bar{x}$, $\mu$), median, mode. The mean uses every value but is sensitive to extremes; the median resists them; the mode works for qualitative data.
- **Dispersion:** range ($R$), variance ($s^2$, $\sigma^2$), standard deviation ($s$, $\sigma$), coefficient of variation ($CV$), interquartile range ($IQR$).
- **Shape:** skewness (direction of the long tail) and kurtosis (peakedness vs the normal curve).
- **Box-and-whisker plots** display $Q_1$, median, $Q_3$, extremes, and flag **outliers** beyond $Q_1 - 1.5(IQR)$ / $Q_3 + 1.5(IQR)$.

</template>
<template #vi>

- **Dãy đã sắp xếp** liệt kê giá trị từ nhỏ đến lớn để tra cứu nhanh.
- **Phân phối tần số** gộp giá trị vào các khoảng lớp; **histogram**, **đa giác tần số** và **biểu đồ thân–lá** thể hiện hình dạng bằng đồ thị.
- **Khuynh hướng trung tâm:** số trung bình ($\bar{x}$, $\mu$), số trung vị, số mode. Trung bình dùng mọi giá trị nhưng nhạy với cực đoan; trung vị bền vững hơn; mode dùng được cho dữ liệu định tính.
- **Độ phân tán:** khoảng biến thiên ($R$), phương sai ($s^2$, $\sigma^2$), độ lệch chuẩn ($s$, $\sigma$), hệ số biến thiên ($CV$), khoảng tứ phân vị ($IQR$).
- **Hình dạng:** độ lệch (hướng đuôi dài) và độ nhọn (so với đường cong chuẩn).
- **Biểu đồ hộp–râu** thể hiện $Q_1$, trung vị, $Q_3$, cực trị và đánh dấu **ngoại lai** ngoài $Q_1 - 1{,}5(IQR)$ / $Q_3 + 1{,}5(IQR)$.

</template>
</Parallel>
