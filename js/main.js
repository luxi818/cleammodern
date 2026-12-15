// 成人百科落地页公共脚本
document.addEventListener("DOMContentLoaded", function () {
  // 平滑滚动到锚点（如有）
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = this.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // FAQ 打开时关闭其他（手风琴）
  var faqs = document.querySelectorAll(".faq details");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) {
        faqs.forEach(function (other) {
          if (other !== d) other.open = false;
        });
      }
    });
  });

  // 外部链接新窗口 + 安全属性（已写在 HTML，此处做兜底）
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (!a.target) a.target = "_blank";
    if (!a.rel) a.rel = "noopener noreferrer";
  });
});
