/* =========================
   多摩劇ホームページ JavaScript
   ========================= */

/*
  このファイルでは主に以下を行う。

  1. 「劇場へ入る」ボタンを押した時の左右カーテン演出
  2. ホーム画面内のページ切り替え
  3. 公演アーカイブの表示
  4. 公演詳細ページの表示
  5. スマホ用メニューの開閉
*/

/* =========================
   公演データ
   ========================= */

/*
  公演アーカイブは、この配列にデータを追加していく形にする。

  新しい公演を追加したい場合は、
  performances の中に同じ形式でオブジェクトを追加すればよい。

  poster や gallery の画像パスは、実際のファイル名に変更する。
*/

const performances = [
  {
    id: "sample-2025",
    title: "黎明の聲",
    year: "2025年度",
    date: "2025年○月○日〜○月○日",
    place: "法政大学多摩キャンパス",
    poster: "assets/images/posters/sample-2025.jpg",
    shortStory:
      "夜明けを前に、舞台に立つ者たちがそれぞれの迷いと向き合う物語。",
    story:
      "失敗を引きずる一人の俳優が、仲間との稽古を通して自分自身の殻を破っていく。劇中劇の武士の姿と、現代を生きる学生たちの葛藤が重なり合い、本番の開幕へと向かっていく。",
    cast: [
      "主演：山田太郎",
      "出演：佐藤花子",
      "出演：鈴木一郎"
    ],
    staff: [
      "脚本：多摩劇",
      "演出：多摩劇",
      "照明：照明部署",
      "音響：音響部署",
      "舞台美術：舞台美術部署"
    ],
    gallery: [
      "assets/images/gallery/sample-stage1.jpg",
      "assets/images/gallery/sample-stage2.jpg"
    ],
    youtube: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    comment:
      "作品づくりの中で、役者とスタッフが互いに支え合いながら本番へ向かった公演だった。次の世代へ受け継ぎたい、多摩劇らしい熱量が残る舞台である。"
  },
  {
    id: "sample-2024",
    title: "夏のあと",
    year: "2024年度",
    date: "2024年○月○日〜○月○日",
    place: "法政大学多摩キャンパス",
    poster: "assets/images/posters/sample-2024.jpg",
    shortStory:
      "夏の終わり、ひとつの部室で交わされる会話から始まる青春群像劇。",
    story:
      "何気ない日常の中で、登場人物たちはそれぞれの不安や後悔を抱えている。笑い合う時間の裏側にある寂しさを見つめながら、それでも前に進もうとする姿を描いた作品。",
    cast: [
      "主演：田中葵",
      "出演：中村蓮",
      "出演：高橋美咲"
    ],
    staff: [
      "脚本：多摩劇",
      "演出：多摩劇",
      "照明：照明部署",
      "音響：音響部署",
      "制作：制作部署"
    ],
    gallery: [
      "assets/images/gallery/sample-stage1.jpg",
      "assets/images/gallery/sample-stage2.jpg"
    ],
    youtube: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    comment:
      "日常会話の温度を大切にした公演だった。演劇未経験の団員も多く関わり、稽古を重ねる中で作品の空気が少しずつ立ち上がっていった。"
  },
  {
    id: "sample-2023",
    title: "幕が上がる前に",
    year: "2023年度",
    date: "2023年○月○日〜○月○日",
    place: "法政大学多摩キャンパス",
    poster: "",
    shortStory:
      "本番直前の舞台裏で起こる、小さな衝突と再生の物語。",
    story:
      "本番を目前に控えた舞台裏。役者、スタッフ、制作がそれぞれの不安を抱える中、ひとつの出来事をきっかけに全員が作品と向き合い直していく。",
    cast: [
      "主演：伊藤光",
      "出演：小林優",
      "出演：加藤真央"
    ],
    staff: [
      "脚本：多摩劇",
      "演出：多摩劇",
      "舞台監督：舞台部署",
      "照明：照明部署",
      "音響：音響部署"
    ],
    gallery: [],
    youtube: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    comment:
      "舞台裏を題材にしたことで、サークルそのものの姿も重なる公演になった。記録として残す価値のある一本である。"
  }
];

/* =========================
   HTML要素の取得
   ========================= */

const entrance = document.getElementById("entrance");
const enterButton = document.getElementById("enterButton");
const theaterEffect = document.getElementById("theaterEffect");
const blackoutLayer = document.getElementById("blackoutLayer");
const site = document.getElementById("site");

const menuButton = document.getElementById("menuButton");
const globalNav = document.getElementById("globalNav");

const archiveGrid = document.getElementById("archiveGrid");
const backToArchive = document.getElementById("backToArchive");

/* =========================
   劇場へ入る演出
   ========================= */


enterButton.addEventListener("click", () => {

  enterButton.disabled = true;

  // 暗転フェードと緞帳閉を同時開始
  blackoutLayer.classList.add("active");
  theaterEffect.classList.add("active");

  requestAnimationFrame(() => {
    theaterEffect.classList.add("close");
  });

  // 緞帳が閉じたらホーム画面へ切替
  setTimeout(() => {
    document.body.classList.add("entered");
    entrance.style.display = "none";

    site.classList.remove("hidden");
    site.style.display = "block";

    showPage("home");

    // 明転開始
    blackoutLayer.classList.remove("active");
  }, 1300);

  // 明転が終わったあと、背景が見えている状態で緞帳を開く
  setTimeout(() => {
    theaterEffect.classList.remove("close");
    theaterEffect.classList.add("open");
  }, 2500);

  setTimeout(() => {
    theaterEffect.classList.remove("active");
    theaterEffect.classList.remove("open");
  }, 3800);
});

/* =========================
   ページ切り替え
   ========================= */

function showPage(pageId) {
  /*
    すべてのページを一度非表示にして、
    指定されたページだけを表示する。
  */

  const pages = document.querySelectorAll(".page");

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById(pageId);

  if (targetPage) {
    targetPage.classList.add("active");
  }

  /*
    ページ上部へ移動する。
    スマホでメニューを開いたままにならないように閉じる。
  */

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  globalNav.classList.remove("open");
}

/* data-page属性を持つボタンをすべて取得し、クリック時にページを切り替える */
const pageButtons = document.querySelectorAll("[data-page]");

pageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const pageId = button.dataset.page;
    showPage(pageId);
  });
});

/* =========================
   スマホ用メニュー
   ========================= */

menuButton.addEventListener("click", () => {
  globalNav.classList.toggle("open");
});

/* =========================
   公演アーカイブの表示
   ========================= */

function renderArchive() {
  /*
    performances のデータをもとに、
    公演ポスター一覧を自動生成する。
  */

  archiveGrid.innerHTML = "";

  performances.forEach((performance) => {
    const card = document.createElement("article");
    card.className = "poster-card";

    /*
      ポスター画像がある場合はimgを表示。
      ない場合は仮のポスター表示を出す。
    */

    if (performance.poster) {
      const img = document.createElement("img");
      img.src = performance.poster;
      img.alt = `${performance.title}のポスター`;

      /*
        画像ファイルが見つからない時に、仮表示へ切り替える。
      */
      img.onerror = () => {
        img.remove();

        const placeholder = document.createElement("div");
        placeholder.className = "poster-placeholder";
        placeholder.textContent = performance.title;
        card.prepend(placeholder);
      };

      card.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "poster-placeholder";
      placeholder.textContent = performance.title;
      card.appendChild(placeholder);
    }

    const info = document.createElement("div");
    info.className = "poster-info";

    info.innerHTML = `
      <h3>${performance.title}</h3>
      <p>${performance.shortStory}</p>
    `;

    card.appendChild(info);

    /*
      カードをクリックすると公演詳細ページへ移動する。
    */

    card.addEventListener("click", () => {
      showPerformanceDetail(performance.id);
    });

    archiveGrid.appendChild(card);
  });
}

/* =========================
   公演詳細ページの表示
   ========================= */

function showPerformanceDetail(performanceId) {
  /*
    idが一致する公演データを探す。
  */

  const performance = performances.find((item) => item.id === performanceId);

  if (!performance) {
    return;
  }

  document.getElementById("detailTitle").textContent = performance.title;
  document.getElementById("detailYear").textContent = performance.year;
  document.getElementById("detailDate").textContent = performance.date;
  document.getElementById("detailPlace").textContent = performance.place;
  document.getElementById("detailStory").textContent = performance.story;
  document.getElementById("detailComment").textContent = performance.comment;

  /*
    キャスト一覧を表示する。
  */

  const castList = document.getElementById("detailCast");
  castList.innerHTML = "";

  performance.cast.forEach((castMember) => {
    const li = document.createElement("li");
    li.textContent = castMember;
    castList.appendChild(li);
  });

  /*
    スタッフ一覧を表示する。
  */

  const staffList = document.getElementById("detailStaff");
  staffList.innerHTML = "";

  performance.staff.forEach((staffMember) => {
    const li = document.createElement("li");
    li.textContent = staffMember;
    staffList.appendChild(li);
  });

  /*
    YouTubeを表示する。
    映像がない場合は空欄にしておく。
  */

  const youtube = document.getElementById("detailYoutube");
  youtube.src = performance.youtube || "";

  /*
    ギャラリー画像を表示する。
  */

  const gallery = document.getElementById("detailGallery");
  gallery.innerHTML = "";

  if (performance.gallery.length === 0) {
    const empty = document.createElement("div");
    empty.className = "gallery-item";
    empty.textContent = "写真準備中";
    gallery.appendChild(empty);
  } else {
    performance.gallery.forEach((imagePath) => {
      const item = document.createElement("div");
      item.className = "gallery-item";

      const img = document.createElement("img");
      img.src = imagePath;
      img.alt = `${performance.title}の公演写真`;

      /*
        画像が見つからない時は、仮表示にする。
      */
      img.onerror = () => {
        img.remove();
        item.textContent = "写真準備中";
      };

      item.appendChild(img);
      gallery.appendChild(item);
    });
  }

  showPage("performanceDetail");
}

/* 公演詳細ページからアーカイブへ戻る */
backToArchive.addEventListener("click", () => {
  showPage("archive");
});

/* =========================
   初期化
   ========================= */

/*
  ページを読み込んだ時点で、公演アーカイブを作っておく。
*/

renderArchive();

// v6: entrance page is permanently hidden after enter button is clicked.
