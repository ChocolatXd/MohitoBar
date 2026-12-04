// ===== EDIT YOUR SITE INFO HERE =====
const SITE = {
  brand: "Mohito Bar",
  nav: [
    ["Sobre nosotros", "about.html"],
    ["Noticias", "index.html#noticias"],
    ["Contacto", "about.html#contacto"]
  ],
  shop: ["Tienda", "index.html#tienda"],
  footerTopic: "Topic",
  footerLinks: [["Page", "index.html"], ["Page", "about.html"], ["Page", "index.html#tienda"]]
};

// ===== EDIT YOUR 3 PRODUCTS HERE =====
// img: path to a photo like "photos/mojito.jpg" (leave "" to keep the gray placeholder)
const PRODUCTS = [
  { id: 1, name: "Mojito sin alcohol", short: "Mojito clasico pero sin alcohol", sub: "bebida", price: 10.99, img: "https://cdn.discordapp.com/attachments/1431626267501002854/1578236471914012682/b609bb218e4bf9b267316af1fee5af93.png?ex=6b1376c1&is=6b122541&hm=29a953c3c363f1780933a6abf1821ae8fe1e3f67b7fec3a0f9707a423a192b1f&",
    desc: "Bebida refrescante, perfecto para el dia a dia o si te gusta el limon" },
  { id: 2, name: "Arandano Siu", short: "Como el mojito pero con arandano", sub: "bebida", price: 10.99, img: "https://media.discordapp.net/attachments/1431626267501002854/1578234307804266496/af87e8a18da6fb6e427a0724334a99ec.png?ex=6b1374bd&is=6b12233d&hm=7bc2c1ab3106eb181b08eccf4732287fce333a5fabc1d634b7ba9e23c7d15658&format=webp&quality=lossless&width=511&height=768",
    desc: "Algo extremadamente raro de ver pero que nosotros lo ofrecemos, acomodate en el sillo y bebela" },
  { id: 3, name: "Toronja Esponja", short: "Nada que ver la esponja pero rima muy bien con toronja", sub: "bebida", price: 10.99, img: "https://media.discordapp.net/attachments/1431626267501002854/1578236500020035604/40b7cead51b6e8c4f14313e68b99c5b8.png?ex=6b1376c7&is=6b122547&hm=198c10810c72ea35f2b07387bda59eb30b8011eb324c018dccce2146dfe8f835&format=webp&quality=lossless&width=167&height=320",
    desc: "Disfruta de esta bebida, puede que te guste en dias aburridos!!" }
];
// =====================================

const money = n => "$" + n.toFixed(2);
const $ = id => document.getElementById(id);
const ph = (p, cls) => `<div class="ph ${cls}">${p.img ? `<img src="${p.img}" alt="${p.name}">` : ""}</div>`;
const card = (p, cls) => `
  <a class="product" href="product.html?id=${p.id}">
    ${ph(p, cls)}
    <h3>${p.name}</h3><div class="muted">${p.short}</div><div class="price">${money(p.price)}</div>
  </a>`;

// Header + footer (same on every page)
$("site-header").className = "site-header";
$("site-header").innerHTML = `<div class="wrap">
  <a class="brand" href="index.html">${SITE.brand}</a>
  <nav>${SITE.nav.map(n => `<a href="${n[1]}">${n[0]}</a>`).join("")}
    <a class="btn" href="${SITE.shop[1]}">${SITE.shop[0]}</a></nav></div>`;



// Home: featured + 2 products
if ($("shopgrid")) {
  const [a, b, c] = PRODUCTS;
  $("shopgrid").innerHTML = card(a, "sq") + `<div class="stack">${card(b, "land")}${card(c, "land")}</div>`;
}

// Product page
if ($("product")) {
  const id = Number(new URLSearchParams(location.search).get("id")) || 1;
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  document.title = p.name + " – " + SITE.brand;
  $("product").innerHTML = `${ph(p, "sq")}
    <div class="info">
      <h1 style="font-size:48px">${p.name}</h1>
      <div class="sub">${p.sub}</div>
      <div class="price-lg">${money(p.price)}</div>
      <div class="sub" style="font-size:17px">${p.desc}</div>
      <button class="btn full" id="add">Add to cart</button>
      <div class="fine">Si existe algun error, dejanos tus comentarios. </div>
    </div>`;
  $("add").onclick = e => {
    e.target.textContent = "Added to cart ✓";
    setTimeout(() => e.target.textContent = "Add to cart", 1500);
  };
  $("others").innerHTML = PRODUCTS.filter(x => x.id !== p.id).map(x => card(x, "wide")).join("");
}

// About page: contact form (wireframe only)
if ($("contact-form")) {
  $("contact-form").onsubmit = e => {
    e.preventDefault();
    $("send").textContent = "Sent ✓ (wireframe only)";
  };
}
