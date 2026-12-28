---
title: "Chapter 2: Descriptive Statistics (part 1)"
description: "Chương 2: Thống kê mô tả — tổng quan, mảng đã sắp xếp, phân phối tần số"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 1 · Giới thiệu</span><span class=\"nav-en\">Chapter 1 · Introduction</span></span>"
  link: "/ch01/gioi-thieu-thong-ke-sinh-hoc"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đo lường khuynh hướng trung tâm</span><span class=\"nav-en\">Measures of Central Tendency</span></span>"
  link: "/ch02/do-luong-mo-ta"
---

<BiHeading :level="1" anchor="chuong-2" en="Chapter 2: Descriptive Statistics" vi="Chương 2: Thống kê mô tả" />

<BiHeading anchor="tong-quan-chuong" en="Chapter Overview" vi="Tổng quan chương" />

<Parallel>
<template #en>

This chapter introduces a set of basic procedures and statistical measures for describing data. Data generally consist of an extensive number of measurements or observations that are too numerous or complicated to be understood through simple observation. This chapter therefore introduces several techniques including the construction of tables, graphical displays, and basic statistical computations.

- 2.1 Introduction
- 2.2 The ordered array
- 2.3 Grouped data: the frequency distribution
- 2.4 Descriptive statistics: measures of central tendency
- 2.5 Descriptive statistics: measures of dispersion
- 2.6 Summary

</template>
<template #vi>

Chương này giới thiệu một tập hợp các thủ tục cơ bản và các số đo thống kê dùng để mô tả dữ liệu. Dữ liệu thường gồm rất nhiều phép đo hay quan sát, quá nhiều và phức tạp nên không thể hiểu được chỉ bằng cách nhìn lướt qua. Vì vậy chương này giới thiệu một số kỹ thuật như lập bảng, vẽ đồ thị minh họa và các phép tính thống kê cơ bản.

- 2.1 Giới thiệu
- 2.2 Dãy đã sắp xếp (ordered array)
- 2.3 Dữ liệu gộp nhóm: phân phối tần số (frequency distribution)
- 2.4 Thống kê mô tả: các số đo khuynh hướng trung tâm
- 2.5 Thống kê mô tả: các số đo độ phân tán
- 2.6 Tóm tắt

</template>
</Parallel>

<BiHeading anchor="muc-tieu-hoc-tap" en="Learning Outcomes" vi="Mục tiêu học tập" />

<Parallel>
<template #en>

After studying this chapter, the student will:

1. understand how data can be appropriately organized and displayed.
2. understand how to reduce data sets into a few useful, descriptive measures.
3. be able to calculate and interpret measures of central tendency, such as the mean, median, and mode.
4. be able to calculate and interpret measures of dispersion, such as the range, variance, and standard deviation.

</template>
<template #vi>

Sau khi học xong chương này, người học sẽ:

1. hiểu cách tổ chức và trình bày dữ liệu một cách phù hợp.
2. hiểu cách rút gọn một tập dữ liệu thành một vài số đo mô tả hữu ích.
3. tính toán và diễn giải được các số đo khuynh hướng trung tâm như số trung bình (mean), số trung vị (median) và số mode.
4. tính toán và diễn giải được các số đo độ phân tán như khoảng biến thiên (range), phương sai (variance) và độ lệch chuẩn (standard deviation).

</template>
</Parallel>

<BiHeading anchor="gioi-thieu" en="2.1 Introduction" vi="2.1 Giới thiệu" />

<Parallel>
<template #en>

In Chapter 1 we stated that the taking of a measurement and the process of counting yield numbers that contain information. The objective of the person applying the tools of statistics to these numbers is to determine the nature of this information. This task is made much easier if the numbers are organized and summarized.

In this chapter we learn several techniques for organizing and summarizing data so that we may more easily determine what information they contain. The ultimate in summarization of data is the calculation of a single number that in some way conveys important information about the data from which it was calculated. Such single numbers that are used to describe data are called descriptive measures.

The purpose of this chapter is to equip you with skills that will enable you to manipulate the information — in the form of numbers — that you encounter as a health sciences professional. The better able you are to manipulate such information, the better understanding you will have of the environment and forces that generate the information.

</template>
<template #vi>

Trong Chương 1 ta đã nói rằng phép đo và việc đếm cho ra những con số chứa đựng thông tin. Mục tiêu của người vận dụng các công cụ thống kê vào những con số này là xác định bản chất của thông tin đó — và công việc sẽ dễ dàng hơn nhiều nếu các con số được tổ chức, tóm tắt lại.

Trong chương này ta học một số kỹ thuật tổ chức và tóm tắt dữ liệu để dễ dàng nhận ra thông tin chúng chứa đựng. Mức tóm tắt cao nhất là tính ra một con số duy nhất mà bằng cách nào đó truyền tải thông tin quan trọng về tập dữ liệu đã sinh ra nó. Những con số đơn lẻ dùng để mô tả dữ liệu như vậy được gọi là các số đo mô tả (descriptive measures).

Mục đích của chương này là trang bị cho bạn kỹ năng xử lý thông tin — dưới dạng các con số — mà bạn sẽ gặp trong công việc chuyên môn khoa học sức khỏe. Bạn càng thành thạo xử lý thông tin, bạn càng hiểu rõ môi trường và các yếu tố đã sinh ra thông tin đó.

</template>
</Parallel>

<BiHeading anchor="day-da-sap-xep" en="2.2 The Ordered Array" vi="2.2 Dãy đã sắp xếp" />

<Parallel>
<template #en>

A first step in organizing data is the preparation of an ordered array. An ordered array is a listing of the values of a collection (either population or sample) in order of magnitude from the smallest value to the largest value. If the number of measurements to be ordered is of any appreciable size, the use of a computer to prepare the ordered array is highly desirable.

An ordered array enables one to determine quickly the value of the smallest measurement, the value of the largest measurement, and other facts about the arrayed data that might be needed in a hurry. We illustrate the construction of an ordered array with the data discussed in Example 1.4.1.

**Example 2.2.1.** Table 1.4.1 contains a list of the ages of subjects who participated in the study on smoking cessation discussed in Example 1.4.1. As can be seen, this unordered table requires considerable searching to ascertain such elementary information as the age of the youngest and oldest subjects.

**Solution:** Table 2.2.1 presents the data of Table 1.4.1 in the form of an ordered array. By referring to Table 2.2.1 we are able to determine quickly the age of the youngest subject (30) and the age of the oldest subject (82). We also readily note that about one-third of the subjects are 50 years of age or younger.

**Computer analysis.** If the data are to be analyzed by a computer, it may be undesirable to prepare an ordered array, unless one is needed for reference purposes or for some other use. A computer does not need its user to first construct an ordered array before carrying out further analysis. <FigRef figs="2.2.1">Figure 2.2.1</FigRef> shows the MINITAB dialog box used to sort the age data of Example 2.2.1.

</template>
<template #vi>

Bước đầu tiên khi tổ chức dữ liệu là lập một dãy đã sắp xếp (ordered array): liệt kê các giá trị của một tập hợp (quần thể hay mẫu) theo thứ tự từ nhỏ nhất đến lớn nhất. Nếu số phép đo cần sắp xếp khá lớn, nên dùng máy tính để lập dãy này.

Dãy đã sắp xếp giúp ta nhanh chóng xác định giá trị nhỏ nhất, giá trị lớn nhất và các thông tin khác có thể cần gấp. Ta minh họa cách lập dãy đã sắp xếp bằng dữ liệu trong Ví dụ 1.4.1.

**Ví dụ 2.2.1.** Bảng 1.4.1 liệt kê tuổi của các đối tượng tham gia nghiên cứu cai thuốc lá trong Ví dụ 1.4.1. Bảng chưa sắp xếp này đòi hỏi phải dò tìm khá nhiều mới biết được những thông tin sơ đẳng như tuổi của người trẻ nhất và lớn tuổi nhất.

**Lời giải:** Bảng 2.2.1 trình bày dữ liệu của Bảng 1.4.1 dưới dạng dãy đã sắp xếp. Nhờ đó ta nhanh chóng xác định tuổi nhỏ nhất (30) và lớn nhất (82), đồng thời dễ dàng nhận thấy khoảng một phần ba đối tượng từ 50 tuổi trở xuống.

**Phân tích bằng máy tính.** Nếu dữ liệu sẽ được phân tích bằng máy tính thì không nhất thiết phải lập dãy đã sắp xếp, trừ khi cần để tra cứu hay mục đích khác. Máy tính không đòi hỏi người dùng phải lập dãy đã sắp xếp trước khi phân tích tiếp. <FigRef figs="2.2.1">Hình 2.2.1</FigRef> cho thấy hộp thoại MINITAB dùng để sắp xếp dữ liệu tuổi trong Ví dụ 2.2.1.

</template>
</Parallel>

<figure id="fig-2-2-1" data-figs="2.2.1">
  <img src="/figs/ch02/fig-2-2-1.png" alt="Fig. 2.2.1 MINITAB dialog box for Example 2.2.1" />
  <figcaption><strong>Fig. 2.2.1</strong> MINITAB dialog box for Example 2.2.1.<br><strong>Hình 2.2.1</strong> Hộp thoại MINITAB dùng trong Ví dụ 2.2.1.</figcaption>
</figure>

<BiHeading anchor="du-lieu-gop-nhom" en="2.3 Grouped Data: The Frequency Distribution" vi="2.3 Dữ liệu gộp nhóm: Phân phối tần số" />

<Parallel>
<template #en>

Even an ordered array can be unwieldy when the data set is large. Grouping the observations into a frequency distribution — a table showing how the values of the variable are distributed among specified class intervals — makes the structure of the data much easier to grasp. Table 2.3.1 shows the frequency distribution of the ages of the 189 subjects, and Table 2.3.2 adds cumulative frequency, relative frequency, and cumulative relative frequency columns.

Graphical displays carry the same information further. A histogram uses the class limits as the base of rectangles (<FigRef figs="2.3.2">Figure 2.3.2</FigRef>); a frequency polygon joins the midpoints of the interval tops with line segments (<FigRef figs="2.3.4">Figure 2.3.4</FigRef>); combining both gives <FigRef figs="2.3.5">Figure 2.3.5</FigRef>. For small data sets, a stem-and-leaf display preserves each observation while showing the shape of the distribution (<FigRef figs="2.3.7">Figures 2.3.7–2.3.8</FigRef>).

</template>
<template #vi>

Ngay cả dãy đã sắp xếp cũng trở nên cồng kềnh khi tập dữ liệu lớn. Gộp các quan sát thành một phân phối tần số (frequency distribution) — bảng cho thấy các giá trị của biến phân bố ra sao giữa các khoảng lớp — giúp nắm bắt cấu trúc dữ liệu dễ dàng hơn nhiều. Bảng 2.3.1 là phân phối tần số tuổi của 189 đối tượng, còn Bảng 2.3.2 bổ sung thêm các cột tần số tích lũy, tần suất và tần suất tích lũy.

Các đồ thị truyền tải cùng thông tin một cách trực quan hơn. Histogram dùng giới hạn lớp làm đáy các hình chữ nhật (<FigRef figs="2.3.2">Hình 2.3.2</FigRef>); đa giác tần số nối các trung điểm đỉnh khoảng bằng đoạn thẳng (<FigRef figs="2.3.4">Hình 2.3.4</FigRef>); kết hợp cả hai cho <FigRef figs="2.3.5">Hình 2.3.5</FigRef>. Với tập dữ liệu nhỏ, biểu đồ thân–lá (stem-and-leaf display) giữ lại từng quan sát mà vẫn thể hiện hình dạng phân phối (<FigRef figs="2.3.7 2.3.8">Hình 2.3.7–2.3.8</FigRef>).

</template>
</Parallel>

<figure id="fig-2-3-2" data-figs="2.3.2">
  <img src="/figs/ch02/fig-2-3-2.png" alt="Fig. 2.3.2 Histogram of ages of 189 subjects" />
  <figcaption><strong>Fig. 2.3.2</strong> Histogram of ages of 189 subjects from Table 2.3.1.<br><strong>Hình 2.3.2</strong> Histogram tuổi của 189 đối tượng trong Bảng 2.3.1.</figcaption>
</figure>

<figure id="fig-2-3-4" data-figs="2.3.4">
  <img src="/figs/ch02/fig-2-3-4.png" alt="Fig. 2.3.4 Frequency polygon for the ages of 189 subjects" />
  <figcaption><strong>Fig. 2.3.4</strong> Frequency polygon for the ages of 189 subjects shown in Table 2.2.1.<br><strong>Hình 2.3.4</strong> Đa giác tần số tuổi của 189 đối tượng trong Bảng 2.2.1.</figcaption>
</figure>

<figure id="fig-2-3-5" data-figs="2.3.5">
  <img src="/figs/ch02/fig-2-3-5.png" alt="Fig. 2.3.5 Histogram and frequency polygon" />
  <figcaption><strong>Fig. 2.3.5</strong> Histogram and frequency polygon for the ages of 189 subjects shown in Table 2.2.1.<br><strong>Hình 2.3.5</strong> Histogram kết hợp đa giác tần số tuổi của 189 đối tượng trong Bảng 2.2.1.</figcaption>
</figure>

<figure id="fig-2-3-7" data-figs="2.3.7 2.3.8">
  <img src="/figs/ch02/fig-2-3-7.png" alt="Fig. 2.3.7 Stem-and-leaf display prepared by MINITAB" />
  <figcaption><strong>Fig. 2.3.7</strong> Stem-and-leaf display prepared by MINITAB from the data on subjects' ages shown in Table 2.2.1.<br><strong>Hình 2.3.7</strong> Biểu đồ thân–lá do MINITAB vẽ từ dữ liệu tuổi trong Bảng 2.2.1 (Hình 2.3.8 dùng khoảng lớp 5).</figcaption>
</figure>

*(Còn tiếp: 2.4 số đo khuynh hướng trung tâm — 2.6 tóm tắt, đang biên soạn.)*
