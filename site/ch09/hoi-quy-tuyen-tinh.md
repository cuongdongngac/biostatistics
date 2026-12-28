---
title: "Chapter 9: Simple Linear Regression and Correlation"
description: "Chương 9: Hồi quy tuyến tính đơn và tương quan — mô hình hồi quy, phương trình mẫu, đánh giá, khoảng tin cậy và dự báo"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân tích phương sai</span><span class=\"nav-en\">Analysis of Variance</span></span>"
  link: "/ch08/phan-tich-phuong-sai"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hệ số tương quan</span><span class=\"nav-en\">Correlation</span></span>"
  link: "/ch09/he-so-tuong-quan"
---

<BiHeading :level="1" anchor="chuong-9" en="Chapter 9: Simple Linear Regression and Correlation" vi="Chương 9: Hồi quy tuyến tính đơn và tương quan" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter introduces two techniques for exploring the relationship between two numeric variables: linear regression, which predicts the value of one variable from another, and correlation, which measures the strength of that relationship. The treatment here is limited to the linear relationship between two variables.

- 9.1 Introduction
- 9.2 The regression model
- 9.3 The sample regression equation
- 9.4 Evaluating the regression equation
- 9.5 Using the regression equation
- 9.6–9.9 (continued on the next page): the correlation model, the correlation coefficient, precautions, summary

</template>
<template #vi>

Chương này giới thiệu hai kỹ thuật khảo sát mối liên hệ giữa hai biến định lượng: hồi quy tuyến tính (linear regression), dùng để dự báo giá trị của một biến từ biến còn lại, và tương quan (correlation), dùng để đo độ mạnh của mối liên hệ đó. Phạm vi chương giới hạn ở mối liên hệ tuyến tính giữa hai biến.

- 9.1 Giới thiệu
- 9.2 Mô hình hồi quy
- 9.3 Phương trình hồi quy mẫu
- 9.4 Đánh giá phương trình hồi quy
- 9.5 Sử dụng phương trình hồi quy
- 9.6–9.9 (tiếp ở trang sau): mô hình tương quan, hệ số tương quan, lưu ý, tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. be able to obtain a simple linear regression model and use it to make predictions.
2. be able to calculate the coefficient of determination and to interpret tests of regression coefficients.
3. be able to calculate correlations among variables.
4. understand how regression and correlation differ and when the use of each is appropriate.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. xây dựng được mô hình hồi quy tuyến tính đơn (simple linear regression) và dùng nó để dự báo.
2. tính được hệ số xác định (coefficient of determination) và diễn giải được các kiểm định hệ số hồi quy.
3. tính được tương quan (correlation) giữa các biến.
4. hiểu hồi quy và tương quan khác nhau thế nào và khi nào nên dùng kỹ thuật nào.

</template>
</Parallel>

<BiHeading anchor="gioi-thieu-9-1" en="9.1 Introduction" vi="9.1 Giới thiệu" />

<Parallel>
<template #en>

In the health sciences we often study the relationship between two numeric variables: blood pressure and age, height and weight, drug concentration and heart rate, nutrient intake and weight gain, stimulus intensity and reaction time, or family income and medical expenditures. Regression and correlation analysis examine such relationships. Although related, they serve different purposes.

Regression analysis assesses specific forms of the relationship between variables; its ultimate objective is usually to predict or estimate the value of one variable corresponding to a given value of another variable. The ideas of regression go back to Sir Francis Galton (1822–1911), who described the tendency of adult offspring of short or tall parents to revert toward the average height of the population — first calling it reversion, later regression.

Correlation analysis, by contrast, measures the strength of the relationship between variables. Galton also originated this terminology, first using the word correlation in 1888.

</template>
<template #vi>

Trong khoa học sức khỏe, ta thường khảo sát mối liên hệ giữa hai biến định lượng: huyết áp và tuổi, chiều cao và cân nặng, nồng độ thuốc và nhịp tim, lượng dinh dưỡng và tăng cân, cường độ kích thích và thời gian phản ứng, thu nhập gia đình và chi tiêu y tế. Phân tích hồi quy (regression) và tương quan (correlation) giúp khảo sát các mối liên hệ này. Hai kỹ thuật liên quan nhau nhưng phục vụ mục đích khác nhau.

Phân tích hồi quy đánh giá dạng cụ thể của mối liên hệ giữa các biến; mục tiêu cuối cùng thường là dự báo hay ước lượng giá trị của một biến ứng với một giá trị cho trước của biến còn lại. Ý tưởng hồi quy bắt nguồn từ Sir Francis Galton (1822–1911), người mô tả xu hướng con cái trưởng thành của cha mẹ thấp hay cao đều có xu hướng quay về chiều cao trung bình của quần thể — ban đầu gọi là reversion, sau gọi là regression.

Ngược lại, phân tích tương quan đo độ mạnh của mối liên hệ giữa các biến. Galton cũng là người khởi xướng thuật ngữ này, lần đầu dùng từ correlation năm 1888.

</template>
</Parallel>

<BiHeading anchor="mo-hinh-hoi-quy-9-2" en="9.2 The Regression Model" vi="9.2 Mô hình hồi quy" />

<Parallel>
<template #en>

In the typical regression problem the researcher has a sample of observations from some real or hypothetical population and wishes to reach decisions about that population. The researcher should know enough about the population to construct a mathematical model for it, or at least to judge that an established model fits approximately. A perfectly fitting model is not required — and is seldom found — but forcing data into a model that does not fit gives worthless results.

In the simple linear regression model two variables, usually labeled X and Y, are of interest. X is the independent variable (often controlled or preselected by the investigator); Y is the dependent variable, and we speak of the regression of Y on X. The assumptions are:

1. The values of X are fixed (preselected by the investigator). X is a nonrandom (mathematical) variable. This defines the classical regression model; regression with random X is also possible but is not assumed here.
2. X is measured without error (more precisely, measurement error in X is negligible).
3. For each value of X there is a subpopulation of Y values, normally distributed (required for the usual inferential procedures).
4. The variances of the Y subpopulations are all equal, denoted $\sigma^2_{y|x}$.
5. The means of the Y subpopulations all lie on the same straight line (linearity):

$$\mu_{y|x} = \beta_0 + \beta_1 x$$

where $\beta_0$ is the y-intercept and $\beta_1$ is the slope; both are called the population regression coefficients.
6. The Y values are statistically independent: the values drawn at one X do not depend on those drawn at another X.

These assumptions are summarized in the regression model:

$$y = \beta_0 + \beta_1 x + \varepsilon$$

where $\varepsilon$, the error term, is a random variable with mean 0 and variance $\sigma^2_{y|x}$. A graphical representation is given in <FigRef figs="9.2.1">Fig. 9.2.1</FigRef>.

</template>
<template #vi>

Trong bài toán hồi quy điển hình, nhà nghiên cứu có một mẫu quan sát từ một quần thể (population) thực hay giả định và muốn đưa ra kết luận về quần thể đó. Vì vậy cần hiểu đủ về quần thể để xây dựng một mô hình toán học biểu diễn nó, hoặc ít nhất đánh giá được một mô hình có sẵn có phù hợp gần đúng hay không. Không cần mô hình khớp hoàn hảo — điều này hiếm khi xảy ra — nhưng ép dữ liệu vào một mô hình không phù hợp sẽ cho kết quả vô giá trị.

Trong mô hình hồi quy tuyến tính đơn, hai biến X và Y được quan tâm. X là biến độc lập (independent variable), thường do nhà nghiên cứu kiểm soát hay chọn trước; Y là biến phụ thuộc (dependent variable), và ta nói đến hồi quy của Y theo X. Các giả định là:

1. Các giá trị của X là cố định (do nhà nghiên cứu chọn trước). X là biến phi ngẫu nhiên (biến toán học). Điều này định nghĩa mô hình hồi quy cổ điển; hồi quy với X ngẫu nhiên cũng khả thi nhưng không giả định ở đây.
2. X được đo không sai số (chính xác hơn, sai số đo của X không đáng kể).
3. Ứng với mỗi giá trị của X có một tiểu quần thể (subpopulation) các giá trị Y, phân phối chuẩn (để các thủ tục suy luận thông thường có giá trị).
4. Phương sai của các tiểu quần thể Y đều bằng nhau, ký hiệu $\sigma^2_{y|x}$.
5. Các số trung bình của các tiểu quần thể Y đều nằm trên cùng một đường thẳng (tính tuyến tính):

$$\mu_{y|x} = \beta_0 + \beta_1 x$$

trong đó $\beta_0$ là tung độ gốc (y-intercept) và $\beta_1$ là độ dốc (slope); cả hai gọi là các hệ số hồi quy quần thể (population regression coefficients).
6. Các giá trị Y độc lập thống kê: các giá trị rút ra tại một mức X không phụ thuộc vào các giá trị rút ra tại mức X khác.

Các giả định trên được tóm gọn trong mô hình hồi quy:

$$y = \beta_0 + \beta_1 x + \varepsilon$$

trong đó $\varepsilon$, số hạng sai số (error term), là biến ngẫu nhiên có số trung bình 0 và phương sai $\sigma^2_{y|x}$. Hình minh họa trong <FigRef figs="9.2.1">Hình 9.2.1</FigRef>.

</template>
</Parallel>

<figure id="fig-9-2-1" data-figs="9.2.1">
  <img src="/figs/ch09/fig-9-2-1.png" alt="Fig. 9.2.1 Representation of the simple linear regression model" />
  <figcaption><strong>Fig. 9.2.1</strong> Representation of the simple linear regression model.<br><strong>Hình 9.2.1</strong> Minh họa mô hình hồi quy tuyến tính đơn.</figcaption>
</figure>

<BiHeading anchor="phuong-trinh-mau-9-3" en="9.3 The Sample Regression Equation" vi="9.3 Phương trình hồi quy mẫu" />

<Parallel>
<template #en>

A first useful step in studying two variables is the scatter diagram (<FigRef figs="9.3.1">Fig. 9.3.1</FigRef>), plotting X on the horizontal axis and Y on the vertical axis. The pattern suggests the nature and strength of the relationship. In <FigRef figs="9.3.1">Fig. 9.3.1</FigRef> the points scatter around an invisible straight line: subjects with large waist circumferences also tend to have larger deep abdominal adipose tissue (AT), suggesting a straight-line relationship.

Drawing such a line freehand is subjective — no two people draw exactly the same line. An objective method is needed. The most widely used is the method of least squares. Given a sample, we estimate $\beta_0$ and $\beta_1$ by $b_0$ and $b_1$ and write the sample regression equation:

$$\hat{y} = b_0 + b_1 x$$

where $\hat{y}$ (read "y hat") is a predicted value of Y. The least-squares estimates are:

$$b_1 = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^{n}(x_i - \bar{x})^2}, \qquad b_0 = \bar{y} - b_1 \bar{x}$$

Example 9.3.1 uses waist circumference (X, cm) and deep abdominal AT (Y) of 109 men (Table 9.3.1 in the textbook; data suitable for computer processing). The MINITAB procedure and output are shown in Figure 9.3.2 (text output, no image). The fitted least-squares line is:

$$\hat{y} = -216.66 + 3.4587x$$

Substituting two convenient X values gives the coordinates for drawing the line, shown with the original data in <FigRef figs="9.3.3">Fig. 9.3.3</FigRef>. The least-squares criterion: among all lines, this one minimizes the sum of squared vertical deviations of the observed points from the line, $\sum (y_i - \hat{y}_i)^2$.

</template>
<template #vi>

Bước đầu tiên hữu ích khi khảo sát hai biến là biểu đồ phân tán (scatter diagram) (<FigRef figs="9.3.1">Hình 9.3.1</FigRef>), với X trên trục hoành và Y trên trục tung. Dạng phân bố của các điểm gợi ý bản chất và độ mạnh của mối liên hệ. Trong <FigRef figs="9.3.1">Hình 9.3.1</FigRef>, các điểm phân tán quanh một đường thẳng vô hình: người có vòng eo lớn cũng có xu hướng có lượng mô mỡ bụng sâu (deep abdominal AT) lớn hơn, gợi ý một mối liên hệ đường thẳng.

Vẽ đường thẳng này bằng tay mang tính chủ quan — không có hai người nào vẽ giống hệt nhau. Vì vậy cần một phương pháp khách quan, phổ biến nhất là phương pháp bình phương tối thiểu (method of least squares). Từ mẫu, ta ước lượng $\beta_0$ và $\beta_1$ bằng $b_0$ và $b_1$ rồi viết phương trình hồi quy mẫu:

$$\hat{y} = b_0 + b_1 x$$

trong đó $\hat{y}$ (đọc là "y mũ") là giá trị dự báo của Y. Các ước lượng bình phương tối thiểu là:

$$b_1 = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^{n}(x_i - \bar{x})^2}, \qquad b_0 = \bar{y} - b_1 \bar{x}$$

Ví dụ 9.3.1 dùng vòng eo (X, cm) và mô mỡ bụng sâu AT (Y) của 109 nam giới (Bảng 9.3.1 trong sách; dữ liệu trình bày để xử lý bằng máy tính). Thủ tục và kết quả MINITAB ở Hình 9.3.2 (kết quả dạng văn bản, không có ảnh). Đường bình phương tối thiểu khớp được là:

$$\hat{y} = -216.66 + 3.4587x$$

Thay hai giá trị X thuận tiện vào phương trình sẽ cho tọa độ để vẽ đường thẳng, thể hiện cùng dữ liệu gốc trong <FigRef figs="9.3.3">Hình 9.3.3</FigRef>. Tiêu chuẩn bình phương tối thiểu: trong mọi đường thẳng, đường này làm cực tiểu tổng bình phương các độ lệch đứng của điểm quan sát so với đường thẳng, $\sum (y_i - \hat{y}_i)^2$.

</template>
</Parallel>

<figure id="fig-9-3-1" data-figs="9.3.1">
  <img src="/figs/ch09/fig-9-3-1.png" alt="Fig. 9.3.1 Scatter diagram of waist circumference and deep abdominal AT" />
  <figcaption><strong>Fig. 9.3.1</strong> Scatter diagram of data in Table 9.3.1 (waist circumference vs. deep abdominal AT).<br><strong>Hình 9.3.1</strong> Biểu đồ phân tán dữ liệu Bảng 9.3.1 (vòng eo so với mô mỡ bụng sâu AT).</figcaption>
</figure>

<figure id="fig-9-3-3" data-figs="9.3.3">
  <img src="/figs/ch09/fig-9-3-3.png" alt="Fig. 9.3.3 Original data and least-squares line for Example 9.3.1" />
  <figcaption><strong>Fig. 9.3.3</strong> Original data and least-squares line for Example 9.3.1.<br><strong>Hình 9.3.3</strong> Dữ liệu gốc và đường bình phương tối thiểu của Ví dụ 9.3.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

Example 9.3.1 (Enzi et al.): waist circumference (X) and deep abdominal AT (Y) for 109 men. The fitted equation $\hat{y} = -216.66 + 3.4587x$ lets us predict AT from waist size; e.g., for $x = 70$ cm the predicted AT is about $25.4$. The ANOVA table in the MINITAB output gives SSR = 237549, SSE = 116982, SST = 354531, with $F = 217.28$.

</template>
<template #vi>

Ví dụ 9.3.1 (Enzi và cộng sự): vòng eo (X) và mô mỡ bụng sâu AT (Y) của 109 nam giới. Phương trình khớp được $\hat{y} = -216.66 + 3.4587x$ cho phép dự báo AT từ vòng eo; chẳng hạn với $x = 70$ cm, AT dự báo khoảng $25.4$. Bảng ANOVA trong kết quả MINITAB cho SSR = 237549, SSE = 116982, SST = 354531, với $F = 217.28$.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="danh-gia-9-4" en="9.4 Evaluating the Regression Equation" vi="9.4 Đánh giá phương trình hồi quy" />

<Parallel>
<template #en>

After fitting the "best" line we must ask by what criterion it is best, and whether it is useful. If in the population the slope $\beta_1 = 0$, sample equations are of little value for prediction; a nonlinear model may fit better. <FigRef figs="9.4.1">Fig. 9.4.1</FigRef> shows population conditions under which $H_0: \beta_1 = 0$ is not rejected (weak linear relationship, or a curvilinear model fits better), and <FigRef figs="9.4.2">Fig. 9.4.2</FigRef> shows conditions leading to rejection (a genuinely useful linear fit, or a good linear fit that a curve could improve).

The coefficient of determination compares the scatter about the regression line with the scatter about $\bar{y}$ (<FigRef figs="9.4.3">Fig. 9.4.3</FigRef>). For a typical observation, the total deviation $(y_i - \bar{y})$ splits into the explained deviation $(\hat{y}_i - \bar{y})$ and the unexplained deviation $(y_i - \hat{y}_i)$, also called the residual (<FigRef figs="9.4.4">Fig. 9.4.4</FigRef>). Summing squares gives:

$$SST = SSR + SSE$$

where SST is the total sum of squares, SSR the explained (regression) sum of squares, and SSE the unexplained (error, residual) sum of squares. The ANOVA table for simple linear regression (Table 9.4.1 in the textbook) partitions these with 1, $n - 2$, and $n - 1$ degrees of freedom. The sample coefficient of determination is:

$$r^2 = \frac{SSR}{SST} = 1 - \frac{SSE}{SST}$$

For Example 9.3.1, $r^2 = 237549/354531 = .67$: about 67% of the total variation in Y is explained by the regression. <FigRef figs="9.4.5">Fig. 9.4.5</FigRef> shows how $r^2$ measures closeness of fit ($r^2 = 1$ when all points lie on the line; $r^2 = 0$ when the regression explains nothing). The largest value of $r^2$ is 1 and the smallest is 0.

</template>
<template #vi>

Sau khi khớp đường thẳng "tốt nhất", ta phải hỏi theo tiêu chuẩn nào nó là tốt nhất, và liệu nó có hữu ích hay không. Nếu trong quần thể độ dốc $\beta_1 = 0$, các phương trình mẫu ít có giá trị dự báo; một mô hình phi tuyến có thể khớp tốt hơn. <FigRef figs="9.4.1">Hình 9.4.1</FigRef> mô tả các tình huống quần thể khiến ta không bác bỏ $H_0: \beta_1 = 0$ (liên hệ tuyến tính yếu, hoặc mô hình đường cong khớp tốt hơn), còn <FigRef figs="9.4.2">Hình 9.4.2</FigRef> mô tả các tình huống dẫn tới bác bỏ (khớp tuyến tính thực sự hữu ích, hoặc khớp tuyến tính tốt nhưng đường cong còn tốt hơn).

Hệ số xác định (coefficient of determination) so sánh độ phân tán quanh đường hồi quy với độ phân tán quanh $\bar{y}$ (<FigRef figs="9.4.3">Hình 9.4.3</FigRef>). Với một quan sát điển hình, độ lệch toàn phần $(y_i - \bar{y})$ tách thành độ lệch được giải thích $(\hat{y}_i - \bar{y})$ và độ lệch chưa được giải thích $(y_i - \hat{y}_i)$, còn gọi là phần dư (residual) (<FigRef figs="9.4.4">Hình 9.4.4</FigRef>). Cộng bình phương ta được:

$$SST = SSR + SSE$$

trong đó SST là tổng bình phương toàn phần, SSR là tổng bình phương được giải thích (hồi quy), SSE là tổng bình phương chưa được giải thích (sai số, phần dư). Bảng ANOVA cho hồi quy tuyến tính đơn (Bảng 9.4.1 trong sách) phân hoạch các đại lượng này với bậc tự do 1, $n - 2$ và $n - 1$. Hệ số xác định mẫu là:

$$r^2 = \frac{SSR}{SST} = 1 - \frac{SSE}{SST}$$

Với Ví dụ 9.3.1, $r^2 = 237549/354531 = .67$: khoảng 67% biến thiên toàn phần của Y được hồi quy giải thích. <FigRef figs="9.4.5">Hình 9.4.5</FigRef> cho thấy $r^2$ đo độ khít của đường khớp thế nào ($r^2 = 1$ khi mọi điểm nằm trên đường thẳng; $r^2 = 0$ khi hồi quy không giải thích được gì). Giá trị lớn nhất của $r^2$ là 1 và nhỏ nhất là 0.

</template>
</Parallel>

<figure id="fig-9-4-1" data-figs="9.4.1">
  <img src="/figs/ch09/fig-9-4-1.png" alt="Fig. 9.4.1 Conditions preventing rejection of slope zero" />
  <figcaption><strong>Fig. 9.4.1</strong> Population conditions that may prevent rejection of $H_0: \beta_1 = 0$: (a) weak linear relationship; (b) curvilinear relationship.<br><strong>Hình 9.4.1</strong> Các tình huống quần thể có thể khiến không bác bỏ $H_0: \beta_1 = 0$: (a) liên hệ tuyến tính yếu; (b) liên hệ đường cong.</figcaption>
</figure>

<figure id="fig-9-4-2" data-figs="9.4.2">
  <img src="/figs/ch09/fig-9-4-2.png" alt="Fig. 9.4.2 Conditions leading to rejection of slope zero" />
  <figcaption><strong>Fig. 9.4.2</strong> Population conditions that may cause rejection of $H_0: \beta_1 = 0$: (a) useful linear relationship; (b) good linear fit improvable by a curve.<br><strong>Hình 9.4.2</strong> Các tình huống quần thể có thể dẫn tới bác bỏ $H_0: \beta_1 = 0$: (a) liên hệ tuyến tính hữu ích; (b) khớp tuyến tính tốt nhưng đường cong còn tốt hơn.</figcaption>
</figure>

<figure id="fig-9-4-3" data-figs="9.4.3">
  <img src="/figs/ch09/fig-9-4-3.png" alt="Fig. 9.4.3 Scatter diagram with regression line and mean line" />
  <figcaption><strong>Fig. 9.4.3</strong> Scatter diagram, sample regression line, and $\bar{y}$ line for Example 9.3.1.<br><strong>Hình 9.4.3</strong> Biểu đồ phân tán, đường hồi quy mẫu và đường $\bar{y}$ của Ví dụ 9.3.1.</figcaption>
</figure>

<figure id="fig-9-4-4" data-figs="9.4.4">
  <img src="/figs/ch09/fig-9-4-4.png" alt="Fig. 9.4.4 Total explained and unexplained deviations" />
  <figcaption><strong>Fig. 9.4.4</strong> Total, explained, and unexplained deviations for a selected Y value.<br><strong>Hình 9.4.4</strong> Độ lệch toàn phần, độ lệch được giải thích và độ lệch chưa được giải thích cho một giá trị Y chọn trước.</figcaption>
</figure>

<figure id="fig-9-4-5" data-figs="9.4.5">
  <img src="/figs/ch09/fig-9-4-5.png" alt="Fig. 9.4.5 r squared as closeness of fit" />
  <figcaption><strong>Fig. 9.4.5</strong> $r^2$ as a measure of closeness-of-fit of the sample regression line.<br><strong>Hình 9.4.5</strong> $r^2$ như một thước đo độ khít của đường hồi quy mẫu.</figcaption>
</figure>

<Parallel>
<template #en>

Testing $H_0: \beta_1 = 0$ uses the ANOVA $F$ test with 1 and $n - 2$ degrees of freedom:

$$F = \frac{MSR}{MSE} = \frac{SSR/1}{SSE/(n-2)}$$

For Example 9.3.1, $F = 217.28$ ($p < .0001$), so the regression is highly significant. Equivalently, the $t$ test for the slope,

$$t = \frac{b_1 - 0}{s_{b_1}}, \qquad s^2_{b_1} = \frac{s^2_{y|x}}{\sum (x_i - \bar{x})^2}, \qquad s^2_{y|x} = \frac{SSE}{n-2}$$

gives $t = 14.74$ on 107 d.f. ($t^2 = F$). A $100(1-\alpha)$% confidence interval for $\beta_1$ is $b_1 \pm t_{(1-\alpha/2)} s_{b_1}$.

The adjusted $r^2$ (labeled R-sq(adj) in the MINITAB output, 66.7% here) penalizes for the number of regressors. <FigRef figs="9.4.6">Fig. 9.4.6</FigRef> contrasts direct, inverse, and no linear relationship. Residual plots — residuals $(y_i - \hat{y}_i)$ versus fitted values — check linearity and equal variances: a random scatter about zero supports the assumptions, a curved pattern signals nonlinearity, and a funnel shape signals unequal variances (<FigRef figs="9.4.7">Fig. 9.4.7</FigRef>). The residual plot for Example 9.3.1 (<FigRef figs="9.4.8">Fig. 9.4.8</FigRef>) shows no gross violation.

</template>
<template #vi>

Kiểm định $H_0: \beta_1 = 0$ dùng kiểm định $F$ trong ANOVA với bậc tự do 1 và $n - 2$:

$$F = \frac{MSR}{MSE} = \frac{SSR/1}{SSE/(n-2)}$$

Với Ví dụ 9.3.1, $F = 217.28$ ($p < .0001$) nên hồi quy có ý nghĩa cao. Tương đương, kiểm định $t$ cho độ dốc,

$$t = \frac{b_1 - 0}{s_{b_1}}, \qquad s^2_{b_1} = \frac{s^2_{y|x}}{\sum (x_i - \bar{x})^2}, \qquad s^2_{y|x} = \frac{SSE}{n-2}$$

cho $t = 14.74$ với 107 bậc tự do ($t^2 = F$). Khoảng tin cậy $100(1-\alpha)$% cho $\beta_1$ là $b_1 \pm t_{(1-\alpha/2)} s_{b_1}$.

Hệ số $r^2$ hiệu chỉnh (ký hiệu R-sq(adj) trong kết quả MINITAB, ở đây 66.7%) có phạt theo số biến giải thích. <FigRef figs="9.4.6">Hình 9.4.6</FigRef> đối chiếu liên hệ tuyến tính thuận, nghịch và không có liên hệ tuyến tính. Biểu đồ phần dư — các phần dư $(y_i - \hat{y}_i)$ theo giá trị khớp — dùng để kiểm tra tính tuyến tính và phương sai bằng nhau: phân tán ngẫu nhiên quanh 0 ủng hộ các giả định, dạng cong báo hiệu phi tuyến, dạng phễu báo hiệu phương sai không đều (<FigRef figs="9.4.7">Hình 9.4.7</FigRef>). Biểu đồ phần dư của Ví dụ 9.3.1 (<FigRef figs="9.4.8">Hình 9.4.8</FigRef>) không cho thấy vi phạm nghiêm trọng.

</template>
</Parallel>

<figure id="fig-9-4-6" data-figs="9.4.6">
  <img src="/figs/ch09/fig-9-4-6.png" alt="Fig. 9.4.6 Direct inverse and no linear relationship" />
  <figcaption><strong>Fig. 9.4.6</strong> (a) Direct, (b) inverse, and (c) no linear relationship between X and Y.<br><strong>Hình 9.4.6</strong> Liên hệ tuyến tính (a) thuận, (b) nghịch và (c) không có liên hệ tuyến tính giữa X và Y.</figcaption>
</figure>

<figure id="fig-9-4-7" data-figs="9.4.7">
  <img src="/figs/ch09/fig-9-4-7.png" alt="Fig. 9.4.7 Residual plots for regression assumptions" />
  <figcaption><strong>Fig. 9.4.7</strong> Residual plots: (a) random pattern (assumptions met); (b) non-random pattern (linearity violated); (c) funnel pattern (equal variances violated).<br><strong>Hình 9.4.7</strong> Biểu đồ phần dư: (a) ngẫu nhiên (thỏa giả định); (b) không ngẫu nhiên (vi phạm tuyến tính); (c) hình phễu (vi phạm phương sai bằng nhau).</figcaption>
</figure>

<figure id="fig-9-4-8" data-figs="9.4.8">
  <img src="/figs/ch09/fig-9-4-8.png" alt="Fig. 9.4.8 Residual plot for Example 9.3.1" />
  <figcaption><strong>Fig. 9.4.8</strong> Residual plot of data from Example 9.3.1.<br><strong>Hình 9.4.8</strong> Biểu đồ phần dư của dữ liệu Ví dụ 9.3.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises (full review sets in the textbook, §9.4): 9.4.1 — test $H_0: \beta_1 = 0$ for DES-byproduct vs. age data; 9.4.2 — ANOVA table and $r^2$ for nurse/physician assessments; 9.4.3 — residual plot for the age–auditory-threshold data of Exercise 9.3.1. End-of-section review exercises are not translated in full; coverage note applies.

</template>
<template #vi>

Bài tập chọn lọc (bộ bài tập ôn đầy đủ trong sách, §9.4): 9.4.1 — kiểm định $H_0: \beta_1 = 0$ cho dữ liệu phụ phẩm DES theo tuổi; 9.4.2 — bảng ANOVA và $r^2$ cho điểm đánh giá của điều dưỡng/bác sĩ; 9.4.3 — biểu đồ phần dư cho dữ liệu tuổi–ngưỡng thính lực của Bài tập 9.3.1. Các bài ôn cuối mục không dịch toàn bộ; áp dụng ghi chú coverage.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="su-dung-9-5" en="9.5 Using the Regression Equation" vi="9.5 Sử dụng phương trình hồi quy" />

<Parallel>
<template #en>

Once the equation is judged useful, it can estimate the mean of Y or predict an individual Y at a given $x_p$. The point estimate/prediction is $\hat{y} = b_0 + b_1 x_p$ in both cases, but the intervals differ: the prediction interval for an individual Y is wider than the confidence interval for the mean of Y, because it must allow for variation of the individual about its mean as well as uncertainty in the estimated line.

Simultaneous bands for the whole line (<FigRef figs="9.5.1">Fig. 9.5.1</FigRef>) are narrowest at $(\bar{x}, \bar{y})$ and widen toward the ends — interpolation (estimation within the data range) is acceptable, but extrapolation outside the range is not advisable. A partial SAS printout for Example 9.3.1 is shown in <FigRef figs="9.5.2">Fig. 9.5.2</FigRef>.

Resistant line: data often contain unusual observations (seven were flagged in the Figure 9.3.2 output). The resistant line procedure (Figure 9.5.3 in the textbook, MINITAB text output) splits the ordered data into halves, fits resistant slopes to each half, and combines them; the half-slope ratio (right half-slope over left half-slope, .690 here) near 1 supports linearity. For Table 9.3.1 the resistant line has slope 3.2869 and intercept $-203.7868$, close to the least-squares fit.

</template>
<template #vi>

Khi phương trình đã được đánh giá là hữu ích, ta dùng nó để ước lượng số trung bình của Y hoặc dự báo một giá trị Y cá thể tại $x_p$ cho trước. Điểm ước lượng/dự báo đều là $\hat{y} = b_0 + b_1 x_p$, nhưng khoảng thì khác: khoảng dự báo (prediction interval) cho một Y cá thể rộng hơn khoảng tin cậy (confidence interval) cho số trung bình của Y, vì nó phải tính thêm biến thiên của cá thể quanh số trung bình lẫn sự không chắc chắn của đường ước lượng.

Các dải đồng thời cho toàn bộ đường thẳng (<FigRef figs="9.5.1">Hình 9.5.1</FigRef>) hẹp nhất tại $(\bar{x}, \bar{y})$ và rộng dần về hai đầu — nội suy (ước lượng trong phạm vi dữ liệu, interpolation) chấp nhận được, nhưng ngoại suy (extrapolation) ngoài phạm vi thì không nên. Kết quả SAS rút gọn cho Ví dụ 9.3.1 ở <FigRef figs="9.5.2">Hình 9.5.2</FigRef>.

Đường kháng nhiễu (resistant line): dữ liệu thường chứa quan sát bất thường (kết quả ở Hình 9.3.2 đã gắn cờ bảy quan sát). Thủ tục đường kháng nhiễu (Hình 9.5.3 trong sách, kết quả MINITAB dạng văn bản) chia dữ liệu đã sắp xếp thành hai nửa, khớp độ dốc kháng nhiễu cho từng nửa rồi kết hợp; tỷ số nửa-độ-dốc (nửa phải trên nửa trái, ở đây .690) gần 1 ủng hộ tính tuyến tính. Với Bảng 9.3.1, đường kháng nhiễu có độ dốc 3.2869 và tung độ gốc $-203.7868$, gần với đường bình phương tối thiểu.

</template>
</Parallel>

<figure id="fig-9-5-1" data-figs="9.5.1">
  <img src="/figs/ch09/fig-9-5-1.png" alt="Fig. 9.5.1 Simultaneous confidence and prediction intervals" />
  <figcaption><strong>Fig. 9.5.1</strong> Simultaneous (a) confidence intervals and (b) prediction intervals for Example 9.3.1.<br><strong>Hình 9.5.1</strong> (a) Khoảng tin cậy đồng thời và (b) khoảng dự báo đồng thời cho Ví dụ 9.3.1.</figcaption>
</figure>

<figure id="fig-9-5-2" data-figs="9.5.2">
  <img src="/figs/ch09/fig-9-5-2.png" alt="Fig. 9.5.2 SAS printout for Example 9.3.1" />
  <figcaption><strong>Fig. 9.5.2</strong> Partial SAS printout for the data of Example 9.3.1.<br><strong>Hình 9.5.2</strong> Kết quả SAS rút gọn cho dữ liệu Ví dụ 9.3.1.</figcaption>
</figure>

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

Selected exercises (§9.5): 9.5.1 — confidence and prediction intervals for auditory-threshold data at a given age; 9.5.2 — intervals for Exercise 9.3.4 with $X = 1.6$; 9.5.3 — intervals for Exercise 9.3.5 with $X = 4.16$. Full computer-oriented review sets remain in the textbook.

</template>
<template #vi>

Bài tập chọn lọc (§9.5): 9.5.1 — khoảng tin cậy và khoảng dự báo cho dữ liệu ngưỡng thính lực tại một tuổi cho trước; 9.5.2 — các khoảng cho Bài tập 9.3.4 với $X = 1.6$; 9.5.3 — các khoảng cho Bài tập 9.3.5 với $X = 4.16$. Các bộ bài tập ôn dùng máy tính đầy đủ xem trong sách.

</template>
</Parallel>

</CalloutBox>
