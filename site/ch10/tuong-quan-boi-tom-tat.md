---
title: "Chapter 10 (continued): Multiple Correlation and Summary"
description: "Chương 10 (tiếp): mô hình tương quan bội, tương quan riêng phần, tóm tắt chương và câu hỏi ôn tập"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hồi quy bội</span><span class=\"nav-en\">Multiple Regression</span></span>"
  link: "/ch10/hoi-quy-boi"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 11</span><span class=\"nav-en\">Chapter 11</span></span>"
  link: "/ch11/hoi-quy-mo-rong"
---

<BiHeading :level="1" anchor="chuong-10-tiep" en="Chapter 10 (continued): Multiple Correlation and Summary" vi="Chương 10 (tiếp): Tương quan bội và tóm tắt" />

<BiHeading anchor="mo-hinh-tuong-quan-boi-10-6" en="10.6 The Multiple Correlation Model" vi="10.6 Mô hình tương quan bội" />

<Parallel>
<template #en>

While regression analysis is concerned with the form of the relationship, correlation analysis measures the strength of the relationship — also in the multivariable case. The correlation model is

$$y_j = \beta_0 + \beta_1 x_{1j} + \cdots + \beta_k x_{kj} + \varepsilon_j \tag{10.6.1}$$

which looks like the multiple regression model, but with one important distinction: in the regression model the $X_i$ are nonrandom, whereas in the correlation model the $X_i$ are random variables — there is a joint distribution of Y and the $X_i$ (a multivariate distribution), and any variable may play the role of Y. Typically, random samples of units of association are drawn, a least-squares plane or hyperplane is fitted as in Section 10.3, and it may be used for estimation and prediction. If the joint distribution of Y and the $X_i$ is multivariate normal, sample measures of association may be computed and inferences drawn.

The Multiple Correlation Coefficient. The multiple correlation coefficient is the square root of the coefficient of multiple determination:

$$R_{y.12\ldots k} = \sqrt{R^2_{y.12\ldots k}} = \sqrt{\frac{\mathrm{SSR}}{\mathrm{SST}}} \tag{10.6.2}$$

It measures the dependence between Y and the $X_i$, and may also be interpreted as the simple correlation between the observed values $y_j$ and the calculated values $\hat{y}_j$. Perfect correspondence gives 1; a complete lack of linear relationship gives 0. It is always given a positive sign. To test $H_0: \rho_{y.12\ldots k} = 0$, compute

$$F = \frac{R^2_{y.12\ldots k}}{1 - R^2_{y.12\ldots k}} \cdot \frac{n-k-1}{k} \tag{10.6.3}$$

compared with $F$ on $k$ and $n-k-1$ d.f. — identical to the test of $H_0: \beta_1 = \cdots = \beta_k = 0$ in Section 10.4.

</template>
<template #vi>

Trong khi phân tích hồi quy quan tâm đến dạng của mối liên hệ thì phân tích tương quan (correlation analysis) đo độ mạnh của mối liên hệ — điều này cũng đúng trong trường hợp nhiều biến. Mô hình tương quan (correlation model) là

$$y_j = \beta_0 + \beta_1 x_{1j} + \cdots + \beta_k x_{kj} + \varepsilon_j \tag{10.6.1}$$

trông giống mô hình hồi quy bội, nhưng có một khác biệt quan trọng: trong mô hình hồi quy các $X_i$ là phi ngẫu nhiên, còn trong mô hình tương quan bội các $X_i$ là biến ngẫu nhiên — tồn tại phân phối đồng thời (joint distribution) của Y và các $X_i$ (một phân phối nhiều chiều — multivariate distribution), và biến nào cũng có thể đóng vai trò Y. Thông thường, người ta rút mẫu ngẫu nhiên các đơn vị kết hợp, khớp một mặt phẳng (hay siêu phẳng) bình phương tối thiểu như ở Mục 10.3, và dùng nó để ước lượng, dự báo. Nếu phân phối đồng thời của Y và các $X_i$ là chuẩn nhiều chiều (multivariate normal), ta có thể tính các thước đo mẫu về mức độ liên kết và rút ra suy luận.

Hệ số tương quan bội. Hệ số tương quan bội (multiple correlation coefficient) là căn bậc hai của hệ số xác định bội:

$$R_{y.12\ldots k} = \sqrt{R^2_{y.12\ldots k}} = \sqrt{\frac{\mathrm{SSR}}{\mathrm{SST}}} \tag{10.6.2}$$

Nó đo mức độ phụ thuộc giữa Y và các $X_i$, và cũng có thể hiểu là hệ số tương quan đơn giữa các giá trị quan sát $y_j$ và các giá trị tính toán $\hat{y}_j$. Tương ứng hoàn hảo cho giá trị 1; hoàn toàn không có liên hệ tuyến tính cho giá trị 0. Hệ số này luôn mang dấu dương. Để kiểm định $H_0: \rho_{y.12\ldots k} = 0$, tính

$$F = \frac{R^2_{y.12\ldots k}}{1 - R^2_{y.12\ldots k}} \cdot \frac{n-k-1}{k} \tag{10.6.3}$$

rồi so với phân phối $F$ với bậc tự do $k$ và $n-k-1$ — trùng với kiểm định $H_0: \beta_1 = \cdots = \beta_k = 0$ ở Mục 10.4.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 10.6.1.** Wang et al. studied toughness (W, Newtons — force for bone fracture) with porosity (P, percent) and collagen network tensile strength (S) in 29 cadaveric human femurs from subjects ages 16–19, free of bone-related pathologies (Table 10.6.1 in the textbook). The MINITAB least-squares equation is $\hat{y} = 35.6 + 1.45 X_1 + 2.40 X_2$ ($S = 27.42$, $R^2 = 29.4\%$, adjusted $24.0\%$; ANOVA $F = 5.42$ on 2 and 26 d.f., $p = 0.011$), so $R_{y.12} = \sqrt{0.294} = 0.542$. Testing $H_0: \rho_{y.12} = 0$ gives $F = 5.41$ (textbook rounding; MINITAB reports 5.42), exceeding the critical value 4.27 at the 0.025 level ($p < 0.025$): fracture force is correlated with porosity and collagen strength in the sampled population.

</template>
<template #vi>

**Ví dụ 10.6.1.** Wang và cộng sự nghiên cứu độ dai (toughness — W, Newton, lực gây gãy xương) theo độ xốp (porosity — P, %) và độ bền kéo của mạng lưới collagen (S) trên 29 xương đùi tử thi của người 16–19 tuổi, không có bệnh lý xương (Bảng 10.6.1 trong sách gốc). Phương trình bình phương tối thiểu từ MINITAB là $\hat{y} = 35{,}6 + 1{,}45 X_1 + 2{,}40 X_2$ ($S = 27{,}42$; $R^2 = 29{,}4\%$, hiệu chỉnh $24{,}0\%$; ANOVA $F = 5{,}42$ với bậc tự do 2 và 26, $p = 0{,}011$), suy ra $R_{y.12} = \sqrt{0{,}294} = 0{,}542$. Kiểm định $H_0: \rho_{y.12} = 0$ cho $F = 5{,}41$ (làm tròn trong sách; MINITAB báo 5,42), vượt giá trị tới hạn 4,27 ở mức 0,025 ($p < 0{,}025$): lực gây gãy xương có tương quan với độ xốp và độ bền mạng lưới collagen trong quần thể được lấy mẫu.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tuong-quan-rieng-phan" en="Partial Correlation" vi="Tương quan riêng phần" />

<Parallel>
<template #en>

A partial correlation coefficient measures the strength of the linear relationship between two variables when the effect of the remaining variables has been removed. For three variables Y, $X_1$, $X_2$, the sample partial correlation between Y and $X_1$ controlling for $X_2$ is written $r_{y1.2}$ (the symbol right of the decimal point is the controlled variable). Its square, the coefficient of partial determination, tells what proportion of the remaining variability in Y is explained by $X_1$ after $X_2$ has explained all it can.

Partial correlations are computed from the simple correlations $r_{y1}$, $r_{y2}$, $r_{12}$ (obtainable by the MINITAB correlation procedure or SPSS):

$$r_{y1.2} = \frac{r_{y1} - r_{y2}\, r_{12}}{\sqrt{1 - r^2_{y2}}\sqrt{1 - r^2_{12}}} \tag{10.6.4}$$

$$r_{y2.1} = \frac{r_{y2} - r_{y1}\, r_{12}}{\sqrt{1 - r^2_{y1}}\sqrt{1 - r^2_{12}}} \tag{10.6.5}$$

$$r_{12.y} = \frac{r_{12} - r_{y1}\, r_{y2}}{\sqrt{1 - r^2_{y1}}\sqrt{1 - r^2_{y2}}} \tag{10.6.6}$$

For Example 10.6.1 the simple correlations are $r_{y1} = 0.043$, $r_{y2} = 0.535$, $r_{12} = -0.080$, giving $r_{y1.2} = 0.102$, $r_{y2.1} = 0.541$, $r_{12.y} = -0.122$. Equivalently, MINITAB session commands obtain each partial correlation as the simple correlation between two sets of residuals (regress each variable on the controlled variable, correlate the residuals); SPSS gives the same coefficients with p values directly.

Testing Hypotheses About Partial Correlation Coefficients. To test $H_0: \rho_{y1.2\ldots k} = 0$, compute

$$t = r_{y1.2\ldots k}\sqrt{\frac{n-k-1}{1 - r^2_{y1.2\ldots k}}} \tag{10.6.7}$$

distributed as Student's t with $n - k - 1$ d.f. For $r_{y1.2} = 0.102$ ($n = 29$, $k = 2$), $t = 0.523$, below the critical $2.0555$ (26 d.f., $\alpha = 0.05$ two-sided; $p = 0.604$): no evidence of correlation between fracture force and porosity after controlling for collagen strength. The other two partial correlations give $p = 0.535$ ($r_{12.y}$) and $p = 0.003$ ($r_{y2.1}$): only the Y–S link survives controlling. Although illustrated for three variables, the concepts extend to four or more variables.

</template>
<template #vi>

Hệ số tương quan riêng phần (partial correlation coefficient) đo độ mạnh của mối liên hệ tuyến tính giữa hai biến khi đã loại trừ ảnh hưởng của các biến còn lại. Với ba biến Y, $X_1$, $X_2$, hệ số tương quan riêng phần mẫu giữa Y và $X_1$ khi kiểm soát (controlling) $X_2$ được ký hiệu $r_{y1.2}$ (ký hiệu bên phải dấu chấm chỉ biến được kiểm soát). Bình phương của nó, hệ số xác định riêng phần (coefficient of partial determination), cho biết $X_1$ giải thích được bao nhiêu phần biến thiên còn lại của Y sau khi $X_2$ đã giải thích hết mức có thể.

Các hệ số tương quan riêng phần tính từ các hệ số tương quan đơn $r_{y1}$, $r_{y2}$, $r_{12}$ (lấy bằng thủ tục correlation của MINITAB hoặc SPSS):

$$r_{y1.2} = \frac{r_{y1} - r_{y2}\, r_{12}}{\sqrt{1 - r^2_{y2}}\sqrt{1 - r^2_{12}}} \tag{10.6.4}$$

$$r_{y2.1} = \frac{r_{y2} - r_{y1}\, r_{12}}{\sqrt{1 - r^2_{y1}}\sqrt{1 - r^2_{12}}} \tag{10.6.5}$$

$$r_{12.y} = \frac{r_{12} - r_{y1}\, r_{y2}}{\sqrt{1 - r^2_{y1}}\sqrt{1 - r^2_{y2}}} \tag{10.6.6}$$

Với Ví dụ 10.6.1, các tương quan đơn là $r_{y1} = 0{,}043$, $r_{y2} = 0{,}535$, $r_{12} = -0{,}080$, cho $r_{y1.2} = 0{,}102$, $r_{y2.1} = 0{,}541$, $r_{12.y} = -0{,}122$. Tương đương, lệnh session của MINITAB tính mỗi tương quan riêng phần như tương quan đơn giữa hai tập phần dư (residuals) (hồi quy từng biến theo biến kiểm soát rồi tương quan các phần dư); SPSS cho cùng các hệ số kèm p value trực tiếp.

Kiểm định giả thuyết về hệ số tương quan riêng phần. Để kiểm định $H_0: \rho_{y1.2\ldots k} = 0$, tính

$$t = r_{y1.2\ldots k}\sqrt{\frac{n-k-1}{1 - r^2_{y1.2\ldots k}}} \tag{10.6.7}$$

phân phối t Student với $n - k - 1$ bậc tự do. Với $r_{y1.2} = 0{,}102$ ($n = 29$, $k = 2$), $t = 0{,}523$, nhỏ hơn giá trị tới hạn $2{,}0555$ (26 bậc tự do, $\alpha = 0{,}05$ hai phía; $p = 0{,}604$): không có bằng chứng về tương quan giữa lực gây gãy và độ xốp sau khi kiểm soát độ bền collagen. Hai tương quan riêng phần còn lại cho $p = 0{,}535$ ($r_{12.y}$) và $p = 0{,}003$ ($r_{y2.1}$): chỉ mối liên hệ Y–S còn ý nghĩa sau kiểm soát. Dù minh họa với ba biến, các khái niệm mở rộng được cho bốn biến trở lên.

</template>
</Parallel>

<BiHeading anchor="bai-tap-10-6" en="Exercises 10.6 (selection)" vi="Bài tập 10.6 (chọn lọc)" />

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

10.6.1 (Anton et al.): four HIV-burden measures on 34 subjects — HIV DNA blood (Y), HIV co-culture blood ($X_1$), HIV DNA rectal tissue ($X_2$), HIV RNA rectal tissue ($X_3$). (a) all pairwise simple correlations; (b) multiple correlation with significance test; (c–f) second-order partial correlations. 10.6.2: height (Y) with radius length ($X_1$) and femur length ($X_2$), $n = 12$. 10.6.3: weight of 15 obese girls (Y) with lean body weight ($X_1$) and caloric intake ($X_2$). 10.6.4: intelligence (Y) with apraxia, lesion volume, aphasia severity ($X_1$–$X_4$), $n = 15$. Test at $\alpha = 0.05$ with p values. Full data tables are in the textbook.

</template>
<template #vi>

10.6.1 (Anton và cộng sự): bốn thước đo gánh nặng HIV trên 34 người — HIV DNA máu (Y), HIV đồng nuôi cấy máu ($X_1$), HIV DNA mô trực tràng ($X_2$), HIV RNA mô trực tràng ($X_3$). (a) mọi tương quan đơn từng cặp; (b) tương quan bội và kiểm định ý nghĩa; (c–f) các tương quan riêng phần bậc hai. 10.6.2: chiều cao (Y) theo chiều dài xương quay ($X_1$) và xương đùi ($X_2$), $n = 12$. 10.6.3: cân nặng của 15 bé gái béo phì (Y) theo khối nạc ($X_1$) và năng lượng ăn vào ($X_2$). 10.6.4: trí tuệ (Y) theo apraxia, thể tích tổn thương, mức độ aphasia ($X_1$–$X_4$), $n = 15$. Kiểm định ở $\alpha = 0{,}05$ kèm p value. Bảng số liệu đầy đủ xem trong sách gốc.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="tom-tat-10-7" en="10.7 Summary" vi="10.7 Tóm tắt" />

<Parallel>
<template #en>

This chapter extends simple linear regression and correlation to the multiple-variable case: least-squares estimation of the regression equation, descriptive measures, significance tests, and uses of the multiple regression equation, plus correlation methods including partial correlation.

- The multiple linear regression model (10.2.1) relates Y to $k$ fixed $X$'s; $\beta_1, \ldots, \beta_k$ are partial regression coefficients (change in Y per unit change in one X with the others held constant).
- The equation is fitted by least squares (10.3.1); with two predictors the fit is a plane (Fig. 10.2.1), with more predictors a hyperplane.
- Fit is measured by $R^2_{y.12\ldots k} = \mathrm{SSR}/\mathrm{SST}$ (10.4.2); overall significance by $F = \mathrm{MSR}/\mathrm{MSE}$; individual coefficients by t tests (10.4.3) with confidence intervals $\hat{\beta}_i \pm t\, s_{\hat{\beta}_i}$.
- The fitted equation serves as an estimating equation (confidence interval, 10.5.2) or a prediction equation (prediction interval, 10.5.3).
- In the correlation model the $X$'s are random (multivariate normal for inference); strength is measured by the multiple correlation $R_{y.12\ldots k}$ (10.6.2, tested by 10.6.3) and by partial correlations (10.6.4–10.6.6, tested by 10.6.7).
- When the assumptions of this and the previous chapter fail, use alternatives such as those in Chapter 13.

</template>
<template #vi>

Chương này mở rộng hồi quy tuyến tính đơn và tương quan sang trường hợp nhiều biến: ước lượng bình phương tối thiểu của phương trình hồi quy, các thước đo mô tả, kiểm định ý nghĩa, cách sử dụng phương trình hồi quy bội, cùng các phương pháp tương quan kể cả tương quan riêng phần.

- Mô hình hồi quy tuyến tính bội (10.2.1) liên hệ Y với $k$ biến X cố định; $\beta_1, \ldots, \beta_k$ là các hệ số hồi quy riêng phần (mức thay đổi của Y khi một X tăng một đơn vị trong khi các X khác giữ nguyên).
- Phương trình được khớp bằng bình phương tối thiểu (10.3.1); với hai biến dự báo, mặt khớp là một mặt phẳng (Hình 10.2.1), với nhiều biến hơn là siêu phẳng.
- Độ phù hợp đo bằng $R^2_{y.12\ldots k} = \mathrm{SSR}/\mathrm{SST}$ (10.4.2); ý nghĩa tổng thể bằng $F = \mathrm{MSR}/\mathrm{MSE}$; từng hệ số bằng kiểm định t (10.4.3) với khoảng tin cậy $\hat{\beta}_i \pm t\, s_{\hat{\beta}_i}$.
- Phương trình đã khớp dùng làm phương trình ước lượng (khoảng tin cậy, 10.5.2) hoặc phương trình dự báo (khoảng dự báo, 10.5.3).
- Trong mô hình tương quan, các X là ngẫu nhiên (chuẩn nhiều chiều để suy luận); độ mạnh đo bằng tương quan bội $R_{y.12\ldots k}$ (10.6.2, kiểm định bằng 10.6.3) và các tương quan riêng phần (10.6.4–10.6.6, kiểm định bằng 10.6.7).
- Khi các giả định của chương này và chương trước không thỏa, dùng các kỹ thuật thay thế như ở Chương 13.

</template>
</Parallel>

<BiHeading anchor="cong-thuc-chuong-10" en="Summary of Formulas for Chapter 10" vi="Tóm tắt công thức Chương 10" />

| No. | Name | Formula |
|---|---|---|
| 10.2.1 | Multiple linear regression model | $y_j = \beta_0 + \beta_1 x_{1j} + \cdots + \beta_k x_{kj} + \varepsilon_j$ |
| 10.2.2 | Two-predictor model | $y_j = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \varepsilon_j$ |
| 10.2.3 | Deviation from the plane | $\varepsilon_j = y_j - \beta_0 - \beta_1 x_{1j} - \beta_2 x_{2j}$ |
| 10.3.1 | Sum of squared residuals | $\sum \varepsilon_j^2 = \sum (y_j - \hat{y}_j)^2$, minimized |
| 10.4.1 | Sum-of-squares partition | $\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$ |
| 10.4.2 | Coefficient of multiple determination | $R^2_{y.12\ldots k} = \mathrm{SSR}/\mathrm{SST}$ |
| 10.4.3 | t test for $\beta_i$ | $t = (\hat{\beta}_i - \beta_{i0})/s_{\hat{\beta}_i}$ |
| 10.5.1 | Fitted (estimation/prediction) equation | $\hat{y}_j = \hat{\beta}_0 + \hat{\beta}_1 x_{1j} + \cdots + \hat{\beta}_k x_{kj}$ |
| 10.5.2 | C.I. for the mean of Y | $\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s_{\hat{y}_j}$ |
| 10.5.3 | P.I. for a particular Y | $\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s'_{\hat{y}_j}$ |
| 10.6.1 | Multiple correlation model | $y_j = \beta_0 + \beta_1 x_{1j} + \cdots + \beta_k x_{kj} + \varepsilon_j$ ($X$'s random) |
| 10.6.2 | Multiple correlation coefficient | $R_{y.12\ldots k} = \sqrt{R^2_{y.12\ldots k}}$ |
| 10.6.3 | F test for $R_{y.12\ldots k}$ | $F = \frac{R^2}{1-R^2}\cdot\frac{n-k-1}{k}$ |
| 10.6.4–10.6.6 | Partial correlations (3 variables) | $r_{12.3} = \dfrac{r_{12}-r_{13}r_{23}}{\sqrt{1-r^2_{13}}\sqrt{1-r^2_{23}}}$ (and permutations) |
| 10.6.7 | t test for partial correlation | $t = r_{y1.2\ldots k}\sqrt{(n-k-1)/(1-r^2_{y1.2\ldots k})}$ |

| Số | Tên | Công thức |
|---|---|---|
| 10.2.1 | Mô hình hồi quy tuyến tính bội | $y_j = \beta_0 + \beta_1 x_{1j} + \cdots + \beta_k x_{kj} + \varepsilon_j$ |
| 10.2.2 | Mô hình hai biến dự báo | $y_j = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \varepsilon_j$ |
| 10.2.3 | Độ lệch so với mặt phẳng | $\varepsilon_j = y_j - \beta_0 - \beta_1 x_{1j} - \beta_2 x_{2j}$ |
| 10.3.1 | Tổng bình phương phần dư | $\sum \varepsilon_j^2 = \sum (y_j - \hat{y}_j)^2$, cực tiểu hóa |
| 10.4.1 | Phân hoạch tổng bình phương | $\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$ |
| 10.4.2 | Hệ số xác định bội | $R^2_{y.12\ldots k} = \mathrm{SSR}/\mathrm{SST}$ |
| 10.4.3 | Kiểm định t cho $\beta_i$ | $t = (\hat{\beta}_i - \beta_{i0})/s_{\hat{\beta}_i}$ |
| 10.5.1 | Phương trình ước lượng/dự báo | $\hat{y}_j = \hat{\beta}_0 + \hat{\beta}_1 x_{1j} + \cdots + \hat{\beta}_k x_{kj}$ |
| 10.5.2 | Khoảng tin cậy cho trung bình Y | $\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s_{\hat{y}_j}$ |
| 10.5.3 | Khoảng dự báo cho một Y | $\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s'_{\hat{y}_j}$ |
| 10.6.1 | Mô hình tương quan bội | $y_j = \beta_0 + \beta_1 x_{1j} + \cdots + \beta_k x_{kj} + \varepsilon_j$ (X ngẫu nhiên) |
| 10.6.2 | Hệ số tương quan bội | $R_{y.12\ldots k} = \sqrt{R^2_{y.12\ldots k}}$ |
| 10.6.3 | Kiểm định F cho $R_{y.12\ldots k}$ | $F = \frac{R^2}{1-R^2}\cdot\frac{n-k-1}{k}$ |
| 10.6.4–10.6.6 | Tương quan riêng phần (3 biến) | $r_{12.3} = \dfrac{r_{12}-r_{13}r_{23}}{\sqrt{1-r^2_{13}}\sqrt{1-r^2_{23}}}$ (và các hoán vị) |
| 10.6.7 | Kiểm định t cho tương quan riêng phần | $t = r_{y1.2\ldots k}\sqrt{(n-k-1)/(1-r^2_{y1.2\ldots k})}$ |

<BiHeading anchor="on-tap-chuong-10" en="Review Questions and Exercises (coverage note)" vi="Câu hỏi và bài tập ôn tập (ghi chú bao phủ)" />

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Review (textbook, end of chapter): Q1–Q3 (assumptions of the regression and correlation models; terms: multiple determination, multiple/simple/partial correlation); Q4–Q5 (describe real multiple regression and correlation analyses in your field). Exercises 6–11 (full data tables in the textbook; solutions require software, $\alpha = 0.05$ unless stated): Ex. 6 (Kwast-Rabben, SEP latency Cv of digit I from age and arm length, $n = 114$); Ex. 7 (weight from cholesterol and triglycerides, $n = 15$); Ex. 8 (creatinine excretion from weight and height, $n = 20$); Ex. 9 (job satisfaction of 15 nonprofessional hospital employees); Ex. 10 (adiposity, basal insulin, basal glucose, $n = 21$); Ex. 11 (triathlon performance and laboratory/field tests). Only selected end-of-section exercises are summarized above; the review set is not translated in full.

</template>
<template #vi>

Ôn tập (sách gốc, cuối chương): Câu 1–3 (các giả định của mô hình hồi quy và mô hình tương quan; giải thích các thuật ngữ: xác định bội, tương quan bội/đơn/riêng phần); Câu 4–5 (mô tả một phân tích hồi quy bội và một phân tích tương quan bội thực tế trong lĩnh vực của bạn). Các Bài tập 6–11 (bảng số liệu đầy đủ trong sách gốc; cần dùng phần mềm, $\alpha = 0{,}05$ nếu không ghi khác): Bài 6 (Kwast-Rabben: độ trễ Cv của SEP ngón I theo tuổi và chiều dài tay, $n = 114$); Bài 7 (cân nặng theo cholesterol và triglyceride, $n = 15$); Bài 8 (đào thải creatinine theo cân nặng và chiều cao, $n = 20$); Bài 9 (mức hài lòng công việc của 15 nhân viên bệnh viện phi chuyên môn); Bài 10 (chỉ số mỡ, insulin nền, glucose nền, $n = 21$); Bài 11 (thành tích triathlon và các kiểm tra phòng lab/sân). Các bài tập cuối mục chỉ tóm tắt chọn lọc như trên; bộ câu hỏi ôn tập không dịch toàn văn.

</template>
</Parallel>

</CalloutBox>
