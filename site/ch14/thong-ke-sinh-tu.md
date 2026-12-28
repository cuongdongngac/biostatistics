---
title: "Chapter 14: Vital Statistics"
description: "Chương 14: Thống kê sinh tử — tỷ suất tử vong, đo lường sinh sản, đo lường bệnh tật"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">K-S, Kruskal-Wallis, Friedman & Spearman</span><span class=\"nav-en\">Nonparametric (13.7–13.12)</span></span>"
  link: "/ch13/thong-ke-phi-tham-so-tiep"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trang chủ</span><span class=\"nav-en\">Home</span></span>"
  link: "/"
---

<BiHeading :level="1" anchor="chuong-14" en="Chapter 14: Vital Statistics" vi="Chương 14: Thống kê sinh tử" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

The focus of this chapter is on measurements and other tools used in evaluating the health of human groups of interest, such as local, state, and national populations. The techniques concern certain aspects of death, disease, and fertility.

- 14.1 Introduction
- 14.2 Death Rates and Ratios
- 14.3 Measures of Fertility
- 14.4 Measures of Morbidity
- 14.5 Summary

</template>
<template #vi>

Trọng tâm của chương này là các phép đo và công cụ khác dùng để đánh giá sức khỏe của các nhóm người quan tâm, như dân số địa phương, cấp bang và cấp quốc gia. Các kỹ thuật này liên quan đến một số khía cạnh của tử vong, bệnh tật và sinh sản.

- 14.1 Giới thiệu
- 14.2 Tỷ suất và tỷ số tử vong
- 14.3 Các đo lường sinh sản
- 14.4 Các đo lường bệnh tật
- 14.5 Tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand the basic concepts and methodologies of epidemiology and vital statistics and how health-science professionals use them.
2. be able to describe the differences between a rate and a ratio, and explain when each is appropriate.
3. understand the concepts of mortality, morbidity, and fertility.
4. know how to calculate useful measures from mortality, morbidity, and fertility data.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu các khái niệm và phương pháp cơ bản của dịch tễ học (epidemiology) và thống kê sinh tử (vital statistics) cùng cách các chuyên gia khoa học sức khỏe sử dụng chúng.
2. mô tả được khác biệt giữa tỷ suất (rate) và tỷ số (ratio), và giải thích khi nào dùng mỗi loại.
3. hiểu các khái niệm tử vong (mortality), bệnh tật (morbidity) và sinh sản (fertility).
4. biết cách tính các đo lường hữu ích từ dữ liệu tử vong, bệnh tật và sinh sản.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu-14-1" en="14.1 Introduction" vi="14.1 Giới thiệu" />

<Parallel>
<template #en>

The private physician reaches a diagnosis and treatment plan for an individual patient through a case history, a physical examination, and laboratory tests. The community may be thought of as a living, complex organism for which the public health team is the physician. To fill this role, the public health team must use appropriate tools for evaluating community health. Traditionally these tools have been the community's vital statistics: counts of births, deaths, illnesses, and the rates and ratios computed from them.

Epidemiologists study the mechanisms by which diseases and health-related conditions arise and how they are distributed among populations. While physicians diagnose and treat individual patients, epidemiologists and public health professionals also study healthy members of a population and how the ill differ from the well. Vital statistics and epidemiological tools determine the prevalence of a condition at a point in time and the incidence at which new conditions arise. Standard measures of mortality, morbidity, and fertility are explored in this chapter.

Before giving the widely used rates and ratios, we distinguish between the terms rate and ratio.

**1. Rate.** With some exceptions, the term rate refers to calculations involving the frequency of occurrence of some event:

$$Rate = \frac{a}{a+b} \times k \tag{14.1.1}$$

where $a$ = the frequency with which an event occurred during a specified period, $a + b$ = the number of persons exposed to the risk of the event during the same period, and $k$ = some base such as 10, 100, 1000, 10,000, or 100,000. The numerator of a rate is a component part of the denominator. The multiplier $k$, called the base, avoids very small numbers and aids comprehension; its value depends on the magnitudes of numerator and denominator.

**2. Ratio.** A ratio is a fraction of the form:

$$Ratio = \frac{c}{d} \times k \tag{14.1.2}$$

where $k$ is a base as defined above and $c$ and $d$ are frequencies of occurrence of some event or item. In a ratio, unlike a rate, the numerator is not a component part of the denominator. Examples are the person–doctor ratio or the person–hospital-bed ratio. The values of $k$ most often used in ratios are 1 and 100.

</template>
<template #vi>

Bác sĩ tư nhân đi đến chẩn đoán và phác đồ điều trị cho từng bệnh nhân qua bệnh sử, khám lâm sàng và các xét nghiệm. Cộng đồng có thể được xem như một cơ thể sống phức tạp mà đội ngũ y tế công cộng là người thầy thuốc. Để làm trên vai trò này, đội ngũ y tế công cộng phải dùng các công cụ phù hợp để đánh giá sức khỏe cộng đồng. Theo truyền thống, các công cụ đó là thống kê sinh tử (vital statistics) của cộng đồng: số ca sinh, ca tử vong, ca bệnh, cùng các tỷ suất và tỷ số tính từ chúng.

Các nhà dịch tễ học nghiên cứu cơ chế phát sinh bệnh tật và các tình trạng liên quan đến sức khỏe cùng cách chúng phân bố giữa các quần thể. Trong khi bác sĩ chẩn đoán và điều trị từng bệnh nhân, các nhà dịch tễ học và chuyên gia y tế công cộng cần nghiên cứu những thành viên khỏe mạnh của quần thể và sự khác biệt giữa người bệnh với người không bệnh. Thống kê sinh tử và các công cụ dịch tễ học được dùng để xác định hiện mắc (prevalence) của một tình trạng tại một thời điểm và mới mắc (incidence) khi các ca mới phát sinh. Các đo lường chuẩn về tử vong, bệnh tật và sinh sản được khảo sát trong chương này.

Trước khi trình bày các tỷ suất và tỷ số thông dụng, ta phân biệt hai thuật ngữ tỷ suất (rate) và tỷ số (ratio).

**1. Tỷ suất (Rate).** Trừ một số ngoại lệ, thuật ngữ tỷ suất thường chỉ các phép tính liên quan đến tần số xuất hiện của một biến cố:

$$Rate = \frac{a}{a+b} \times k \tag{14.1.1}$$

trong đó $a$ = tần số biến cố đã xảy ra trong một khoảng thời gian xác định, $a + b$ = số người có nguy cơ gặp biến cố trong cùng thời gian, và $k$ = một cơ số (base) như 10, 100, 1000, 10 000 hay 100 000. Tử số của một tỷ suất là một bộ phận của mẫu số. Thừa số $k$, gọi là cơ số, giáp tránh các số quá nhỏ và dễ hiểu hơn; giá trị của nó tùy thuộc độ lớn của tử số và mẫu số.

**2. Tỷ số (Ratio).** Tỷ số là một phân số có dạng:

$$Ratio = \frac{c}{d} \times k \tag{14.1.2}$$

trong đó $k$ là cơ số như đã định nghĩa, còn $c$ và $d$ là tần số xuất hiện của một biến cố hay một đối tượng nào đó. Ở tỷ số, khác với tỷ suất, tử số không phải là một bộ phận của mẫu số. Ví dụ: tỷ số người–bác sĩ hay tỷ số người–giường bệnh của một vùng địa lý. Các giá trị $k$ dùng thường xuyên nhất trong tỷ số là 1 và 100.

</template>
</Parallel>

<BiHeading anchor="ty-suat-tu-vong-14-2" en="14.2 Death Rates and Ratios" vi="14.2 Tỷ suất và tỷ số tử vong" />

<Parallel>
<template #en>

Death rates express the relative frequency of death within a specified interval in a specific population. The denominator is the population at risk; the numerator counts only deaths occurring in the population specified by the denominator.

**1. Annual crude death rate:**

$$\text{Crude death rate} = \frac{\text{total deaths during year}}{\text{total population as of July 1}} \times k$$

with $k$ usually 1000. This is the most widely used measure of overall community health. Comparing crude death rates of two communities is hazardous unless they are comparable in characteristics influencing mortality — age, race, sex, socioeconomic status. Adjustments may reconcile such differences; the same caution applies when comparing one community across two years.

**2. Annual specific death rates:**

$$\text{Specific death rate} = \frac{\text{deaths in a specific subgroup during a year}}{\text{population in the subgroup as of July 1}} \times k$$

with $k$ usually 1000. Subgroups may be defined by sex, race, and age, or by several characteristics at once (e.g. white males — a race–sex specific rate). Cause-specific death rates include in the numerator only deaths from a particular cause (cancer, heart disease, accidents); because the resulting fraction is small, $k$ is usually 100,000 or 1,000,000.

**3. Adjusted (standardized) death rates.** The crude rate does not reflect population composition. Specific rates describe segments individually, but their great number overwhelms any overall impression. What is wanted is a single figure measuring mortality forces while holding constant compositional factors such as age, race, or sex. Such an adjusted rate is most commonly obtained by the **direct method**: apply the observed specific rates of the population of interest to a standard population, compute the expected deaths, and form an overall rate — what the rate would be if the population of interest had the standard composition. The method also applies to other rates (e.g. adjusted birth rates). Populations adjusted the same way are directly comparable. The U.S. population at the last decennial census is frequently used as the standard; a population of 1,000,000 reflecting the standard composition (the "standard million") is customary.

</template>
<template #vi>

Các tỷ suất tử vong diễn tả tần số tương đối của tử vong trong một khoảng thời gian xác định ở một quần thể cụ thể. Mẫu số là quần thể có nguy cơ (population at risk); tử số chỉ đếm các ca tử vong xảy ra trong quần thể mà mẫu số đã xác định.

**1. Tỷ suất tử vong thô hằng năm (annual crude death rate):**

$$\text{Tỷ suất tử vong thô} = \frac{\text{tổng số ca tử vong trong năm}}{\text{tổng dân số tại thời điểm 1 tháng 7}} \times k$$

với $k$ thường bằng 1000. Đâyy là đo lường thông dụng nhất về sức khỏe chung của cộng đồng. So sánh tỷ suất tử vong thô của hai cộng đồng rất rủi ro, trừ khi biết chúng tương đồng về các đặc tính ảnh hưởng đến tử vong — tuổi, chủng tộc, giới tính, tình trạng kinh tế–xã hội. Có thể hiệu chỉnh để dung hòa các khác biệt; cũng thận trọng đã khi so sánh một cộng đồng qua hai năm khác nhau.

**2. Tỷ suất tử vong đặc trưng hằng năm (annual specific death rates):**

$$\text{Tỷ suất tử vong đặc trưng} = \frac{\text{số ca tử vong trong phân nhóm đặc trưng trong năm}}{\text{dân số của phân nhóm tại thời điểm 1 tháng 7}} \times k$$

với $k$ thường bằng 1000. Phân nhóm có thể xác định theo giới tính, chủng tộc, tuổi, hoặc nhiều đặc tính cùng lúcc (và dụ nam giới da trắng — tỷ suất đặc trưng theo chủng tộc–giới tính). Tỷ suất tử vong đặc trưng theo nguyên nhân chỉ đưa vào tử số các ca tử vong do một nguyên nhân cụ thể (ung thư, bệnh tim, tai nạn); và phân số thu được nhỏ nên $k$ thường là 100 000 hoặc 1 000 000.

**3. Tỷ suất tử vong hiệu chỉnh (chuẩn hóa) [adjusted/standardized death rates].** Tỷ suất thô không phản ánh cơ cấu quần thể. Các tỷ suất đặc trưng mô tả từng đoạn riêng lẻ, nhưng số lượng quá nhiều khiến ta khó có ấn tượng tổng thể. Điều cần là một con số duy nhất đo sức ép tử vong trong khi giữ không đổi một hay nhiều yếu tố cơ cấu như tuổi, chủng tộc hay giới tính. Con số đã, gọi là tỷ suất hiệu chỉnh, thường thu được bằng **phương pháp trực tiếp (direct method)**: Áp các tỷ suất đặc trưng quan sát ở quần thể quan tâm vào một quần thể chuẩn, tính số ca tử vong kỳ vọng, rồi lập tỷ suất chung — tức tỷ suất mà quần thể quan tâm sẽ có nếu nó cùng cơ cấu với quần thể chuẩn. Phương phép này cũng dùng cho các tỷ suất hiệu chỉnh khác (và dụ tỷ suất sinh hiệu chỉnh). Các quần thể cùng hiệu chỉnh theo một chuẩn thô so sánh trực tiếp được với nhau. Dân số Hoa Kỳ tại kỳ tổng điều tra thập niên gần nhất thường được dùng làm chuẩn; con số 1 000 000 người phản ánh cơ cấu chuẩn (gọi là "standard million" — triệu chuẩn) là quy ước thông dụng.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 14.2.1 (age-adjusted death rate, Georgia 2000, direct method).** The 2000 crude death rate for Georgia was 7.8 per 1000. Using the 2000 U.S. census as the standard population, the age-adjusted rate answers: what death rate would Georgia have had with the U.S. age composition?

Steps: (1) list the population of interest by age group; (2) list deaths by age group; (3) age-specific rate = deaths / population × 100,000; (4) list the standard population by age group (each U.S. group / 281,421,906 × 1,000,000 — e.g. 19,175,798 / 281,421,906 × 1,000,000 = 68,139 for ages 0–4); (5) expected deaths = specific rate × standard population / 100,000; (6) sum expected deaths; (7) adjusted rate = total expected deaths / total standard population × 1000.

| Age (years) | Georgia population | Deaths | Age-specific rate (per 100,000) | Standard population (U.S. 2000) | Expected deaths |
|---|---|---|---|---|---|
| 0–4 | 595,150 | 1,299 | 218.3 | 68,139 | 149 |
| 5–9 | 615,584 | 101 | 16.4 | 73,020 | 12 |
| 10–14 | 607,759 | 136 | 22.4 | 72,944 | 16 |
| 15–19 | 596,277 | 447 | 75.0 | 71,849 | 54 |
| 20–44 | 3,244,960 | 5,185 | 159.8 | 369,567 | 591 |
| 45–64 | 1,741,448 | 13,092 | 751.8 | 220,141 | 1,655 |
| 65 and over | 785,275 | 43,397 | 5526.3 | 124,339 | 6,871 |
| Total | 8,186,453 | 63,657 | — | 1,000,000 | 9,348 |

Adjusted rate = 9,348 / 1,000,000 × 1000 = 9.3 per 1000 — about 1.5 per 1000 above the crude rate of 7.8, reflecting that Georgia's 2000 population was slightly younger than the U.S. as a whole (9.6% aged 65+ in Georgia vs. 12.4% nationally).

</template>
<template #vi>

**Ví dụ 14.2.1 (tỷ suất tử vong hiệu chỉnh theo tuổi, Georgia 2000, phương pháp trực tiếp).** Tỷ suất tử vong thô năm 2000 của Georgia là 7,8 trên 1000 dân. Dâng tổng điều tra dân số Hoa Kỳ 2000 làm quần thể chuẩn, tỷ suất hiệu chỉnh trả lời: Georgia sẽ có tỷ suất tử vong bao nhiêu nếu cùng cơ cấu tuổi với Hoa Kỳ?

Các bước: (1) liệt kê dân số quan tâm theo nhóm tuổi; (2) liệt kê số ca tử vong theo nhóm tuổi; (3) tỷ suất đặc trưng theo tuổi = số ca tử vong / dân số × 100 000; (4) liệt kê quần thể chuẩn theo nhóm tuổi (mỗi nhóm của Hoa Kỳ / 281 421 906 × 1 000 000 — và dụ 19 175 798 / 281 421 906 × 1 000 000 = 68 139 cho nhóm 0–4 tuổi); (5) số ca tử vong kỳ vọng = tỷ suất đặc trưng × quần thể chuẩn / 100 000; (6) cộng tổng số ca kỳ vọng; (7) tỷ suất hiệu chỉnh = tổng số ca kỳ vọng / tổng quần thể chuẩn × 1000.

| Tuổi | Dân số Georgia | Số ca tử vong | Tỷ suất đặc trưng theo tuổi (trên 100 000) | Quần thể chuẩn (Hoa Kỳ 2000) | Số ca tử vong kỳ vọng |
|---|---|---|---|---|---|
| 0–4 | 595 150 | 1 299 | 218,3 | 68 139 | 149 |
| 5–9 | 615 584 | 101 | 16,4 | 73 020 | 12 |
| 10–14 | 607 759 | 136 | 22,4 | 72 944 | 16 |
| 15–19 | 596 277 | 447 | 75,0 | 71 849 | 54 |
| 20–44 | 3 244 960 | 5 185 | 159,8 | 369 567 | 591 |
| 45–64 | 1 741 448 | 13 092 | 751,8 | 220 141 | 1 655 |
| 65 trở lên | 785 275 | 43 397 | 5526,3 | 124 339 | 6 871 |
| Tổng | 8 186 453 | 63 657 | — | 1 000 000 | 9 348 |

Tỷ suất hiệu chỉnh = 9 348 / 1 000 000 × 1000 = 9,3 trên 1000 — cao hơn tỷ suất thô 7,8 khoảng 1,5 trên 1000, phản ánh dân số Georgia năm 2000 hơi trẻ hơn cả nước (9,6% từ 65 tuổi trở lên ở Georgia so với 12,4% toàn quốc).

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

**4. Maternal mortality rate:**

$$\text{Maternal mortality rate} = \frac{\text{deaths from puerperal causes during a year}}{\text{total live births during the year}} \times k$$

with $k$ = 1000 or 100,000. The ideal denominator — the number of women pregnant during the year — cannot be determined. A puerperal death is one ascribable to some phase of childbearing. Because the U.S. rate has declined, $k$ = 100,000 is now more convenient domestically (in some countries $k$ = 1000 remains convenient). The decline has also reduced its power to discriminate among communities with different quality of care. Limitations: (a) fetal deaths are excluded from the denominator, inflating the rate; (b) a maternal death counts once even with twins or higher multiples, enlarging the denominator and shrinking the rate; (c) under-registration of live births shrinks the denominator and inflates the rate; (d) a maternal death may fall in a later year than the birth, though transfers usually balance out.

**5. Infant mortality rate:**

$$\text{Infant mortality rate} = \frac{\text{deaths under 1 year of age during a year}}{\text{total live births during the year}} \times k, \quad k = 1000$$

Limitations resemble those of the maternal rate: many infants dying in a calendar year were born the previous year, and many born in a given year die the next. With a stable birth rate this is minor; in rapid change, allocate infant deaths to the birth year before computing the rate.

**6. Neonatal mortality rate:**

$$\text{Neonatal mortality rate} = \frac{\text{deaths under 28 days of age during a year}}{\text{total live births during the year}} \times k, \quad k = 1000$$

**7. Fetal death rate:**

$$\text{Fetal death rate} = \frac{\text{total fetal deaths during a year}}{\text{total deliveries during the year}} \times k, \quad k = 1000$$

A fetal death is a product of conception showing no sign of life after complete birth. Problems: reporting areas differ in the minimum gestation required for reporting, and the rate ignores how hard a community is trying to reproduce.

**8. Fetal death ratio:**

$$\text{Fetal death ratio} = \frac{\text{total fetal deaths during a year}}{\text{total live births during the year}} \times k, \quad k = 100 \text{ or } 1000$$

Some authorities would add fetal deaths to the denominator to cover all pregnancies, but incomplete fetal-death reporting argues against it.

**9. Perinatal mortality rate.** Late fetal deaths and early neonatal deaths often share causes, so they are combined:

$$\text{Perinatal mortality rate} = \frac{(\text{fetal deaths} \geq 28 \text{ weeks}) + (\text{infant deaths under 7 days})}{(\text{fetal deaths} \geq 28 \text{ weeks}) + (\text{live births})} \times k, \quad k = 1000$$

**10. Cause-of-death ratio:**

$$\text{Cause-of-death ratio} = \frac{\text{deaths from a specific disease during a year}}{\text{deaths from all causes during the year}} \times k, \quad k = 100$$

It measures the relative importance of one cause, but compare communities cautiously: a high ratio may reflect low mortality from other causes.

**11. Proportional mortality ratio:**

$$\text{Proportional mortality ratio} = \frac{\text{deaths in a particular subgroup}}{\text{total deaths}} \times k, \quad k = 100$$

The subgroup is usually an age class (e.g. 50 years and over) or a cause category (e.g. accidents). It has been proposed as a single index for comparing overall community health.

</template>
<template #vi>

**4. Tỷ suất tử vong mẹ (maternal mortality rate):**

$$\text{Tỷ suất tử vong mẹ} = \frac{\text{số ca tử vong do nguyên nhân sản khoa trong năm}}{\text{tổng số ca sinh sống trong năm}} \times k$$

với $k$ = 1000 hoặc 100 000. Mẫu số là tưởng — số phụ nữ mang thai trong năm — không thể xác định. Tử vong do nguyên nhân sản khoa (puerperal) là ca tử vong quy được cho một giai đoạn nào đó của sinh đẻ. Và tỷ suất này ở Hoa Kỳ đã giảm nên dùng $k$ = 100 000 thuận tiện hơn trong nước (ở một số nước $k$ = 1000 vẫn thuận tiện). Sự giảm này cũng làm giảm khả năng phân biệt giữa các cộng đồng có chất lượng chăm sóc khác nhau. Hạn chế: (a) thai chết lưu không tính vào mẫu số nên tỷ suất bị thổi phồng; (b) một ca tử vong mẹ chỉ đếm một lần dù sinh đãi hay sinh đa thai, làm mẫu số quá lớn và tỷ suất quá nhỏ; (c) đăng kê thiếu ca sinh sống làm mẫu số quá nhỏ và tỷ suất quá lớn; (d) ca tử vong mẹ có thể rơi vào năm sau năm sinh, dù đa số các chuyển giao cân bằng nhau trong một năm.

**5. Tỷ suất tử vong trẻ em dưới 1 tuổi (infant mortality rate):**

$$\text{Tỷ suất tử vong trẻ em} = \frac{\text{số ca tử vong dưới 1 tuổi trong năm}}{\text{tổng số ca sinh sống trong năm}} \times k, \quad k = 1000$$

Hạn chế tương tự tỷ suất tử vong mẹ: nhiều trẻ tử vong trong một năm dương lịch sinh từ năm trước, và nhiều trẻ sinh trong năm đã tử vong vào năm sau. Với tỷ suất sinh ổn định thì vấn đề không nghiêm trọng; khi biến động nhanh, nên quy các ca tử vong về năm sinh của trẻ trước khi tính.

**6. Tỷ suất tử vong sơ sinh (neonatal mortality rate):**

$$\text{Tỷ suất tử vong sơ sinh} = \frac{\text{số ca tử vong dưới 28 ngày tuổi trong năm}}{\text{tổng số ca sinh sống trong năm}} \times k, \quad k = 1000$$

**7. Tỷ suất thai chết lưu (fetal death rate):**

$$\text{Tỷ suất thai chết lưu} = \frac{\text{tổng số thai chết lưu trong năm}}{\text{tổng số cuộc đẻ trong năm}} \times k, \quad k = 1000$$

Thai chết lưu (fetal death) là thai nhi không còn dấu hiệu sống sau khi sổ hoàn toàn. Khó khăn: các vùng báo cáo khác nhau về tuổi thai tối thiểu phải báo cáo, và tỷ suất này không tính đến mức độ cộng đồng đang cố sinh sản.

**8. Tỷ số thai chết lưu (fetal death ratio):**

$$\text{Tỷ số thai chết lưu} = \frac{\text{tổng số thai chết lưu trong năm}}{\text{tổng số ca sinh sống trong năm}} \times k, \quad k = 100 \text{ hoặc } 1000$$

Một số tác giả đề xuất cộng thai chết lưu vào mẫu số để bao phủ mọi thai kỳ, nhưng báo cáo thai chết lưu không đầy đủ là lý do phản đối.

**9. Tỷ suất tử vong chu sinh (perinatal mortality rate).** Thai chết lưu muộn và tử vong sơ sinh sớm thường cùng nguyên nhân nên được gộp lại:

$$\text{Tỷ suất tử vong chu sinh} = \frac{(\text{thai chết lưu} \geq 28 \text{ tuần}) + (\text{trẻ tử vong dưới 7 ngày tuổi})}{(\text{thai chết lưu} \geq 28 \text{ tuần}) + (\text{ca sinh sống})} \times k, \quad k = 1000$$

**10. Tỷ số tử vong theo nguyên nhân (cause-of-death ratio):**

$$\text{Tỷ số tử vong theo nguyên nhân} = \frac{\text{số ca tử vong do một bệnh cụ thể trong năm}}{\text{số ca tử vong do mọi nguyên nhân trong năm}} \times k, \quad k = 100$$

Chỉ số này đo tầm quan trọng tương đối của một nguyên nhân, nhưng khi so sánh các cộng đồng cần thận trọng: tỷ số cao có thể chỉ và tử vong do các nguyên nhân khác thấp.

**11. Tỷ số tử vong theo tỷ lệ (proportional mortality ratio):**

$$\text{Tỷ số tử vong theo tỷ lệ} = \frac{\text{số ca tử vong trong một phân nhóm cụ thể}}{\text{tổng số ca tử vong}} \times k, \quad k = 100$$

Phân nhóm thường là một nhóm tuổi (và dụ từ 50 tuổi trở lên) hay một nhóm nguyên nhân (và dụ tai nạn). Chỉ số này từng được đề xuất như một thước đo duy nhất để so sánh tình trạng sức khỏe chung giữa các cộng đồng.

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected end-of-section exercises (see the textbook for full data tables): 14.2.1 (Clayton County, Georgia 2000 — crude, race-specific, infant, neonatal, fetal-death, and cause-of-death measures); 14.2.2 (1999 age-adjusted death rate for Georgia with the Example 14.2.1 standard); 14.2.3–14.2.4 (North Carolina 2000 age-adjusted and race-specific rates and ratios).

</template>
<template #vi>

Các bài tập cuối mục chọn lọc (xem bảng số liệu đầy đủ trong sách): 14.2.1 (Quận Clayton, Georgia 2000 — tỷ suất thô, đặc trưng theo chủng tộc, tử vong trẻ em, tử vong sơ sinh, thai chết lưu và tử vong theo nguyên nhân); 14.2.2 (tỷ suất tử vong hiệu chỉnh theo tuổi năm 1999 của Georgia với cùng quần thể chuẩn của Ví dụ 14.2.1); 14.2.3–14.2.4 (tỷ suất hiệu chỉnh theo tuổi và các tỷ suất/tỷ số theo chủng tộc của North Carolina 2000).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="do-luong-sinh-san-14-3" en="14.3 Measures of Fertility" vi="14.3 Các đo lường sinh sản" />

<Parallel>
<template #en>

Fertility here means the actual bearing of children (fecundity is the capacity to bear them). Childbearing rates guide planning of services for mothers, infants, and children. Six basic measures follow; Georgia 2000 figures illustrate them (total births 132,286; total population 8,186,453; women 10–54: 2,749,066).

**1. Crude birth rate:** live births / total July-1 population × 1000 = 132,286 / 8,186,453 × 1000 = 16.2. **2. General fertility rate:** live births / women of childbearing age (15–44 or 15–49; here 10–54) × 1000 = 132,286 / 2,749,066 × 1000 = 48.1. **3. Age-specific fertility rate:** births to women of a given age / women of that age × 1000 (e.g. 20–24: 36,512 / 285,733 × 1000 = 127.8). **4. Total fertility rate:** sum over age groups of (age-specific rate × interval width) — here 2,152.5 per 1000 women, i.e. about 2.15 children per woman. **5. Cumulative fertility rate:** the same accumulation stopped at any desired age (the last entry is the total rate). **6. Standardized general fertility rate:** apply the observed age-specific rates to a standard female population (2000 U.S. females rescaled to 1,000,000; expected births 46,931), giving 46,931 / 1,000,000 × 1000 = 46.9.

| Woman's age | Women (Georgia) | Births | Age-specific rate (per 1000) | Expected births (standard) | Cumulative fertility |
|---|---|---|---|---|---|
| 10–14 | 296,114 | 396 | 1.3 | 146 | 6.7 |
| 15–19 | 286,463 | 17,915 | 62.5 | 6,927 | 319.4 |
| 20–24 | 285,733 | 36,512 | 127.8 | 13,285 | 958.3 |
| 25–29 | 316,000 | 35,206 | 111.4 | 11,835 | 1,515.4 |
| 30–34 | 326,709 | 27,168 | 83.2 | 9,355 | 1,931.1 |
| 35–39 | 350,943 | 12,685 | 36.1 | 4,493 | 2,111.9 |
| 40–54 | 887,104 | 2,404 | 2.7 | 890 | 2,152.5 |
| Total | 2,749,066 | 132,286 | — | 46,931 | — |

</template>
<template #vi>

Sinh sản (fertility) là việc sinh con thực tế (khả năng sinh con gọi là fecundity). Mức sinh giúp hoạch định dịch vụ cho bà mẹ và trẻ em. Sáu đo lường cơ bản minh họa bằng số liệu Georgia 2000 (sinh sống 132 286; dân số 8 186 453; phụ nữ 10–54: 2 749 066).

**1. Tỷ suất sinh thô:** sinh sống / dân số tại 1 tháng 7 × 1000 = 132 286 / 8 186 453 × 1000 = 16,2. **2. Tỷ suất sinh chung:** sinh sống / phụ nữ trong độ tuổi sinh đẻ × 1000 = 132 286 / 2 749 066 × 1000 = 48,1. **3. Tỷ suất sinh đặc trưng theo tuổi:** ca sinh của một độ tuổi / phụ nữ độ tuổi đã × 1000 (và dụ 20–24: 36 512 / 285 733 × 1000 = 127,8). **4. Tổng tỷ suất sinh:** cộng dồn (tỷ suất đặc trưng × độ rộng khoảng tuổi) — ở đãy 2 152,5 trên 1000 phụ nữ, tức khoảng 2,15 con/phụ nữ. **5. Tỷ suất sinh tích lũy:** cộng dồn tương tự, dừng ở nhóm tuổi mong muốn (mục cuối là tổng tỷ suất sinh). **6. Tỷ suất sinh chung chuẩn hóa:** Áp tỷ suất đặc trưng vào quần thể nữ chuẩn (nữ Hoa Kỳ 2000 quy về 1 000 000; sinh kỳ vọng 46 931), cho 46 931 / 1 000 000 × 1000 = 46,9.

| Tuổi của mẹ | Phụ nữ (Georgia) | Ca sinh | Tỷ suất đặc trưng (trên 1000) | Sinh kỳ vọng (chuẩn) | Sinh tích lũy |
|---|---|---|---|---|---|
| 10–14 | 296 114 | 396 | 1,3 | 146 | 6,7 |
| 15–19 | 286 463 | 17 915 | 62,5 | 6 927 | 319,4 |
| 20–24 | 285 733 | 36 512 | 127,8 | 13 285 | 958,3 |
| 25–29 | 316 000 | 35 206 | 111,4 | 11 835 | 1 515,4 |
| 30–34 | 326 709 | 27 168 | 83,2 | 9 355 | 1 931,1 |
| 35–39 | 350 943 | 12 685 | 36,1 | 4 493 | 2 111,9 |
| 40–54 | 887 104 | 2 404 | 2,7 | 890 | 2 152,5 |
| Tổng | 2 749 066 | 132 286 | — | 46 931 | — |

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises: 14.3.1 (Georgia 2001 age-specific, total, cumulative, standardized rates); 14.3.2 (Georgia 2001 crude and general fertility); 14.3.3 (same for North Carolina 2000 with comparison).

</template>
<template #vi>

Bài tập chọn lọc: 14.3.1 (Georgia 2001: đặc trưng theo tuổi, tổng, tích lũy, chuẩn hóa); 14.3.2 (Georgia 2001: sinh thô và sinh chung); 14.3.3 (tương tự cho North Carolina 2000 kèm so sánh).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="do-luong-benh-tat-14-4" en="14.4 Measures of Morbidity" vi="14.4 Các đo lường bệnh tật" />

<Parallel>
<template #en>

Morbidity is the community's status with respect to disease. Morbidity data are less complete than birth and death data because of incomplete reporting and differing state laws. The two most used measures are incidence and prevalence.

**1. Incidence rate:** new cases of a specific disease during a year / July-1 population × $k$ ($k$ = 1000 when convenient; 100 for common diseases; 10,000 or 100,000 for rare ones). It tracks how fast new cases arise and guides prevention; meaningful for chronic and acute diseases alike.

**2. Prevalence rate** (really a ratio): all cases at a given point in time / population at that time × $k$ (same choice of $k$). Especially useful for chronic diseases, but computable for acute ones too.

**3. Case-fatality ratio:** deaths from a disease / cases of the disease × $k$, $k$ = 100. The period is arbitrary (several years for an endemic disease). It is the probability of dying once the disease is contracted — a measure of seriousness — and judges a treatment program.

**4. Immaturity ratio:** live births under 2500 g during a year / all live births during the year × $k$, $k$ = 100.

**5. Secondary attack rate:** additional cases among contacts of a primary case within the maximum incubation period / susceptible contacts × $k$, $k$ = 100. It measures spread in closed groups (household, classroom).

</template>
<template #vi>

Bệnh tật (morbidity) là tình trạng của cộng đồng xét về bệnh. Dữ liệu bệnh tật kém đầy đủ hơn dữ liệu sinh–tử và báo cáo thiếu và luật báo cáo khác nhau giữa các bang. Hai đo lường dùng nhiều nhất là mới mắc và hiện mắc.

**1. Tỷ suất mới mắc (incidence rate):** ca mới của một bệnh trong năm / dân số tại 1 tháng 7 × $k$ ($k$ = 1000 khi thuận tiện; 100 cho bệnh phổ biến; 10 000 hoặc 100 000 cho bệnh hiếm). Nó theo dõi tốc độ phát sinh ca mới và định hướng phâng ngừa; có × nghĩa với cả bệnh mạn tính lẫn cấp tính.

**2. Tỷ suất hiện mắc (prevalence rate)** (thực chất là tỷ số): tổng ca bệnh tại một thời điểm / dân số tại thời điểm đã × $k$. Đặc biệt hữu ích với bệnh mạn tính, nhưng cũng tính được cho bệnh cấp tính.

**3. Tỷ số tử vong trên ca bệnh (case-fatality ratio):** tử vong do một bệnh / ca mắc bệnh đã × $k$, $k$ = 100. Khoảng thời gian tùy × (vài năm với bệnh lưu hành). Đây là xác suất tử vong sau khi mắc bệnh — thước đo mức độ nghiêm trọng — và dùng đánh giá chương trình điều trị.

**4. Tỷ số nhẹ cân (immaturity ratio):** ca sinh sống dưới 2500 g trong năm / tổng ca sinh sống trong năm × $k$, $k$ = 100.

**5. Tỷ suất tấn công thứ phát (secondary attack rate):** ca thứ phát trong người tiếp xác với ca nguyên phát trong thời gian ủ bệnh tối đa / số người tiếp xác còn cảm nhiễm × $k$, $k$ = 100. Nó đo sự lây lan trong nhóm kín (hộ gia đình, lớp học).

</template>
</Parallel>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Exercise 14.4.1 (selected): (a) immaturity ratios, Georgia district (1997: 504/6927; 2001: 675/8336); (b) smoking prevalence-type measures, Nevada vs. U.S. (1999); (c) AIDS incidence, U.S. 2000 (40,758 new cases / 281,421,906). Review exercises 9–14 (North Carolina, New York, Georgia, U.S. computations) are summarized in the Summary — full tables are in the textbook.

</template>
<template #vi>

Bài tập 14.4.1 (chọn lọc): (a) tỷ số nhẹ cân, một khu y tế Georgia (1997: 504/6927; 2001: 675/8336); (b) đo lường dạng hiện mắc về hút thuốc, Nevada so với toàn quốc (1999); (c) mới mắc AIDS, Hoa Kỳ 2000 (40 758 ca mới / 281 421 906 dân). Các bài ôn tập 9–14 (North Carolina, New York, Georgia, Hoa Kỳ) được tóm tắt trong Tóm tắt — bảng đầy đủ xem trong sách.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tom-tat-14-5" en="14.5 Summary" vi="14.5 Tóm tắt" />

<Parallel>
<template #en>

This chapter covers rates and ratios for studying community health — births, deaths, and morbidity.

- A rate has its numerator contained in its denominator ($a/(a+b) \times k$); a ratio does not ($c/d \times k$).
- Mortality: crude death rate ($k$ = 1000); specific rates (cause-specific $k$ = 100,000+); age-adjusted rate by the direct method with a standard million; maternal, infant, neonatal, fetal-death (rate vs. ratio), perinatal, cause-of-death, and proportional mortality measures.
- Fertility (Georgia 2000): crude birth rate 16.2; general fertility rate 48.1; age-specific rates; total fertility rate 2,152.5; cumulative fertility rate; age-standardized general fertility rate 46.9.
- Morbidity: incidence (new cases), prevalence (existing cases), case-fatality ratio, immaturity ratio, secondary attack rate.
- Coverage note: worked Example 14.2.1 and Table 14.3.1 are fully translated with complete figures; exercise/review data tables are summarized, not fully reproduced — consult the textbook. Further reading: Kittleson (1996), Smith (1992).

</template>
<template #vi>

Chương này trình bày các tỷ suất và tỷ số nghiên cứu sức khỏe cộng đồng — sinh, tử và bệnh tật.

- Tỷ suất có tử số nằm trong mẫu số ($a/(a+b) \times k$); tỷ số thô không ($c/d \times k$).
- Tử vong: tỷ suất tử vong thô ($k$ = 1000); tỷ suất đặc trưng (theo nguyên nhân $k$ = 100 000 trở lên); tỷ suất hiệu chỉnh theo tuổi bằng phương pháp trực tiếp với triệu chuẩn; tử vong mẹ, tử vong trẻ em, tử vong sơ sinh, thai chết lưu (phân biệt tỷ suất với tỷ số), tử vong chu sinh, tử vong theo nguyên nhân và tử vong theo tỷ lệ.
- Sinh sản (Georgia 2000): sinh thô 16,2; sinh chung 48,1; đặc trưng theo tuổi; tổng tỷ suất sinh 2 152,5; sinh tích lũy; sinh chung chuẩn hóa theo tuổi 46,9.
- Bệnh tật: mới mắc (ca mới), hiện mắc (ca hiện có), tử vong trên ca bệnh, nhẹ cân, tấn công thứ phát.
- Ghi chú coverage: Ví dụ 14.2.1 và Bảng 14.3.1 đã dịch đầy đủ số liệu; các bảng bài tập/ôn tập chỉ tóm tắt, không sao chÁp toàn bộ — xem sách giáo trình. Đọc thêm: Kittleson (1996), Smith (1992).

</template>
</Parallel>
