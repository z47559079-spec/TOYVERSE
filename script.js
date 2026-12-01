
const translations = {
  fa: {
    announcement: "🎁 دنیای عروسک‌های خاص منتظر توست!",
    home: "خانه",
    categories: "دسته‌بندی‌ها",
    products: "محصولات",
    about: "درباره ما",
    eyebrow: "✨ دنیای کوچولوی شادی",
    heroTitle: 'دنیای کوچولوی<br><span>شادی‌های بزرگ!</span>',
    heroText: "وارد دنیای عروسک‌های فانتزی شو و کلکسیون رویایی خودت را بساز.",
    shopNow: "همین حالا خرید کن ✨",
    heroNote: "💗 هر جعبه، یک سورپرایز دوست‌داشتنی!",
    collectionLabel: "دنیای جادویی ما",
    categoryTitle: "دنیای رنگارنگ ما 🌈",
    cat1: "جعبه سورپرایزی",
    cat2: "عروسک پولیشی",
    cat3: "فیگور کلکسیونی",
    cat4: "مینی عروسک",
    featuredTitle: "محبوب‌ترین کوچولوها 💕",
    featuredText: "منتخب‌های دوست‌داشتنی TOYVERSE",
    aboutTitle: "اینجا شادی جمع‌آوری می‌شود!",
    aboutText: "هر عروسک یک شخصیت خاص و هر کلکسیون یک دنیای جدید است.",
    footer: "با عشق برای عاشقان عروسک ساخته شده است 💗",
    addToCart: "افزودن به سبد خرید",
    currency: "تومان"
  },

  en: {
    announcement: "🎁 A magical world of collectibles awaits!",
    home: "Home",
    categories: "Categories",
    products: "Products",
    about: "About Us",
    eyebrow: "✨ YOUR HAPPY LITTLE WORLD",
    heroTitle: 'A LITTLE WORLD OF<br><span>BIG HAPPINESS!</span>',
    heroText: "Explore adorable collectibles and build your dream collection.",
    shopNow: "SHOP NOW ✨",
    heroNote: "💗 Every box holds a lovely surprise!",
    collectionLabel: "EXPLORE THE MAGIC",
    categoryTitle: "Our Colorful World 🌈",
    cat1: "Blind Boxes",
    cat2: "Plush Toys",
    cat3: "Collectible Figures",
    cat4: "Mini Toys",
    featuredTitle: "Our Favorite Cuties 💕",
    featuredText: "Lovely picks from TOYVERSE",
    aboutTitle: "Collect Happiness Here!",
    aboutText: "Every toy has a special character and every collection tells a new story.",
    footer: "Made with love for toy lovers 💗",
    addToCart: "Add to Cart",
    currency: "Toman"
  }
};

/* Add these keys inside translations.fa */

welcomeSmall: "به دنیای شاد تو خوش آمدی",
welcomeTitle: 'به دنیای رنگارنگ ما<br><span>خوش اومدی!</span>',
welcomeText: "اینجا پر از عروسک‌های بامزه و سورپرایزهای دوست‌داشتنیه!",
welcomeButton: "ورود به دنیای TOYVERSE",
welcomeFooter: "شادی رو جمع‌آوری کن 💗"

/* Add these keys inside translations.en */

welcomeSmall: "WELCOME TO YOUR HAPPY WORLD",
welcomeTitle: 'WELCOME TO OUR<br><span>COLORFUL WORLD!</span>',
welcomeText: "Discover adorable toys and lovely surprises!",
welcomeButton: "ENTER TOYVERSE",
welcomeFooter: "COLLECT YOUR HAPPINESS 💗"

const products = [
  {
    id: 1,
    fa: "خرگوش کوچولوی بامزه",
    en: "Lovely Bunny",
    price: 450000,
    image: "images/bunny.png"
  },
  {
    id: 2,
    fa: "خرس صورتی",
    en: "Pink Bear",
    price: 520000,
    image: "images/pink-bear.png"
  },
  {
    id: 3,
    fa: "جعبه سورپرایزی",
    en: "Mystery Box",
    price: 390000,
    image: "images/mystery-box.png"
  },
  {
    id: 4,
    fa: "گربه کوچولو",
    en: "Cute Kitty",
    price: 480000,
    image: "images/cat-toy.png"
  }
];

let currentLanguage = "fa";

function renderProducts() {
  const grid = document.getElementById("productGrid");

  grid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${currentLanguage === "fa" ? product.fa : product.en}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback')"
        >
      </div>

      <h3>${currentLanguage === "fa" ? product.fa : product.en}</h3>

      <div class="product-price">
        ${product.price.toLocaleString(
          currentLanguage === "fa" ? "fa-IR" : "en-US"
        )}
        ${translations[currentLanguage].currency}
      </div>

      <button class="main-btn" type="button"
        onclick="addToCart(${product.id})">
        ${translations[currentLanguage].addToCart}
      </button>
    </article>
  `).join("");
}

function changeLanguage() {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "fa" ? "rtl" : "ltr";

  document.body.classList.toggle(
    "lang-en",
    currentLanguage === "en"
  );

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const value = translations[currentLanguage][key];

    if (value !== undefined) {
      element.innerHTML = value;
    }
  });

  document.getElementById("languageBtn").textContent =
    currentLanguage === "fa" ? "EN" : "FA";

  renderProducts();
}

let cart = JSON.parse(localStorage.getItem("toyverseCart")) || [];

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }

  localStorage.setItem("toyverseCart", JSON.stringify(cart));

  alert(
    currentLanguage === "fa"
      ? "🧸 محصول به سبد خرید اضافه شد!"
      : "🧸 Product added to your cart!"
  );
}

document.getElementById("languageBtn")
  .addEventListener("click", changeLanguage);

renderProducts();

const welcomeLanguageBtn =
  document.getElementById("welcomeLanguageBtn");

const enterStore =
  document.getElementById("enterStore");

const welcomeScreen =
  document.getElementById("welcomeScreen");

welcomeLanguageBtn.addEventListener("click", () => {
  changeLanguage();

  welcomeLanguageBtn.textContent =
    currentLanguage === "fa" ? "EN" : "FA";
});

enterStore.addEventListener("click", () => {
  welcomeScreen.classList.add("hide");
});
