// ==============================
//   Gensh App - Full JS
// ==============================
document.addEventListener("DOMContentLoaded", function () {
  // واتساب
  const WA_NUMBER = "201004978498";

  // عناصر أساسية من الـ DOM
  const menuSection     = document.getElementById("menu");
  const cartSection     = document.getElementById("cart-section");
  const openCartBtn     = document.getElementById("open-cart");
  const backBtn         = document.getElementById("back-to-menu");
  const categoriesWrap  = document.getElementById("categories");
  const cartCountEl     = document.getElementById("cart-count");
  const cartItemsEl     = document.getElementById("cart-items");
  const totalEl         = document.getElementById("total");
  const orderForm       = document.getElementById("order-form");
  const deliverySelect  = document.getElementById("delivery-method");
  const addressRow      = document.getElementById("address-row");
  const addressInput    = document.getElementById("customer-address");

  // تحذير لو عنصر ناقص
  ["menu","cart-section","open-cart","back-to-menu","categories","cart-count","cart-items","total","order-form"].forEach(id=>{
    if(!document.getElementById(id)) console.warn("Missing element with id:", id);
  });

  // بيانات المنيو (زي ما بعتهالي)
  const categoriesData = [    
    { title: "🍲 ركن الوجبات", items: [
      { name: "وجبة زنجر", desc:"٤ قطع زنجر + خبز + كاتشب + بطاطس + كولسلو + أرز بسمتي", price:110 },
      { name: "وجبة استربس", desc:"٤ قطع استربس + خبز + كاتشب + بطاطس + كولسلو + أرز بسمتي", price:110 },
      { name: "وجبة اسكالوب دجاج", desc:"٤ قطع اسكالوب دجاج + خبز + كاتشب + بطاطس + كولسلو + أرز بسمتي", price:110 },
      { name: "وجبة شيش طاووق", desc:"٤ قطع شيش طاووق + خبز + كاتشب + بطاطس + كولسلو + أرز بسمتي", price:110 },
      { name: "وجبة شاورما دجاج", desc:"شاورما دجاج + خبز + كاتشب + بطاطس + كولسلو + أرز بسمتي", price:110 },
      { name: "وجبة فاهيتا دجاج", desc:"فاهيتا دجاج + خبز + كاتشب + بطاطس + كولسلو + أرز بسمتي", price:110 },
      { name: "وجبة ربع فرخة", desc:"ربع فرخة + خبز + كاتشب + بطاطس + سلطة + طحينة + أرز بسمتي", price:90 },
      { name: "وجبة كفتة", desc:"ربع كفتة + خبز + كاتشب + بطاطس + سلطة + طحينة + أرز بسمتي", price:90 },
      { name: "وجبة ربع شيش", desc:"ربع شيش طاووق + خبز + كاتشب + بطاطس + سلطة + طحينة + أرز بسمتي", price:110 },
      { name: "وجبة كبدة وهوت دوج", desc:"كبدة + هوت دوج + خبز + كاتشب + بطاطس + سلطة + طحينة + أرز بسمتي", price:90 },
      { name: "وجبة كبدة", desc:"كبدة + خبز + كاتشب + بطاطس + سلطة + طحينة + أرز بسمتي", price:90 },
      { name: "وجبة سجق", desc:"سجق + خبز + كاتشب + بطاطس + سلطة + طحينة + أرز بسمتي", price:90 },
    ]},
    { title:"🥖 ركن الحواوشي", items:[
      {name:"حواوشي عادي",price:15},{name:"حواوشي مخصوص",price:30},{name:"حواوشي مخصوص بالموترزيلا",price:40},
      {name:"حواوشي ميكس جبن",price:45},{name:"حواوشي كفتة",price:40},{name:"حواوشي بالبسطرمة",price:40},
      {name:"حواوشي بالسجق",price:40},{name:"حواوشي بالسجق موتزريلا",price:50},{name:"حواوشي بالبسطرمة موتزريلا",price:50},
    ]},
    { title:"🥪 ركن السندوتش", items:[
      {name:"سندوتش كبدة",price:15},{name:"سندوتش سجق",price:15},{name:"سندوتش سوسيس",price:15},
      {name:"سندوتش كفتة سيخ",price:20},{name:"سندوتش كبدة كيزر",price:15},
    ]},
    { title:"🍟 ركن الفرايز", items:[
      {name:"باكت بطاطس",price:15},{name:"فرايز شيدر",price:35},{name:"فرايز شيدر هالبينو",price:40},
      {name:"فرايز شيدر تشيكن",price:65},{name:"فرايز شيدر سجق",price:50},
    ]},
    { title:"🍲 ركن الفتة", items:[
      {name:"فتة زنجر",price:70},{name:"فتة كرسبي",price:70},{name:"فتة شاورما",price:70},
      {name:"فتة شيش طاووق",price:70},{name:"فتة سوسيس",price:50},{name:"فتة دجاج مشوي",price:70},
      {name:"فتة فاهيتا",price:75},{name:"فتة سجق",price:60},{name:"فتة كبدة",price:60},
    ]},
    { title:"🍔 ركن الكايزر - بيف", items:[
      {name:"كلاسيك برجر",desc:"فليه برجر + خس + طماطم + خيار + صوصات + بطاطس",price:70},
      {name:"دبل برجر",desc:"فليه برجر + خس + طماطم + خيار + صوصات + بطاطس",price:75},
      {name:"تشيز برجر",desc:"فليه برجر + جبنة + خس + طماطم + خيار + صوصات + بطاطس",price:75},
      {name:"مشروم بيف",desc:"فليه برجر + مشروم + جبنة + خس + طماطم + خيار + صوصات + بطاطس",price:80},
      {name:"بيف مدخن",desc:"فليه برجر + مدخن + خس + طماطم + خيار + صوصات + بطاطس",price:70},
      {name:"ميكس بيف",desc:"فليه برجر + مدخن + مشروم + جبنة + خس + طماطم + خيار + صوصات + بطاطس",price:90},
    ]},
    { title:"🍔 ركن الكايزر - تشيكن", items:[
      {name:"تشيكن برجر كلاسيك",desc:"فليه دجاج + خس + طماطم + خيار + صوصات + بطاطس",price:65},
      {name:"تشيكن زنجر",desc:"فليه زنجر + خس + طماطم + خيار + صوصات + بطاطس",price:75},
      {name:"تشيز تشيكن",desc:"فليه دجاج + جبنة + خس + طماطم + خيار + صوصات + بطاطس",price:75},
      {name:"شيبال تشيكن",desc:"فليه دجاج + بيض + خس + طماطم + خيار + صوصات + بطاطس",price:80},
      {name:"كريسبي رانش",desc:"دجاج مقرمش + رانش + خس + طماطم + خيار + صوصات + بطاطس",price:70},
      {name:"أردي جي",desc:"ميكس دجاج + خس + طماطم + خيار + صوصات + بطاطس",price:95},
      {name:"تريبل تشيكن",desc:"٣ طبقات دجاج + جبنة + خس + طماطم + خيار + صوصات + بطاطس",price:90},
      {name:"تاور تشيكن",desc:"زنجر + دجاج مقلي + جبنة + خس + طماطم + خيار + صوصات + بطاطس",price:90},
    ]},
    { title:"🥙 وجبات عربي", items:[{name:"وجبة شاورما عربي",price:70},{name:"وجبة كفتة عربي",price:70},{name:"وجبة زنجر عربي",price:70},{name:"وجبة كرسبي عربي",price:70}]},
    { title:"🌯 ركن السوري", items:[
      {name:"شاورما فراخ سوري",price:45},{name:"استربس سوري",price:45},{name:"زنجر سوري",price:45},{name:"كرسبي سوري",price:45},
      {name:"كفتة سيخ سوري",price:45},{name:"برجر لحمة سوري",price:45},{name:"بانية سوري",price:40},{name:"كبدة سوري",price:20},
      {name:"سجق سوري",price:30},{name:"نوتيلا سوري",price:20},{name:"إضافة جبنة موتزريلا",price:10},
    ]},
    { title:"🌭 ركن الفرنساوي", items:[
      {name:"كبدة فرنساوي",price:30},{name:"سجق فرنساوي",price:30},{name:"هوت دوج فرنساوي",price:30},
      {name:"هوت دوج جبنة فرنساوي",price:40},{name:"بانية فرنساوي",price:45},{name:"زنجر فرنساوي",price:45},
      {name:"استربس فرنساوي",price:45},{name:"شاورما فرنساوي",price:45},{name:"كفتة فرنساوي",price:45},{name:"بطاطس فرنساوي",price:20},
    ]},
    { title:"🥔 سندوتش بطاطس ميكس", items:[
      {name:"بطاطس سوري",price:15},{name:"بطاطس موتزريلا سوري",price:25},{name:"كبدة على بطاطس سوري",price:25},
      {name:"سجق على بطاطس سوري",price:25},{name:"بانية على بطاطس سوري",price:25},{name:"برجر على بطاطس سوري",price:25},
    ]},
    { title:"🧂 إضافات", items:[
      {name:"بطاطس",price:10},{name:"موتزريلا",price:15},{name:"وش كينوا",price:10},{name:"دبل لحمة",price:15},
      {name:"شيدر",price:15},{name:"رومي",price:15},{name:"تركي مدخن",price:10},{name:"رومي مدخن",price:10},
      {name:"صوابع موتزريلا",price:15},{name:"دبلات بصل مفرشة",price:15},{name:"ميكس صوصات",price:15},{name:"هالبينو",price:5},
    ]},
    { title:"🍫 كريب حلو", items:[
      {name:"نوتيلا سادة",price:40},{name:"نوتيلا مكسرات",price:45},{name:"نوتيلا أوريو",price:50},{name:"نوتيلا هوهوز",price:50},{name:"سكر وزبدة",price:30},
    ]},
    { title:"🌯 كريب متنوع", items:[
      {name:"كريب بطاطس",price:50},{name:"كريب موتزاريلا",price:70},{name:"كريب رومي",price:70},{name:"كريب شيدر",price:70},{name:"كريب ميكس جبن",price:80},
    ]},
    { title:"🥙 ركن الكريب (فراخ)", items:[
      {name:"كريب برجر فراخ",price:70},{name:"كريب بانيه",price:70},{name:"كريب استربس",price:80},{name:"كريب زنجر",price:80},
      {name:"كريب شاورما",price:80},{name:"كريب كرسي",price:80},{name:"كريب فاهيتا",price:90},{name:"كريب شيش طاووق",price:80},{name:"كريب استيك فراخ",price:90},
    ]},
    { title:"🥩 كريب لحوم", items:[
      {name:"كريب برجر لحمة",price:70},{name:"كريب برجر دبل",price:80},{name:"كريب كفتة سيخ",price:80},
      {name:"كريب سجق",price:80},{name:"كريب سوسيس",price:70},{name:"كريب كبدة",price:80},
    ]},
    { title:"🔥 ركن المشويات", items:[
      {name:"كيلو كفتة مشوي على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:360},
      {name:"فرخة مشوية على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:360},
      {name:"نصف كيلو كفتة مشوي على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:180},
      {name:"نصف فرخة مشوية على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:180},
      {name:"ربع كفتة مشوي على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:90},
      {name:"ربع فرخة مشوية على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:90},
      {name:"ربع فرخة + سيخ كفتة مشوي على الفحم",desc:"أرز + سلطة + طحينة + خبز + بطاطس",price:110},
    ]},
  ];

  // ===== بناء القايمة =====
  if (categoriesWrap) {
    categoriesData.forEach((cat) => {
      const sec = document.createElement("section");
      sec.className = "category";

      const btn = document.createElement("button");
      btn.className = "accordion";
      btn.textContent = cat.title;

      const panel = document.createElement("div");
      panel.className = "panel";
      panel.style.display = "none";

      const grid = document.createElement("div");
      grid.className = "items-grid";

      cat.items.forEach((it) => {
        const card = document.createElement("div");
        card.className = "item-card";
        const desc = it.desc ? `<p class="item-desc">${it.desc}</p>` : "";

        card.innerHTML = `
          <h4 class="item-title">${it.name}</h4>
          ${desc}
          <div class="item-row">
            <span class="price">${it.price} ج.م</span>
            <button class="btn add-btn" data-name="${it.name}">أضف للسلة</button>
          </div>
        `;
        grid.appendChild(card);
      });

      panel.appendChild(grid);
      sec.appendChild(btn);
      sec.appendChild(panel);
      categoriesWrap.appendChild(sec);
    });

    // أكورديون
    document.querySelectorAll(".accordion").forEach((acc) => {
      acc.addEventListener("click", function () {
        const p = this.nextElementSibling;
        const show = p.style.display !== "block";
        p.style.display = show ? "block" : "none";
        if (show) p.animate(
          [{ opacity:0, transform:"translateY(-8px)" }, { opacity:1, transform:"translateY(0)" }],
          { duration:250, easing:"ease-out" }
        );
      });
    });
  }

  // ===== صوت إضافة =====
  function beep() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine"; o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    o.start(); o.stop(ctx.currentTime + 0.2);
  }

  // ===== السلة =====
  let cart = [];

  function renderCartCount() {
    if (cartCountEl) cartCountEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
  }

  function addToCart(name, price) {
    if (!name || isNaN(price)) return;
    const exist = cart.find((x) => x.name === name && x.price === price);
    if (exist) exist.qty += 1; else cart.push({ name, price, qty: 1 });
    renderCartCount();
    beep();
  }

  function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    renderCartList();
    renderCartCount();
  }

  function removeItem(index) {
    cart.splice(index, 1);
    renderCartList();
    renderCartCount();
  }

  function renderCartList() {
    if (!cartItemsEl || !totalEl) return;
    cartItemsEl.innerHTML = "";
    let total = 0;

    cart.forEach((it, i) => {
      const li = document.createElement("li");
      li.className = "cart-item";

      const left = document.createElement("div");
      left.innerHTML = `<strong>${it.name}</strong><div style="font-size:13px;color:#666">سعر: ${it.price} × ${it.qty}</div>`;

      const right = document.createElement("div");
      right.className = "qty";

      const minus = document.createElement("button");
      minus.className = "qty-btn"; minus.textContent = "−";
      minus.onclick = () => changeQty(i, -1);

      const qty = document.createElement("span"); qty.textContent = it.qty;

      const plus = document.createElement("button");
      plus.className = "qty-btn"; plus.textContent = "+";
      plus.onclick = () => changeQty(i, +1);

      const remove = document.createElement("button");
      remove.className = "remove-btn"; remove.textContent = "حذف";
      remove.onclick = () => removeItem(i);

      right.append(minus, qty, plus, remove);
      li.append(left, right);
      cartItemsEl.appendChild(li);

      total += it.price * it.qty;
    });

    totalEl.textContent = total;
  }

  // إضافة للسلة (تفويض حدث)
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;

    const card = btn.closest(".item-card") || btn.parentElement;
    const name = btn.dataset.name || card.querySelector(".item-title")?.textContent?.trim();

    // ناخد رقم من أي نص (يشيل "ج.م" والمسافات والرموز)
    const priceText = card.querySelector(".price")?.textContent || "";
    const price = parseFloat(String(priceText).replace(/[^\d.]/g, ""));
    addToCart(name, price);
  });

  // فتح/غلق السلة
  if (openCartBtn && cartSection && menuSection) {
    openCartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      menuSection.hidden = true;
      cartSection.hidden = false;
      renderCartList();
      window.scrollTo({ top: cartSection.offsetTop - 10, behavior: "smooth" });
    });
  }
  if (backBtn && cartSection && menuSection) {
    backBtn.addEventListener("click", () => {
      cartSection.hidden = true;
      menuSection.hidden = false;
      window.scrollTo({ top: menuSection.offsetTop - 10, behavior: "smooth" });
    });
  }

  // ربط زر السلة العايم
document.getElementById("fab-cart").addEventListener("click", () => {
  menuSection.hidden = true;
  cartSection.hidden = false;
  renderCartList();
});

  // نموذج العميل
  if (deliverySelect && addressRow && addressInput) {
    deliverySelect.addEventListener("change", () => {
      const needAddress = deliverySelect.value === "دليفري";
      addressRow.hidden = !needAddress;
      if (!needAddress) addressInput.value = "";
    });
  }

  // تأكيد الطلب + واتساب
  function generateOrderId() {
    const part1 = Math.floor(10000 + Math.random() * 90000);
    const part2 = Math.floor(10000 + Math.random() * 90000);
    return `GEN-${part1}-${part2}`;
  }

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (cart.length === 0) { alert("السلة فاضية. أضف أصناف أولاً."); return; }

      const name     = document.getElementById("customer-name")?.value.trim();
      const phone    = document.getElementById("customer-phone")?.value.trim();
      const payment  = document.getElementById("payment-method")?.value;
      const delivery = document.getElementById("delivery-method")?.value;
      const address  = document.getElementById("customer-address")?.value.trim();

      if (!name || !phone) { alert("من فضلك اكتب الاسم ورقم التليفون."); return; }
      if (delivery === "دليفري" && !address) { alert("اكتب العنوان لأن الاختيار دليفري."); return; }

      const orderId = generateOrderId();
      const idEl = document.getElementById("order-id");
      if (idEl) idEl.textContent = `✅ تم إنشاء الطلب. رقمك: ${orderId}`;

      const lines = cart.map(i => `• ${i.name} — ${i.price}ج × ${i.qty} = ${i.price*i.qty}ج`).join("\n");
      const total = cart.reduce((s,i)=> s + i.price*i.qty, 0);

      const msg =
`طلب جديد 🎉
رقم الطلب: ${orderId}
العميل: ${name}
فون: ${phone}
الدفع: ${payment}
الاستلام: ${delivery}${delivery==="دليفري" ? `\nالعنوان: ${address}` : ""}

الأصناف:
${lines}

الإجمالي: ${total} ج.م`;

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank");
    });
  }
});




function flyToCart(btn) {
  const cartIcon = document.getElementById("fab-cart");
  const rectBtn = btn.getBoundingClientRect();
  const rectCart = cartIcon.getBoundingClientRect();

  const flyEl = document.createElement("div");
  flyEl.textContent = "🍔";
  flyEl.style.position = "fixed";
  flyEl.style.left = rectBtn.left + "px";
  flyEl.style.top = rectBtn.top + "px";
  flyEl.style.zIndex = 2000;
  flyEl.style.transition = "all 0.8s cubic-bezier(.4,-0.3,.7,1.4)";
  document.body.appendChild(flyEl);

  setTimeout(() => {
    flyEl.style.left = rectCart.left + "px";
    flyEl.style.top = rectCart.top + "px";
    flyEl.style.transform = "scale(0)";
    flyEl.style.opacity = "0";
  }, 50);

  setTimeout(() => flyEl.remove(), 900);
}

// تعديل زرار الإضافة
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-btn")) {
    const name = e.target.dataset.name;
    const price = parseFloat(e.target.dataset.price);
    addToCart(name, price);
    flyToCart(e.target);
  }
});