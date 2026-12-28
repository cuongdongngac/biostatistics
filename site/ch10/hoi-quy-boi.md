---
title: "Chapter 10: Multiple Regression and Correlation"
description: "Chương 10: Hồi quy bội và tương quan — mô hình hồi quy bội, ước lượng phương trình, đánh giá, dự báo và tương quan bội"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hệ số tương quan</span><span class=\"nav-en\">Correlation</span></span>"
  link: "/ch09/he-so-tuong-quan"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tương quan bội và tóm tắt</span><span class=\"nav-en\">Multiple Correlation and Summary</span></span>"
  link: "/ch10/tuong-quan-boi-tom-tat"
---

<BiHeading :level="1" anchor="chuong-10" en="Chapter 10: Multiple Regression and Correlation" vi="Chương 10: Hồi quy bội và tương quan" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter extends the simple linear regression and bivariate correlation models of Chapter 9 to the case of more than two variables. The concepts, computations, and interpretations are natural extensions of earlier material; the computations are more complex and tedious, but they present no real problem when a computer is available.

- 10.1 Introduction
- 10.2 The multiple linear regression model
- 10.3 Obtaining the multiple regression equation
- 10.4 Evaluating the multiple regression equation
- 10.5 Using the multiple regression equation
- 10.6 The multiple correlation model (next page)
- 10.7 Summary (next page)

</template>
<template #vi>

Chương này mở rộng mô hình hồi quy tuyến tính đơn và tương quan hai biến của Chương 9 sang trường hợp nhiều hơn hai biến. Các khái niệm, tính toán và diễn giải đều là mở rộng tự nhiên của nội dung đã học; khối lượng tính toán lớn và tẻ nhạt hơn, nhưng không thành vấn đề khi có máy tính hỗ trợ.

- 10.1 Giới thiệu
- 10.2 Mô hình hồi quy tuyến tính bội
- 10.3 Ước lượng phương trình hồi quy bội
- 10.4 Đánh giá phương trình hồi quy bội
- 10.5 Sử dụng phương trình hồi quy bội
- 10.6 Mô hình tương quan bội (trang sau)
- 10.7 Tóm tắt (trang sau)

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand how to include more than one independent variable in a regression equation.
2. be able to obtain a multiple regression model and use it to make predictions.
3. be able to evaluate the multiple regression coefficients and the suitability of the regression model.
4. understand how to calculate and interpret multiple, bivariate, and partial correlation coefficients.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu cách đưa nhiều hơn một biến độc lập vào phương trình hồi quy.
2. xây dựng được mô hình hồi quy bội (multiple regression) và dùng nó để dự báo.
3. đánh giá được các hệ số hồi quy bội và mức độ phù hợp của mô hình.
4. hiểu cách tính và diễn giải hệ số tương quan bội (multiple), tương quan hai biến (bivariate) và tương quan riêng phần (partial).

</template>
</Parallel>

<BiHeading anchor="gioi-thieu-10-1" en="10.1 Introduction" vi="10.1 Giới thiệu" />

<Parallel>
<template #en>

In Chapter 9 we analyzed the linear relationship between two variables, which may lead to an equation for predicting a dependent variable from an associated independent variable. Intuition tells us that we ought to be able to improve our predicting ability by including more independent variables. For example, intelligence scores may be predicted from birth order, birth weight, and length of gestation along with hereditary and environmental factors; length of stay in a chronic disease hospital may be related to the patient's age, marital status, sex, and income, not to mention diagnosis; the response of an experimental animal to a drug may depend on dose, age, and weight; a nursing supervisor may study the relationship between a nurse's job performance, state board score, scholastic record, and aptitude test score; a hospital administrator may ask what factors explain differences in admission rates among communities.

The concepts and techniques for analyzing associations among several variables are natural extensions of those explored before. The regression model is considered first, followed by the correlation model. For the regression model the following points are covered: a description of the model, methods for obtaining the regression equation, evaluation of the equation, and its uses. In both models the possible inferential procedures and their underlying assumptions are discussed.

</template>
<template #vi>

Ở Chương 9, ta đã phân tích mối liên hệ tuyến tính giữa hai biến, từ đó có thể xây dựng phương trình dự báo một biến phụ thuộc (dependent variable) từ một biến độc lập (independent variable) đi kèm. Theo trực giác, ta có thể dự báo tốt hơn nếu đưa thêm nhiều biến độc lập vào phương trình. Ví dụ, điểm trí tuệ có thể được dự báo từ thứ tự sinh, cân nặng lúc sinh và tuổi thai cùng các yếu tố di truyền và môi trường; thời gian nằm viện ở bệnh viện bệnh mạn tính có thể liên quan đến tuổi, tình trạng hôn nhân, giới tính, thu nhập của bệnh nhân, chưa kể chẩn đoán; đáp ứng của động vật thí nghiệm với một thuốc có thể phụ thuộc vào liều lượng, tuổi và cân nặng; điều dưỡng trưởng có thể quan tâm đến mối liên hệ giữa kết quả công tác của điều dưỡng, điểm thi quốc gia, học bạ và điểm kiểm tra năng khiếu; nhà quản lý bệnh viện có thể muốn biết yếu tố nào giải thích sự khác biệt về tỷ lệ nhập viện giữa các cộng đồng.

Các khái niệm và kỹ thuật phân tích mối liên hệ giữa nhiều biến là mở rộng tự nhiên của những nội dung đã học. Chương này trình bày mô hình hồi quy (regression model) trước, rồi đến mô hình tương quan (correlation model). Với mô hình hồi quy, các nội dung gồm: mô tả mô hình, phương pháp ước lượng phương trình hồi quy, đánh giá phương trình và cách sử dụng. Ở cả hai mô hình đều thảo luận các thủ tục suy luận (inferential procedures) có thể dùng cùng các giả định nền tảng của chúng.

</template>
</Parallel>

<BiHeading anchor="mo-hinh-hoi-quy-boi-10-2" en="10.2 The Multiple Linear Regression Model" vi="10.2 Mô hình hồi quy tuyến tính bội" />

<Parallel>
<template #en>

In the multiple regression model we assume that a linear relationship exists between some variable Y, which we call the dependent variable, and $k$ independent variables $X_1, X_2, \ldots, X_k$. The independent variables are sometimes called explanatory variables, because of their use in explaining the variation in Y, and predictor variables, because of their use in predicting Y.

Assumptions. The assumptions underlying multiple regression analysis are as follows.

1. The $X_i$ are nonrandom (fixed) variables. This assumption distinguishes the multiple regression model from the multiple correlation model of Section 10.6. It indicates that any inferences drawn from sample data apply only to the set of X values observed and not to some larger collection of X's. Under the regression model, correlation analysis is not meaningful.
2. For each set of $X_i$ values there is a subpopulation of Y values. To construct confidence intervals and test hypotheses, it must be known, or assumed, that these subpopulations of Y values are normally distributed.
3. The variances of the subpopulations of Y are all equal.
4. The Y values are independent: the values of Y selected for one set of X values do not depend on the values of Y selected at another set of X values.

The Model Equation. The assumptions may be stated more compactly as

$$y_j = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \cdots + \beta_k x_{kj} + \varepsilon_j \tag{10.2.1}$$

where $y_j$ is a typical value from one of the subpopulations of Y values; the $\beta$'s are called the regression coefficients (partial regression coefficients); $x_{1j}, x_{2j}, \ldots, x_{kj}$ are particular values of the independent variables; and $\varepsilon_j$ is a random variable with mean 0 and variance $\sigma^2$, the common variance of the Y subpopulations. To construct confidence intervals for, and test hypotheses about, the regression coefficients, we assume the $\varepsilon_j$ are normally and independently distributed. Equation 10.2.1 is the multiple linear regression model.

When there are two independent variables, the model is

$$y_j = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \varepsilon_j \tag{10.2.2}$$

and a plane in three-dimensional space may be fitted to the data points as illustrated in <FigRef figs="10.2.1">Fig. 10.2.1</FigRef>. When the model contains more than two independent variables, it is described geometrically as a hyperplane. The deviation of a point from the plane is

$$\varepsilon_j = y_j - \beta_0 - \beta_1 x_{1j} - \beta_2 x_{2j} \tag{10.2.3}$$

In Equation 10.2.2, $\beta_0$ is the point where the plane cuts the Y-axis (the Y-intercept of the plane); $\beta_1$ measures the average change in Y for a unit change in $X_1$ when $X_2$ remains unchanged, and $\beta_2$ measures the average change in Y for a unit change in $X_2$ when $X_1$ remains unchanged. For this reason $\beta_1$ and $\beta_2$ are called partial regression coefficients.

</template>
<template #vi>

Trong mô hình hồi quy bội (multiple regression model), ta giả định tồn tại mối liên hệ tuyến tính giữa một biến Y nào đó, gọi là biến phụ thuộc (dependent variable), với $k$ biến độc lập (independent variables) $X_1, X_2, \ldots, X_k$. Các biến độc lập đôi khi được gọi là biến giải thích (explanatory variables), vì chúng dùng để giải thích biến thiên của Y, và biến dự báo (predictor variables), vì chúng dùng để dự báo Y.

Các giả định. Các giả định nền tảng của phân tích hồi quy bội như sau.

1. Các $X_i$ là biến phi ngẫu nhiên (cố định). Giả định này phân biệt mô hình hồi quy bội với mô hình tương quan bội ở Mục 10.6. Nó cho thấy mọi suy luận từ dữ liệu mẫu chỉ áp dụng cho tập giá trị X đã quan sát chứ không áp dụng cho một tập X rộng hơn. Dưới mô hình hồi quy, phân tích tương quan không có ý nghĩa.
2. Với mỗi bộ giá trị $X_i$ tồn tại một tiểu quần thể (subpopulation) các giá trị Y. Để xây dựng khoảng tin cậy và kiểm định giả thuyết, cần biết (hoặc chấp nhận giả định) rằng các tiểu quần thể giá trị Y này phân phối chuẩn (normally distributed).
3. Phương sai của các tiểu quần thể Y đều bằng nhau.
4. Các giá trị Y độc lập: các giá trị Y chọn ở một bộ giá trị X không phụ thuộc vào các giá trị Y chọn ở một bộ giá trị X khác.

Phương trình mô hình. Các giả định trên có thể phát biểu gọn lại thành

$$y_j = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \cdots + \beta_k x_{kj} + \varepsilon_j \tag{10.2.1}$$

trong đó $y_j$ là một giá trị điển hình từ một tiểu quần thể các giá trị Y; các $\beta$ gọi là hệ số hồi quy (regression coefficients, hệ số hồi quy riêng phần — partial regression coefficients); $x_{1j}, x_{2j}, \ldots, x_{kj}$ là các giá trị cụ thể của các biến độc lập; và $\varepsilon_j$ là biến ngẫu nhiên có kỳ vọng bằng 0 và phương sai $\sigma^2$, tức phương sai chung của các tiểu quần thể Y. Để xây dựng khoảng tin cậy và kiểm định giả thuyết về các hệ số hồi quy, ta giả định các $\varepsilon_j$ phân phối chuẩn và độc lập. Phương trình 10.2.1 chính là mô hình hồi quy tuyến tính bội (multiple linear regression model).

Khi có hai biến độc lập, mô hình là

$$y_j = \beta_0 + \beta_1 x_{1j} + \beta_2 x_{2j} + \varepsilon_j \tag{10.2.2}$$

và một mặt phẳng trong không gian ba chiều có thể được khớp (fitted) với các điểm dữ liệu như minh họa ở <FigRef figs="10.2.1">Hình 10.2.1</FigRef>. Khi mô hình có nhiều hơn hai biến độc lập, về mặt hình học nó là một siêu phẳng (hyperplane). Độ lệch của một điểm so với mặt phẳng là

$$\varepsilon_j = y_j - \beta_0 - \beta_1 x_{1j} - \beta_2 x_{2j} \tag{10.2.3}$$

Trong phương trình 10.2.2, $\beta_0$ là điểm mặt phẳng cắt trục Y (tung độ gốc — Y-intercept của mặt phẳng); $\beta_1$ đo mức thay đổi trung bình của Y khi $X_1$ tăng một đơn vị trong khi $X_2$ giữ nguyên, và $\beta_2$ đo mức thay đổi trung bình của Y khi $X_2$ tăng một đơn vị trong khi $X_1$ giữ nguyên. Vì vậy $\beta_1$ và $\beta_2$ được gọi là các hệ số hồi quy riêng phần (partial regression coefficients).

</template>
</Parallel>

<figure id="fig-10-2-1" data-figs="10.2.1">
  <img src="/figs/ch10/fig-10-2-1.png" alt="Fig. 10.2.1 Multiple regression plane and scatter of points" />
  <figcaption><strong>Fig. 10.2.1</strong> Multiple regression plane and scatter of points.<br><strong>Hình 10.2.1</strong> Mặt phẳng hồi quy bội và đám mây điểm quan sát.</figcaption>
</figure>

<BiHeading anchor="uoc-luong-phuong-trinh-10-3" en="10.3 Obtaining the Multiple Regression Equation" vi="10.3 Ước lượng phương trình hồi quy bội" />

<Parallel>
<template #en>

Unbiased estimates of the parameters of the model in Equation 10.2.1 are obtained by the method of least squares (least squares): the sum of the squared deviations of the observed values of Y from the fitted regression surface is minimized. In the three-variable case the sum of squared deviations of the observations from the plane is a minimum when $\beta_0, \beta_1, \ldots, \beta_k$ are estimated by least squares. That is, sample estimates of $\beta_0, \beta_1, \ldots, \beta_k$ are selected so that the quantity

$$\sum \varepsilon_j^2 = \sum (y_j - \hat{y}_j)^2 \tag{10.3.1}$$

is minimized, where $\hat{y}_j$ is the value of Y calculated from the estimated equation. Estimates may be obtained by tedious hand calculations, but that is a waste of time when a computer is available.

Prior to the analysis it is useful to construct plots of the relationships among the variables: separate plots of each pair $(X_1, X_2)$, $(X_1, Y)$, and $(X_2, Y)$, displayed simultaneously in a matrix format as in <FigRef figs="10.3.1">Fig. 10.3.1</FigRef>.

</template>
<template #vi>

Các ước lượng không chệch (unbiased estimates) của các tham số trong phương trình 10.2.1 thu được bằng phương pháp bình phương tối thiểu (least squares): tổng bình phương các độ lệch của các giá trị Y quan sát so với mặt hồi quy đã khớp được cực tiểu hóa. Trong trường hợp ba biến, tổng bình phương các độ lệch của các quan sát so với mặt phẳng đạt cực tiểu khi $\beta_0, \beta_1, \ldots, \beta_k$ được ước lượng bằng bình phương tối thiểu. Nghĩa là, các ước lượng mẫu của $\beta_0, \beta_1, \ldots, \beta_k$ được chọn sao cho đại lượng

$$\sum \varepsilon_j^2 = \sum (y_j - \hat{y}_j)^2 \tag{10.3.1}$$

đạt cực tiểu, trong đó $\hat{y}_j$ là giá trị Y tính từ phương trình ước lượng. Có thể ước lượng bằng tính toán tay, nhưng cách này tẻ nhạt, tốn thời gian, dễ sai số và lãng phí khi đã có máy tính.

Trước khi phân tích, nên vẽ các đồ thị thể hiện mối liên hệ giữa các biến: vẽ riêng từng cặp $(X_1, X_2)$, $(X_1, Y)$ và $(X_2, Y)$, hiển thị đồng thời dưới dạng ma trận như ở <FigRef figs="10.3.1">Hình 10.3.1</FigRef>.

</template>
</Parallel>

<figure id="fig-10-3-1" data-figs="10.3.1">
  <img src="/figs/ch10/fig-10-3-1.png" alt="Fig. 10.3.1 SPSS matrix scatter plot of the CDA data" />
  <figcaption><strong>Fig. 10.3.1</strong> SPSS matrix scatter plot of the data in Table 10.3.1 (CDA, age, education level).<br><strong>Hình 10.3.1</strong> Ma trận biểu đồ phân tán SPSS của dữ liệu Bảng 10.3.1 (CDA, tuổi, trình độ học vấn).</figcaption>
</figure>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 10.3.1.** Jansen and Keller studied 71 community-dwelling older women to predict the capacity to direct attention (CDA) from age ($X_1$, years) and education level ($X_2$, years of schooling). CDA scores ranged from $-7.65$ to $9.61$, with higher scores indicating better attentional functioning. The measurements are shown in Table 10.3.1 (see the data table in the textbook, with variables Age, Ed-Level, CDA). From the matrix scatter plot we expect a negative relationship between CDA and age and a positive relationship between CDA and education level.

Solution: Using the MINITAB regression procedure (Stat ➤ Regression ➤ Regression, with Y in Response and $X_1$, $X_2$ in Predictors), the sample multiple regression equation is

$$\hat{y}_j = 5.49 - 0.184 x_{1j} + 0.611 x_{2j}$$

with $S = 3.134$, $R^2 = 37.1\%$, $R^2$ (adjusted) $= 35.2\%$, and ANOVA $F = 20.02$ on 2 and 68 degrees of freedom ($p < 0.001$). The SAS output gives the same estimates (Intercept $5.49407$, AGE $-0.18412$, EDUC $0.61078$).

</template>
<template #vi>

**Ví dụ 10.3.1.** Jansen và Keller nghiên cứu 71 phụ nữ cao tuổi sống trong cộng đồng để dự báo năng lực định hướng chú ý (capacity to direct attention — CDA) từ tuổi ($X_1$, tính bằng năm) và trình độ học vấn ($X_2$, số năm đi học). Điểm CDA dao động từ $-7{,}65$ đến $9{,}61$; điểm càng cao thì chức năng chú ý càng tốt. Các số đo được trình bày trong Bảng 10.3.1 (xem bảng dữ liệu trong sách gốc với các biến Age, Ed-Level, CDA). Từ ma trận biểu đồ phân tán, ta dự đoán mối liên hệ nghịch giữa CDA và tuổi, và mối liên hệ thuận giữa CDA và trình độ học vấn.

Lời giải: Dùng thủ tục hồi quy của MINITAB (Stat ➤ Regression ➤ Regression, nhập Y vào Response và $X_1$, $X_2$ vào Predictors), phương trình hồi quy bội mẫu là

$$\hat{y}_j = 5{,}49 - 0{,}184 x_{1j} + 0{,}611 x_{2j}$$

với $S = 3{,}134$, $R^2 = 37{,}1\%$, $R^2$ hiệu chỉnh $= 35{,}2\%$, và phân tích phương sai cho $F = 20{,}02$ với 2 và 68 bậc tự do ($p < 0{,}001$). Kết quả SAS cho các ước lượng trùng khớp (hệ số chặn $5{,}49407$; AGE $-0{,}18412$; EDUC $0{,}61078$).

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="bai-tap-10-3" en="Exercises 10.3 (selection)" vi="Bài tập 10.3 (chọn lọc)" />

<Parallel>
<template #en>

Obtain the regression equation for each data set. 10.3.1 (Naeije): maximum mouth opening MMO (Y, mm) with mandibular length ML ($X_1$, mm) and rotation angle RA ($X_2$, degrees), $n = 35$. 10.3.2 (Son et al.): caregiver burden KBI (Y) with ADL ($X_1$), memory/behavior problems MEM ($X_2$), cognitive impairment COG ($X_3$), $n = 100$. 10.3.3: admission rates (Y) with availability index ($X_1$) and indigency index ($X_2$), $n = 10$. 10.3.4: postoperative length of stay (Y) with number of medical problems ($X_1$) and preoperative stay ($X_2$), $n = 20$. 10.3.5: state board score (Y) with final school score ($X_1$) and aptitude score ($X_2$), $n = 25$. 10.3.6: mean arterial blood pressure (Y) with age, weight, body surface area, hypertension duration, basal pulse, and stress ($X_1$–$X_6$), $n = 20$. Full data tables are given in the textbook.

</template>
<template #vi>

Hãy ước lượng phương trình hồi quy cho từng bộ dữ liệu. 10.3.1 (Naeije): độ há miệng tối đa MMO (Y, mm) theo chiều dài xương hàm dưới ML ($X_1$, mm) và góc xoay RA ($X_2$, độ), $n = 35$. 10.3.2 (Son và cộng sự): gánh nặng chăm sóc KBI (Y) theo ADL ($X_1$), vấn đề trí nhớ/hành vi MEM ($X_2$), suy giảm nhận thức COG ($X_3$), $n = 100$. 10.3.3: tỷ lệ nhập viện (Y) theo chỉ số sẵn có dịch vụ ($X_1$) và chỉ số nghèo ($X_2$), $n = 10$. 10.3.4: thời gian nằm viện sau mổ (Y) theo số bệnh kèm theo ($X_1$) và thời gian nằm viện trước mổ ($X_2$), $n = 20$. 10.3.5: điểm thi quốc gia (Y) theo điểm cuối khóa ($X_1$) và điểm năng khiếu ($X_2$), $n = 25$. 10.3.6: huyết áp động mạch trung bình (Y) theo tuổi, cân nặng, diện tích cơ thể, thời gian tăng huyết áp, mạch nền và stress ($X_1$–$X_6$), $n = 20$. Bảng số liệu đầy đủ xem trong sách gốc.

</template>
</Parallel>

<BiHeading anchor="danh-gia-phuong-trinh-10-4" en="10.4 Evaluating the Multiple Regression Equation" vi="10.4 Đánh giá phương trình hồi quy bội" />

<Parallel>
<template #en>

Before using a multiple regression equation, determine whether it is worth using. Attention focuses on the coefficient of multiple determination and the partial regression coefficients.

The Coefficient of Multiple Determination. The total variation in Y is partitioned into explained variation (measured by the sum of squares due to regression, SSR: squared deviations of the calculated values $\hat{y}_j$ from the mean $\bar{y}$) and unexplained variation (the error sum of squares, SSE: squared deviations of the observations $y_j$ from $\hat{y}_j$):

$$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE} \tag{10.4.1}$$

$$\sum (y_j - \bar{y})^2 = \sum (\hat{y}_j - \bar{y})^2 + \sum (y_j - \hat{y}_j)^2$$

The coefficient of multiple determination is

$$R^2_{y.12\ldots k} = \frac{\sum (\hat{y}_j - \bar{y})^2}{\sum (y_j - \bar{y})^2} = \frac{\mathrm{SSR}}{\mathrm{SST}} \tag{10.4.2}$$

the proportion of total variation in Y explained by the regression of Y on $X_1, \ldots, X_k$ — a measure of goodness of fit, analogous to $r^2$ in Chapter 9. For Example 10.3.1, $R^2_{y.12} = 393.39/1061.36 = 0.371$: about $37.1\%$ of the variation in CDA is explained by age and education level.

Testing the Regression Hypothesis. To test overall significance ($H_0: \beta_1 = \beta_2 = \cdots = \beta_k = 0$), use V.R. $= \mathrm{MSR}/\mathrm{MSE}$ from the ANOVA table (Table 10.4.1), distributed as $F$ with $k$ and $n - k - 1$ degrees of freedom when $H_0$ is true. For Example 10.3.1, V.R. $= 20.02$ exceeds the critical value $4.95$ ($\alpha = 0.01$; 2 and 68 d.f.), so $H_0$ is rejected ($p < 0.005$): there is a linear relationship among the three variables.

Inferences Regarding Individual $\beta_i$. To test $H_0: \beta_i = \beta_{i0}$, compute

$$t = \frac{\hat{\beta}_i - \beta_{i0}}{s_{\hat{\beta}_i}} \tag{10.4.3}$$

with $n - k - 1$ degrees of freedom; the $s_{\hat{\beta}_i}$ are part of standard computer output. For Example 10.3.1, $t = -0.18412/0.04851 = -3.80$ for age and $t = 4.50$ for education (critical $\pm 1.9957$, 68 d.f., $\alpha = 0.05$); both are rejected ($p < 0.01$). A $100(1-\alpha)\%$ confidence interval for $\beta_i$ is $\hat{\beta}_i \pm t_{(1-\alpha/2),\,n-k-1}\, s_{\hat{\beta}_i}$. The 95% intervals are $(-0.2810, -0.0873)$ for $\beta_1$ and $(0.3400, 0.8816)$ for $\beta_2$.

Precautions. Multiple tests and intervals from the same data need family-wise error adjustments. Apparent inconsistencies can occur (e.g., significant $R^2$ with no significant $\hat{\beta}_i$, or vice versa); a significant $R^2$ with significant coefficients (as here) does not always occur — situation 2 (significant $R^2$, only some significant $\hat{\beta}_i$) is very common with many predictors.

</template>
<template #vi>

Trước khi sử dụng một phương trình hồi quy bội, cần xác định xem nó có đáng dùng hay không. Trọng tâm đánh giá đặt vào hệ số xác định bội (coefficient of multiple determination) và các hệ số hồi quy riêng phần.

Hệ số xác định bội. Tổng biến thiên của Y được tách thành biến thiên được giải thích (đo bằng tổng bình phương do hồi quy, SSR: bình phương độ lệch của các giá trị tính toán $\hat{y}_j$ so với số trung bình $\bar{y}$) và biến thiên chưa được giải thích (tổng bình phương sai số, SSE: bình phương độ lệch của các quan sát $y_j$ so với $\hat{y}_j$):

$$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE} \tag{10.4.1}$$

$$\sum (y_j - \bar{y})^2 = \sum (\hat{y}_j - \bar{y})^2 + \sum (y_j - \hat{y}_j)^2$$

Hệ số xác định bội là

$$R^2_{y.12\ldots k} = \frac{\sum (\hat{y}_j - \bar{y})^2}{\sum (y_j - \bar{y})^2} = \frac{\mathrm{SSR}}{\mathrm{SST}} \tag{10.4.2}$$

tức tỷ lệ tổng biến thiên của Y được giải thích bởi hồi quy của Y theo $X_1, \ldots, X_k$ — thước đo độ phù hợp (goodness of fit), tương tự $r^2$ ở Chương 9. Với Ví dụ 10.3.1, $R^2_{y.12} = 393{,}39/1061{,}36 = 0{,}371$: khoảng $37{,}1\%$ biến thiên của CDA được giải thích bởi tuổi và trình độ học vấn.

Kiểm định giả thuyết hồi quy. Để kiểm định ý nghĩa tổng thể ($H_0: \beta_1 = \beta_2 = \cdots = \beta_k = 0$), dùng V.R. $= \mathrm{MSR}/\mathrm{MSE}$ từ bảng ANOVA (Bảng 10.4.1), phân phối $F$ với $k$ và $n - k - 1$ bậc tự do khi $H_0$ đúng. Với Ví dụ 10.3.1, V.R. $= 20{,}02$ vượt giá trị tới hạn $4{,}95$ ($\alpha = 0{,}01$; bậc tự do 2 và 68) nên bác bỏ $H_0$ ($p < 0{,}005$): tồn tại mối liên hệ tuyến tính giữa ba biến.

Suy luận về từng $\beta_i$. Để kiểm định $H_0: \beta_i = \beta_{i0}$, tính

$$t = \frac{\hat{\beta}_i - \beta_{i0}}{s_{\hat{\beta}_i}} \tag{10.4.3}$$

với $n - k - 1$ bậc tự do; các $s_{\hat{\beta}_i}$ có sẵn trong kết quả máy tính. Với Ví dụ 10.3.1, $t = -0{,}18412/0{,}04851 = -3{,}80$ cho tuổi và $t = 4{,}50$ cho học vấn (tới hạn $\pm 1{,}9957$, 68 bậc tự do, $\alpha = 0{,}05$); cả hai đều bị bác bỏ ($p < 0{,}01$). Khoảng tin cậy $100(1-\alpha)\%$ cho $\beta_i$ là $\hat{\beta}_i \pm t_{(1-\alpha/2),\,n-k-1}\, s_{\hat{\beta}_i}$. Các khoảng 95% là $(-0{,}2810; -0{,}0873)$ cho $\beta_1$ và $(0{,}3400; 0{,}8816)$ cho $\beta_2$.

Thận trọng. Các kiểm định và khoảng tin cậy bội từ cùng một dữ liệu cần hiệu chỉnh sai số họ (family-wise error rates). Có thể gặp kết quả dường như mâu thuẫn (ví dụ $R^2$ có ý nghĩa nhưng không có $\hat{\beta}_i$ nào có ý nghĩa, hoặc ngược lại); trường hợp $R^2$ có ý nghĩa kèm các hệ số đều có ý nghĩa (như ở đây) không phải lúc nào cũng xảy ra — trường hợp 2 ($R^2$ có ý nghĩa, chỉ một số $\hat{\beta}_i$ có ý nghĩa) rất phổ biến khi có nhiều biến dự báo.

</template>
</Parallel>

<BiHeading anchor="bang-anova-hoi-quy-boi" en="ANOVA Table for Multiple Regression (Table 10.4.1)" vi="Bảng ANOVA cho hồi quy bội (Bảng 10.4.1)" />

| Source | SS | d.f. | MS | V.R. |
|---|---|---|---|---|
| Due to regression | SSR | $k$ | MSR $= \mathrm{SSR}/k$ | MSR/MSE |
| About regression | SSE | $n - k - 1$ | MSE $= \mathrm{SSE}/(n-k-1)$ | |
| Total | SST | $n - 1$ | | |

| Nguồn | SS | Bậc tự do | MS | V.R. |
|---|---|---|---|---|
| Do hồi quy | SSR | $k$ | MSR $= \mathrm{SSR}/k$ | MSR/MSE |
| Quanh hồi quy (sai số) | SSE | $n - k - 1$ | MSE $= \mathrm{SSE}/(n-k-1)$ | |
| Toàn phần | SST | $n - 1$ | | |

<BiHeading anchor="su-dung-phuong-trinh-10-5" en="10.5 Using the Multiple Regression Equation" vi="10.5 Sử dụng phương trình hồi quy bội" />

<Parallel>
<template #en>

As in simple linear regression, the multiple regression equation gives a computed value $\hat{y}_j$ for given values of the X variables:

$$\hat{y}_j = \hat{\beta}_0 + \hat{\beta}_1 x_{1j} + \cdots + \hat{\beta}_k x_{kj} \tag{10.5.1}$$

$\hat{y}_j$ may be interpreted as an estimate of the mean of the Y subpopulation for that combination of X values (the equation is then an estimating equation), or as the value Y is most likely to assume (a predicted value; the equation is then a prediction equation). In the first case the interval about $\hat{y}_j$ is a confidence interval,

$$\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s_{\hat{y}_j} \tag{10.5.2}$$

and in the second case a (wider) prediction interval,

$$\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s'_{\hat{y}_j} \tag{10.5.3}$$

where $s_{\hat{y}_j}$ and $s'_{\hat{y}_j}$ are the standard error of the estimate and of the prediction. Their computation is complicated and left to the computer.

</template>
<template #vi>

Như trong hồi quy đơn, phương trình hồi quy bội cho một giá trị tính toán $\hat{y}_j$ ứng với các giá trị cho trước của các biến X:

$$\hat{y}_j = \hat{\beta}_0 + \hat{\beta}_1 x_{1j} + \cdots + \hat{\beta}_k x_{kj} \tag{10.5.1}$$

$\hat{y}_j$ có thể hiểu là ước lượng (estimate) của số trung bình tiểu quần thể Y ứng với tổ hợp giá trị X đó (khi ấy phương trình là phương trình ước lượng — estimating equation), hoặc là giá trị mà Y có khả năng nhận nhất (giá trị dự báo — predicted value; phương trình là phương trình dự báo — prediction equation). Trong trường hợp thứ nhất, khoảng quanh $\hat{y}_j$ là khoảng tin cậy (confidence interval),

$$\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s_{\hat{y}_j} \tag{10.5.2}$$

trong trường hợp thứ hai là khoảng dự báo (prediction interval, rộng hơn),

$$\hat{y}_j \pm t_{(1-\alpha/2),\,n-k-1}\, s'_{\hat{y}_j} \tag{10.5.3}$$

trong đó $s_{\hat{y}_j}$ và $s'_{\hat{y}_j}$ lần lượt là sai số chuẩn của ước lượng và của dự báo. Việc tính chúng khá phức tạp nên giao cho máy tính.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

**Example 10.5.1.** For the CDA data, construct a 95% confidence interval for the mean CDA score among 68-year-olds with 12 years of education ($x_{1j} = 68$, $x_{2j} = 12$), and predict the CDA score of one such subject. The point estimate (and point prediction) is $\hat{y}_j = 5.49 - 0.184(68) + 0.611(12) = 0.31$. MINITAB (enter 68 and 12 under "Prediction intervals for new observations") gives Fit $= 0.303$, SE Fit $= 0.460$, 95% C.I. $(-0.615, 1.221)$, and 95% P.I. $(-6.093, 6.699)$. We are 95% confident the interval $(-0.615, 1.221)$ covers the subpopulation mean; we are 95% confident an individual subject scores between $-6.093$ and $6.699$. The P.I. is wider than the C.I. — estimating a mean response is easier than predicting an individual observation.

</template>
<template #vi>

**Ví dụ 10.5.1.** Với dữ liệu CDA, xây dựng khoảng tin cậy 95% cho điểm CDA trung bình của nhóm người 68 tuổi có 12 năm đi học ($x_{1j} = 68$, $x_{2j} = 12$), và dự báo điểm CDA của một cá nhân như vậy. Điểm ước lượng (cũng là điểm dự báo) là $\hat{y}_j = 5{,}49 - 0{,}184(68) + 0{,}611(12) = 0{,}31$. MINITAB (nhập 68 và 12 vào "Prediction intervals for new observations") cho Fit $= 0{,}303$, SE Fit $= 0{,}460$, khoảng tin cậy 95% $(-0{,}615; 1{,}221)$ và khoảng dự báo 95% $(-6{,}093; 6{,}699)$. Ta tin tưởng 95% rằng khoảng $(-0{,}615; 1{,}221)$ chứa số trung bình của tiểu quần thể; và tin tưởng 95% rằng một cá nhân có điểm trong khoảng $-6{,}093$ đến $6{,}699$. Khoảng dự báo rộng hơn khoảng tin cậy — ước lượng đáp ứng trung bình dễ hơn dự báo một quan sát cá thể.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="bai-tap-10-4-10-5" en="Exercises 10.4–10.5 (selection)" vi="Bài tập 10.4–10.5 (chọn lọc)" />

<CalloutBox type="example" badge="Bài tập · Exercises">

<Parallel compact>
<template #en>

For Exercises 10.3.1–10.3.6: (a) calculate $R^2$; (b) perform ANOVA; (c) test each $\hat{\beta}_i$ ($\alpha = 0.05$, with p values); (d) construct 95% confidence intervals for significant slopes (Ex. 10.4.1–10.4.6). For Exercises 10.5.1–10.5.6 compute $\hat{y}$ with 95% confidence and prediction intervals at: (95, 35), (50, 20, 22), (5, 6), (1, 2), (90, 80), and (50, 95.0, 2.00, 6.00, 75, 70). Full data tables are in the textbook; complete solutions require statistical software.

</template>
<template #vi>

Với các Bài tập 10.3.1–10.3.6: (a) tính $R^2$; (b) phân tích phương sai; (c) kiểm định từng $\hat{\beta}_i$ ($\alpha = 0{,}05$, kèm p value); (d) xây dựng khoảng tin cậy 95% cho các hệ số góc có ý nghĩa (Bài tập 10.4.1–10.4.6). Với các Bài tập 10.5.1–10.5.6, tính $\hat{y}$ cùng khoảng tin cậy và khoảng dự báo 95% tại: (95; 35), (50; 20; 22), (5; 6), (1; 2), (90; 80) và (50; 95,0; 2,00; 6,00; 75; 70). Bảng số liệu đầy đủ xem trong sách gốc; giải trọn vẹn cần dùng phần mềm thống kê.

</template>
</Parallel>

</CalloutBox>
