---
title: "Chapter 12 (continued): Homogeneity, Exact Tests, Risk Measures, Survival Analysis"
description: "Chương 12 (tiếp): kiểm định đồng nhất, Fisher exact, nguy cơ tương đối, odds ratio, Mantel-Haenszel, phân tích sống còn"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chi-bình phương: phù hợp và độc lập</span><span class=\"nav-en\">Chi-Square: Fit and Independence</span></span>"
  link: "/ch12/kiem-dinh-chi-binh-phuong"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thống kê phi tham số</span><span class=\"nav-en\">Nonparametric Statistics</span></span>"
  link: "/ch13/thong-ke-phi-tham-so"
---

<BiHeading :level="1" anchor="chuong-12-tiep" en="Chapter 12 (continued): Homogeneity, Risk Measures, and Survival Analysis" vi="Chương 12 (tiếp): Đồng nhất, đo lường nguy cơ và phân tích sống còn" />

<BiHeading anchor="kiem-dinh-dong-nhat-12-5" en="12.5 Tests of Homogeneity" vi="12.5 Kiểm định đồng nhất" />

<Parallel>
<template #en>

In Section 12.4 the single sample was drawn before classification, so row and column totals were both chance quantities. Sometimes, instead, the investigator fixes one set of marginal totals by drawing independent samples from each of several populations. This leads to the chi-square test of homogeneity: are the samples drawn from populations that are homogeneous with respect to some criterion of classification? The null hypothesis states that the samples come from the same population. Despite the different sampling design and question, the computation is mathematically identical to the test of independence, with expected frequencies $(row\ total \times column\ total)/grand\ total$ and $(r-1)(c-1)$ degrees of freedom. The MINITAB output for Example 12.5.1 is shown in Figure 12.5.1 (no extracted image available; described here in words only).

The two-sample homogeneity test is also an alternative way to test $H_0: p_1 = p_2$ (Section 7.6): for the folic-acid-type $2 \times 2$ calculation the text obtains $X^2 = 8.7302^2/12.9546 = 12.95$ against the critical value $3.841 = 1.96^2$, reaching the same conclusion as the $z$ test, since $X^2_{(1)} = z^2$.

</template>
<template #vi>

Ở Mục 12.4, mẫu đơn được rút trước khi phân loại nên tổng hàng và tổng cột đều là đại lượng ngẫu nhiên. Đôi khi ngược lại, nhà nghiên cứu cố định một bộ tổng biên bằng cách rút các mẫu độc lập từ từng quần thể trong số vài quần thể. Điều này dẫn tới kiểm định đồng nhất (homogeneity) chi-bình phương: liệu các mẫu có được rút từ những quần thể đồng nhất theo một tiêu chí phân loại nào đó? Giả thuyết không phát biểu rằng các mẫu đến từ cùng một quần thể. Dù thiết kế chọn mẫu và câu hỏi khác nhau, phép tính hoàn toàn giống kiểm định độc lập, với tần số kỳ vọng $(\text{tổng hàng} \times \text{tổng cột})/\text{tổng chung}$ và $(r-1)(c-1)$ bậc tự do. Kết quả MINITAB cho Ví dụ 12.5.1 ở Hình 12.5.1 (không có ảnh trích xuất nên chỉ mô tả bằng lời).

Kiểm định đồng nhất hai mẫu cũng là cách khác để kiểm định $H_0: p_1 = p_2$ (Mục 7.6): với phép tính $2 \times 2$ kiểu axit folic, sách được $X^2 = 8{,}7302^2/12{,}9546 \approx 12{,}95$ so với trị tới hạn $3{,}841 = 1{,}96^2$, cùng kết luận với kiểm định $z$, vì $X^2_{(1)} = z^2$.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 12.5.1 Narcolepsy and migraine.** Members of the German Migraine and Headache Society compared migraine headaches in 96 subjects with narcolepsy and 96 healthy controls (Table 12.5.2). Treating the two groups as independent samples from two populations, the chi-square test of homogeneity (Figure 12.5.1) rejects $H_0$ at $\alpha = .05$: the two populations are not homogeneous with respect to migraine frequency.

</template>
<template #vi>

**VÍ DỤ 12.5.1 Chứng ngủ rũ và đau nửa đầu.** Hội Đau nửa đầu và Đau đầu Đức so sánh đau nửa đầu ở 96 người mắc chứng ngủ rũ (narcolepsy) và 96 người khỏe mạnh đối chứng (Bảng 12.5.2). Coi hai nhóm là mẫu độc lập từ hai quần thể, kiểm định đồng nhất chi-bình phương (Hình 12.5.1) bác bỏ $H_0$ ở $\alpha = 0{,}05$: hai quần thể không đồng nhất về tần suất đau nửa đầu.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="kiem-dinh-fisher-12-6" en="12.6 The Fisher Exact Test" vi="12.6 Kiểm định chính xác Fisher" />

<Parallel>
<template #en>

When expected frequencies are too small for the chi-square approximation (Cochran suggests avoiding $X^2$ when $n < 20$, or $20 \le n \le 40$ with any expected frequency below 5), the Fisher exact test gives the exact $p$ value for a $2 \times 2$ table. Data are arranged as in Table 12.6.1 with $a > b$ and the characteristic of interest chosen so that $A > B$. Under fixed marginal totals, the probability of any particular arrangement with cell value $b$ is hypergeometric:

$$P(b) = \frac{\binom{a+b}{b}\binom{c+d}{d}}{\binom{n}{a+c}}$$

and the one-sided $p$ value sums $P(b)$ over arrangements as extreme as, or more extreme than, the observed one.

</template>
<template #vi>

Khi tần số kỳ vọng quá nhỏ để dùng xấp xỉ chi-bình phương (Cochran gợi ý tránh $X^2$ khi $n < 20$, hoặc $20 \le n \le 40$ mà có kỳ vọng dưới 5), kiểm định chính xác Fisher (Fisher exact test) cho $p$ value chính xác của bảng $2 \times 2$. Số liệu được xếp như Bảng 12.6.1 với $a > b$ và đặc tính quan tâm được chọn sao cho $A > B$. Với tổng biên cố định, xác suất của một cách xếp cụ thể có giá trị ô $b$ tuân theo phân phối siêu bội (hypergeometric):

$$P(b) = \frac{\binom{a+b}{b}\binom{c+d}{d}}{\binom{n}{a+c}}$$

và $p$ value một phía cộng dồn $P(b)$ trên các cách xếp cực đoan bằng hoặc hơn cách quan sát được.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 12.6.1 Indinavir/ritonavir persistence.** Justesen et al. compared PI-naive versus PI-experienced HIV-positive subjects on whether they remained on the regimen for 120 weeks (Tables 12.6.2–12.6.3; observed $b = 2$). The exact one-sided $p$ value exceeds .05 — whether computed from the Appendix hypergeometric tables or from the SPSS output in Figure 12.6.1 (no extracted image available; described here in words only) — so $H_0$ is not rejected: PI-naive patients do not have a lower persistence probability.

</template>
<template #vi>

**VÍ DỤ 12.6.1 Duy trì phác đồ indinavir/ritonavir.** Justesen và cộng sự so sánh nhóm chưa từng dùng PI (PI-naive) với nhóm đã từng dùng PI (PI-experienced) ở bệnh nhân HIV dương tính theo việc có duy trì phác đồ đủ 120 tuần (Bảng 12.6.2–12.6.3; quan sát $b = 2$). $p$ value một phía chính xác vượt 0,05 — dù tính từ bảng siêu bội ở Phụ lục hay từ kết quả SPSS trong Hình 12.6.1 (không có ảnh trích xuất nên chỉ mô tả bằng lời) — nên không bác bỏ $H_0$: nhóm PI-naive không có xác suất duy trì thấp hơn.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="nguy-co-odds-mantel-12-7" en="12.7 Relative Risk, Odds Ratio, and the Mantel–Haenszel Statistic" vi="12.7 Nguy cơ tương đối, tỷ số odds và thống kê Mantel–Haenszel" />

<Parallel>
<template #en>

For a prospective study displayed as Table 12.7.1 (risk factor present/absent by disease yes/no, with cells $a, b, c, d$), the risk in the exposed group is $a/(a+b)$ and in the unexposed group $c/(c+d)$. The sample relative risk is

$$\widehat{RR} = \frac{a/(a+b)}{c/(c+d)} \tag{12.7.1}$$

with an approximate 95% confidence interval from Equation 12.7.2; if the interval contains 1, no increased risk is concluded. The NCSS output for Example 12.7.1 is shown in Figure 12.7.1 (no extracted image available; described here in words only).

For retrospective (case–control) studies, relative risk is not meaningful; the appropriate measure is the odds ratio (Table 12.7.3):

$$\widehat{OR} = \frac{ad}{bc} \tag{12.7.3}$$

with its confidence interval from Equation 12.7.4 (SPSS Risk Estimate box, Figure 12.7.2; no extracted image available).

A confounding variable can mask the true disease–risk-factor relationship. The Mantel–Haenszel procedure stratifies subjects by the confounder, analyzes within and across strata, and tests no association with

$$\chi^2_{MH} = \frac{\left(\sum a_i - \sum E(a_i)\right)^2}{\sum Var(a_i)} \tag{12.7.5}$$

alongside the Mantel–Haenszel common odds-ratio estimator $OR_{MH}$ (Equation 12.7.4, assuming a common population odds ratio per stratum). SPSS output for Example 12.7.3 is shown in Figure 12.7.3 (no extracted image available).

</template>
<template #vi>

Với nghiên cứu tiến cứu (prospective study) trình bày như Bảng 12.7.1 (có/không yếu tố nguy cơ theo có/không bệnh, các ô $a, b, c, d$), nguy cơ (risk) ở nhóm phơi nhiễm là $a/(a+b)$ và ở nhóm không phơi nhiễm là $c/(c+d)$. Nguy cơ tương đối mẫu (relative risk) là

$$\widehat{RR} = \frac{a/(a+b)}{c/(c+d)} \tag{12.7.1}$$

với khoảng tin cậy 95% xấp xỉ theo Công thức 12.7.2; nếu khoảng chứa 1 thì không kết luận tăng nguy cơ. Kết quả NCSS cho Ví dụ 12.7.1 ở Hình 12.7.1 (không có ảnh trích xuất nên chỉ mô tả bằng lời).

Với nghiên cứu hồi cứu (retrospective, bệnh–chứng), nguy cơ tương đối không có ý nghĩa; đo lường phù hợp là tỷ số odds (odds ratio, Bảng 12.7.3):

$$\widehat{OR} = \frac{ad}{bc} \tag{12.7.3}$$

với khoảng tin cậy theo Công thức 12.7.4 (hộp Risk Estimate của SPSS, Hình 12.7.2; không có ảnh trích xuất).

Biến gây nhiễu (confounding variable) có thể che lấp mối liên hệ thật giữa bệnh và yếu tố nguy cơ. Quy trình Mantel–Haenszel phân tầng đối tượng theo biến nhiễu, phân tích trong từng tầng và gộp các tầng, rồi kiểm định không liên quan bằng

$$\chi^2_{MH} = \frac{\left(\sum a_i - \sum E(a_i)\right)^2}{\sum Var(a_i)} \tag{12.7.5}$$

cùng ước lượng Mantel–Haenszel của tỷ số odds chung $OR_{MH}$ (Công thức 12.7.4, giả định tỷ số odds quần thể như nhau ở mỗi tầng). Kết quả SPSS cho Ví dụ 12.7.3 ở Hình 12.7.3 (không có ảnh trích xuất).

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLE 12.7.1 Exercise and preterm labor.** Magann et al. followed 217 pregnant women with no exercise and 238 with extensive exercise (Table 12.7.2). The estimated relative risk of preterm labor is $\widehat{RR} = 1.1$ with 95% limits $.65$ and $1.86$ (i.e., $1.1 \pm 1.96\sqrt{Var}$, Equations 12.4.1/12.7.2). Because the interval includes 1, extensive exercise is not shown to increase preterm-labor risk (NCSS output, Figure 12.7.1, differs slightly by rounding).

**EXAMPLE 12.7.2 Maternal smoking and childhood obesity (Toschke et al.).** From the case–control data, $\widehat{OR} = ad/bc$ with its 95% confidence interval (SPSS Risk Estimate, Figure 12.7.2): children of mothers who smoked during pregnancy have higher odds of obesity at ages 5–6; the interval excluding 1 marks the association as significant.

**EXAMPLE 12.7.3 Mantel–Haenszel (food insecurity vs. risk factor, stratified by employment status).** The common odds-ratio estimate $OR_{MH}$ and $\chi^2_{MH}$ (SPSS, Figure 12.7.3) test association after controlling for the confounder; the text's hand calculation and the software agree up to rounding.

</template>
<template #vi>

**VÍ DỤ 12.7.1 Vận động và chuyển dạ sớm.** Magann và cộng sự theo dõi 217 thai phụ không vận động và 238 người vận động nhiều (Bảng 12.7.2). Nguy cơ tương đối ước lượng của chuyển dạ sớm là $\widehat{RR} = 1{,}1$ với giới hạn 95% là $0{,}65$ và $1{,}86$ (tức $1{,}1 \pm 1{,}96\sqrt{Var}$, Công thức 12.4.1/12.7.2). Vì khoảng chứa 1, vận động nhiều không được chứng tỏ làm tăng nguy cơ chuyển dạ sớm (kết quả NCSS, Hình 12.7.1, lệch chút ít do làm tròn).

**VÍ DỤ 12.7.2 Hút thuốc khi mang thai và béo phì ở trẻ (Toschke và cộng sự).** Từ số liệu bệnh–chứng, $\widehat{OR} = ad/bc$ với khoảng tin cậy 95% (Risk Estimate của SPSS, Hình 12.7.2): trẻ có mẹ hút thuốc khi mang thai có odds béo phì lúc 5–6 tuổi cao hơn; khoảng không chứa 1 cho thấy liên quan có ý nghĩa.

**VÍ DỤ 12.7.3 Mantel–Haenszel (mất an ninh lương thực theo yếu tố nguy cơ, phân tầng theo tình trạng việc làm).** Ước lượng tỷ số odds chung $OR_{MH}$ và $\chi^2_{MH}$ (SPSS, Hình 12.7.3) kiểm định liên quan sau khi kiểm soát biến nhiễu; phép tính tay trong sách và phần mềm khớp nhau sai khác do làm tròn.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="phan-tich-song-con-12-8" en="12.8 Survival Analysis" vi="12.8 Phân tích sống còn" />

<Parallel>
<template #en>

Survival analysis studies the time until an event of interest (death, relapse, recovery). A survival time is censored when the terminating event is loss to follow-up or being alive at study end rather than the event itself. <FigRef figs="12.8.1">Fig. 12.8.1</FigRef> depicts three heart-attack patients entering at different times: patient A with a known 24-month survival time, patient B censored at 6 months (moved away), and patient C censored at 29 months (alive at termination).

The Kaplan–Meier (product-limit) procedure estimates the survivorship function by successive multiplication of conditional survival proportions:

$$\hat{S}(t) = \prod_{t_i \le t}\left(1 - \frac{d_i}{n_i}\right)$$

where $d_i$ is the number of deaths at time $t_i$ and $n_i$ the number at risk. The cumulative survival column of Table 12.8.2 is plotted as a stairstep survival curve in <FigRef figs="12.8.2">Fig. 12.8.2</FigRef>, from which median survival time and the 5-year (60-month) survival rates are read. To compare two survival curves, the log-rank test (with Breslow, Tarone–Ware, and Peto alternatives that weight early deaths more heavily) tests equality of the survival distributions; a standard SPSS analysis for Examples 12.8.1–12.8.2 is shown in <FigRef figs="12.8.3">Fig. 12.8.3</FigRef>.

</template>
<template #vi>

Phân tích sống còn (survival analysis) nghiên cứu thời gian cho tới khi xảy ra một biến cố quan tâm (tử vong, tái phát, hồi phục). Thời gian sống còn bị kiểm duyệt (censored) khi sự kiện kết thúc là mất theo dõi hoặc còn sống lúc kết thúc nghiên cứu chứ không phải biến cố quan tâm. <FigRef figs="12.8.1">Hình 12.8.1</FigRef> mô tả ba bệnh nhân nhồi máu cơ tim vào nghiên cứu ở các thời điểm khác nhau: bệnh nhân A có thời gian sống còn đã biết 24 tháng, bệnh nhân B bị kiểm duyệt ở 6 tháng (chuyển đi nơi khác), và bệnh nhân C bị kiểm duyệt ở 29 tháng (còn sống lúc kết thúc).

Quy trình Kaplan–Meier (product-limit, giới hạn tích) ước lượng hàm sống sót (survivorship function) bằng phép nhân liên tiếp các tỷ lệ sống còn có điều kiện:

$$\hat{S}(t) = \prod_{t_i \le t}\left(1 - \frac{d_i}{n_i}\right)$$

trong đó $d_i$ là số ca tử vong tại thời điểm $t_i$ và $n_i$ là số đối tượng còn chịu rủi ro. Cột tỷ lệ sống còn tích lũy của Bảng 12.8.2 được vẽ thành đường cong sống còn hình bậc thang trong <FigRef figs="12.8.2">Hình 12.8.2</FigRef>, từ đó đọc được thời gian sống còn trung vị (median survival time) và tỷ lệ sống còn 5 năm (60 tháng). Để so sánh hai đường cong sống còn, kiểm định log-rank (cùng các lựa chọn Breslow, Tarone–Ware và Peto — vốn dồn trọng số hơn cho các ca tử vong sớm) kiểm định sự bằng nhau của các phân phối sống còn; phân tích SPSS chuẩn cho Ví dụ 12.8.1–12.8.2 ở <FigRef figs="12.8.3">Hình 12.8.3</FigRef>.

</template>
</Parallel>

<figure id="fig-12-8-1" data-figs="12.8.1">
  <img src="/figs/ch12/fig-12-8-1.png" alt="Fig. 12.8.1 Patients entering at different times with known and censored survival times" />
  <figcaption><strong>Fig. 12.8.1</strong> Patients entering a study at different times with known (filled circle) and censored (open circle) survival times.<br><strong>Hình 12.8.1</strong> Bệnh nhân vào nghiên cứu ở các thời điểm khác nhau với thời gian sống còn đã biết (chấm đặc) và bị kiểm duyệt (vòng tròn rỗng).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**EXAMPLES 12.8.1–12.8.2 Sternal tumors (Martini et al.).** Tumors were classified as low-grade (25 patients) or high-grade (14 patients); event status and months to event are in Table 12.8.1, with Kaplan–Meier calculations in Table 12.8.2. The survival curves (<FigRef figs="12.8.2">Fig. 12.8.2</FigRef>) separate sharply: the low-grade group shows about 73% survival at 60 months versus about 7% for high-grade, with markedly different median survival times. The log-rank test ($\chi^2 = 24.704$, $df = 1$, $p = .000$; Breslow $24.927$, Tarone–Ware $25.217$ in <FigRef figs="12.8.3">Fig. 12.8.3</FigRef>) rejects equality of the two survival distributions.

</template>
<template #vi>

**VÍ DỤ 12.8.1–12.8.2 U xương ức (Martini và cộng sự).** U được phân loại độ thấp (25 bệnh nhân) hoặc độ cao (14 bệnh nhân); trạng thái biến cố và số tháng tới biến cố ở Bảng 12.8.1, phép tính Kaplan–Meier ở Bảng 12.8.2. Các đường cong sống còn (<FigRef figs="12.8.2">Hình 12.8.2</FigRef>) tách biệt rõ: nhóm độ thấp sống còn khoảng 73% ở 60 tháng so với khoảng 7% ở nhóm độ cao, với thời gian sống còn trung vị khác biệt rõ rệt. Kiểm định log-rank ($\chi^2 = 24{,}704$, $df = 1$, $p = 0{,}000$; Breslow $24{,}927$, Tarone–Ware $25{,}217$ trong <FigRef figs="12.8.3">Hình 12.8.3</FigRef>) bác bỏ sự bằng nhau của hai phân phối sống còn.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-12-8-2" data-figs="12.8.2">
  <img src="/figs/ch12/fig-12-8-2.png" alt="Fig. 12.8.2 Kaplan-Meier survival curves for low-grade and high-grade tumors" />
  <figcaption><strong>Fig. 12.8.2</strong> Kaplan–Meier survival curves, Example 12.8.1, showing median survival times and 5-year (60-month) survival rates (73% low-grade vs. 7% high-grade).<br><strong>Hình 12.8.2</strong> Đường cong sống còn Kaplan–Meier, Ví dụ 12.8.1, thể hiện thời gian sống còn trung vị và tỷ lệ sống còn 5 năm (60 tháng): 73% nhóm độ thấp so với 7% nhóm độ cao.</figcaption>
</figure>

<figure id="fig-12-8-3" data-figs="12.8.3">
  <img src="/figs/ch12/fig-12-8-3.png" alt="Fig. 12.8.3 SPSS survival analysis output for Examples 12.8.1 and 12.8.2" />
  <figcaption><strong>Fig. 12.8.3</strong> SPSS output for Examples 12.8.1 and 12.8.2 (survival functions, means/medians, log-rank / Breslow / Tarone–Ware comparisons).<br><strong>Hình 12.8.3</strong> Kết quả SPSS cho Ví dụ 12.8.1 và 12.8.2 (hàm sống còn, số trung bình/trung vị, các so sánh log-rank / Breslow / Tarone–Ware).</figcaption>
</figure>

<BiHeading anchor="tom-tat-12-9" en="12.9 Summary" vi="12.9 Tóm tắt" />

<Parallel>
<template #en>

- The chi-square distribution (mean $k$, variance $2k$, values in $[0, \infty)$) underlies tests of hypotheses on frequency data via $X^2 = \sum(O - E)^2/E$.
- Goodness-of-fit tests compare an observed frequency distribution to a hypothesized normal, binomial, Poisson, or uniform distribution.
- Tests of independence (single sample, both margins random) and tests of homogeneity (independent samples, one margin fixed) share the same computation with $(r-1)(c-1)$ degrees of freedom; the $2 \times 2$ shortcut is Equation 12.4.1.
- Fisher's exact test replaces $X^2$ when expected frequencies are too small for the chi-square approximation.
- Prospective studies use relative risk ($\widehat{RR}$); retrospective studies use the odds ratio ($\widehat{OR}$); the Mantel–Haenszel procedure controls confounding by stratification.
- Survival analysis handles censored times with the Kaplan–Meier estimator, stairstep survival curves, and the log-rank family of tests.

Review exercises at the end of the chapter (Sections 12.3–12.8, roughly two dozen problems with real study data, e.g., uric-acid goodness-of-fit, NSAID guideline compliance, CPR skill retention, breastfeeding, cranberry juice vs. triple therapy, Stenestrand AMI mortality, Kaplan–Meier practice sets) are selectively covered above through the worked examples; the exercises are not translated in full. Coverage note: every section's method is illustrated by at least one fully worked bilingual example; end-of-chapter drill problems are represented only by topic, not by complete translation.

</template>
<template #vi>

- Phân phối chi-bình phương (trung bình $k$, phương sai $2k$, giá trị trong $[0, \infty)$) là nền tảng cho các kiểm định giả thuyết trên số liệu tần số qua $X^2 = \sum(O - E)^2/E$.
- Kiểm định độ phù hợp so sánh phân phối tần số quan sát với phân phối chuẩn, nhị thức, Poisson hay đều đã giả định.
- Kiểm định độc lập (một mẫu, cả hai biên đều ngẫu nhiên) và kiểm định đồng nhất (các mẫu độc lập, một biên cố định) dùng chung phép tính với $(r-1)(c-1)$ bậc tự do; công thức rút gọn $2 \times 2$ là Công thức 12.4.1.
- Kiểm định chính xác Fisher thay thế $X^2$ khi tần số kỳ vọng quá nhỏ cho xấp xỉ chi-bình phương.
- Nghiên cứu tiến cứu dùng nguy cơ tương đối ($\widehat{RR}$); nghiên cứu hồi cứu dùng tỷ số odds ($\widehat{OR}$); quy trình Mantel–Haenszel kiểm soát nhiễu bằng phân tầng.
- Phân tích sống còn xử lý thời gian bị kiểm duyệt bằng ước lượng Kaplan–Meier, đường cong sống còn bậc thang và họ kiểm định log-rank.

Ghi chú bao quát bài tập: các bài tập cuối chương (Mục 12.3–12.8, khoảng hai chục bài với số liệu nghiên cứu thật như độ phù hợp của axit uric, tuân thủ hướng dẫn NSAID, duy trì kỹ năng CPR, nuôi con bằng sữa mẹ, nước nam việt quất so với trị liệu ba thuốc, tử vong AMI của Stenestrand, các bộ bài tập Kaplan–Meier) được bao quát có chọn lọc qua các ví dụ minh họa ở trên; không dịch toàn bộ bài tập. Mọi phương pháp của từng mục đều có ít nhất một ví dụ song ngữ làm chi tiết; các bài tập luyện thêm chỉ được đại diện theo chủ đề.

</template>
</Parallel>
