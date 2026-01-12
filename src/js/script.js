jQuery(function ($) {
  // この中であればWordpressでも「$」が使用可能になる

  var topBtn = $(".pagetop");
  topBtn.hide();

  // ボタンの表示設定
  $(window).scroll(function () {
    if ($(this).scrollTop() > 70) {
      // 指定px以上のスクロールでボタンを表示
      topBtn.fadeIn();
    } else {
      // 画面が指定pxより上ならボタンを非表示
      topBtn.fadeOut();
    }
  });

  // ボタンをクリックしたらスクロールして上に戻る
  topBtn.click(function () {
    $("body,html").animate(
      {
        scrollTop: 0,
      },
      300,
      "swing"
    );
    return false;
  });

  // スムーススクロール (絶対パスのリンク先が現在のページであった場合でも作動)

  $(document).on("click", 'a[href*="#"]', function () {
    let time = 400;
    let header = $("header").innerHeight();
    let target = $(this.hash);
    if (!target.length) return;
    let targetY = target.offset().top - header;
    $("html,body").animate({ scrollTop: targetY }, time, "swing");
    return false;
  });
});

jQuery(".p-header__nav-item-link").hover(function () {
  var duration = 500;
  console.warn;
  jQuery(".p-header__nav-item-link").removeClass("is-active");
  jQuery(this).addClass("is-active");

  return false;
});

jQuery(".footer__nav-item-link").hover(function () {
  var duration = 500;
  jQuery(".footer__nav-item-link").removeClass("is-active");
  jQuery(this).addClass("is-active");

  return false;
});

jQuery(".p-drawer-icon").on("click", function (e) {
  e.preventDefault();
  jQuery(".p-drawer-icon").toggleClass("is-active2");
  jQuery(".p-drawer-content").toggleClass("is-active2");
  jQuery(".p-drawer-background").toggleClass("is-active2");
  return false;
});

//ドロワーメニュー
$(".p-drawer-background").click(function () {
  jQuery(".p-drawer-icon").removeClass("is-active2");
  jQuery(".p-drawer-content").removeClass("is-active2");
  jQuery(".p-drawer-background").removeClass("is-active2");
});

/**
 * IntersectionObserverを初期化する
 * @param target {HTMLElement} 監視対象の要素
 * @param options {IntersectionObserverInit} IntersectionObserverオプション
 */
const targetEl = document.querySelectorAll("#targetEl")

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-show')
    } else {
      entry.target.classList.remove('is-show')
    }
  })
}, {
  threshold: 0.5
})

targetEl.forEach(element => {
  observer.observe(element)
})

gsap.registerPlugin(SplitText);

      // テキストを文字、単語、行に分割
      const split = new SplitText(".js-split-text", { type: "chars" });

      // 分割したテキストをアニメーション
      gsap.from(split.chars, {
        duration: 0.2,
        opacity: 0,
        y: 20,
        stagger: 0.03,
      });