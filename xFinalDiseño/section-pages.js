const rootPath = document.body.dataset.root || "../../";
const pageId = document.body.dataset.page;
const pageContent = document.querySelector("#page-content");

const pageTitles = {
  shop: "Comprar productos",
  televisions: "Televisión y video",
  mobile: "Móvil",
  photo: "Foto",
  computing: "Informática",
  appliances: "Electrodomésticos",
  community: "Samsung Nation",
  social: "Redes sociales",
  twitter: "Twitter",
  photos: "Fotos",
  videos: "Videos",
  reviews: "Reseñas",
  buzz: "Buzz",
  business: "Soluciones empresariales",
  "connected-life": "Vida conectada",
  account: "Mi cuenta"
};

const categoryIds = ["televisions", "mobile", "photo", "computing", "appliances"];
const communityPages = [
  ["community", "Samsung Nation"],
  ["social", "Facebook"],
  ["twitter", "Twitter"],
  ["photos", "Fotos"],
  ["videos", "Videos"],
  ["reviews", "Reseñas"],
  ["buzz", "Buzz"]
];
const hashDestinations = {
  "#televisores": "televisions",
  "#moviles": "mobile",
  "#fotografia": "photo",
  "#informatica": "computing",
  "#hogar": "appliances",
  "#tienda": "shop",
  "#conecta": "community",
  "#social": "social",
  "#twitter": "twitter",
  "#fotos": "photos",
  "#videos": "videos",
  "#resenas": "reviews",
  "#ideas": "buzz",
  "#cuenta": "account",
  "#mi-cuenta": "account",
  "#account-login-page": "account"
};

function element(tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function pageUrl(slug) {
  return `${rootPath}pages/${slug}/index.html`;
}

function resolveHref(href) {
  if (!href || !href.startsWith("#")) return href || "#";
  if (href.startsWith("#business-")) {
    return pageId === "business" ? href : `${pageUrl("business")}${href}`;
  }
  const destination = hashDestinations[href];
  return destination ? pageUrl(destination) : href;
}

function assetUrl(path) {
  return path && path.startsWith("./") ? `${rootPath}${path.slice(2)}` : path;
}

function createLink(label, href, className) {
  const anchor = element("a", className, label);
  anchor.href = resolveHref(href);
  return anchor;
}

function createHeader() {
  const header = element("header", "section-site-header");
  const headerInner = element("div", "section-header-inner");
  const brand = createLink("SAMSUNG", `${rootPath}index.html`, "section-brand");
  brand.setAttribute("aria-label", "Samsung, inicio");

  const nav = element("nav", "section-main-nav");
  nav.setAttribute("aria-label", "Navegación principal");
  nav.append(createLink("Inicio", `${rootPath}index.html`));
  nav.append(createLink("Comprar productos", pageUrl("shop")));

  const products = element("details", "section-nav-group");
  products.append(element("summary", "", "Productos"));
  const productLinks = element("div", "section-nav-links");
  categoryIds.forEach((slug) => {
    productLinks.append(createLink(pageTitles[slug], pageUrl(slug)));
  });
  products.append(productLinks);
  nav.append(products);

  const community = element("details", "section-nav-group");
  community.append(element("summary", "", "Comunidad"));
  const communityLinks = element("div", "section-nav-links");
  communityPages.forEach(([slug, label]) => {
    communityLinks.append(createLink(label, pageUrl(slug)));
  });
  community.append(communityLinks);
  nav.append(community);

  nav.append(
    createLink("Soluciones empresariales", pageUrl("business")),
    createLink("Vida conectada", pageUrl("connected-life")),
    createLink("Mi cuenta", pageUrl("account"))
  );
  headerInner.append(brand, nav);
  header.append(headerInner);
  document.querySelector("#site-header").replaceChildren(header);
}

function createFooter() {
  const footer = element("footer", "section-site-footer");
  footer.append(
    createLink("Volver al inicio", `${rootPath}index.html`),
    element("span", "", "Copyright © 1995-2013 Samsung. Todos los derechos reservados.")
  );
  document.querySelector("#site-footer").replaceChildren(footer);
}

function createHero(title, description, eyebrow) {
  const hero = element("header", "section-hero");
  if (eyebrow) hero.append(element("p", "section-eyebrow", eyebrow));
  hero.append(element("h1", "", title));
  if (description) hero.append(element("p", "section-lead", description));
  return hero;
}

function createCard(title, description, href, className) {
  const card = element(href ? "a" : "article", `section-card${className ? ` ${className}` : ""}`);
  if (href) card.href = resolveHref(href);
  card.append(element("h2", "", title));
  if (description) card.append(element("p", "", description));
  return card;
}

function renderCategory(data) {
  const category = data.categoryNavigation.find((item) => item.id === pageId);
  if (!category) throw new Error(`No hay datos para la categoría ${pageId}.`);
  const main = element("div", "section-page-inner");
  main.append(createHero(category.title, category.description, "SAMSUNG"));
  const grid = element("section", "section-card-grid");
  grid.setAttribute("aria-label", `Productos de ${category.title}`);
  category.links.forEach((item, index) => {
    const card = createCard(item.label, "Descubre la selección Samsung.", null, "product-card");
    card.id = `product-${index + 1}`;
    card.append(element("span", "section-card-arrow", "›"));
    grid.append(card);
  });
  main.append(grid);
  pageContent.replaceChildren(main);
}

function renderShop(data) {
  const main = element("div", "section-page-inner");
  main.append(createHero("Comprar productos", "Explora el catálogo Samsung por categoría.", "TIENDA SAMSUNG"));
  const grid = element("section", "section-card-grid");
  data.categoryNavigation.forEach((category) => {
    const card = createCard(category.title, category.description, pageUrl(category.id), "shop-category-card");
    const products = element("p", "shop-category-products");
    products.textContent = category.links.map((item) => item.label).join(" · ");
    card.append(products);
    grid.append(card);
  });
  main.append(grid);
  pageContent.replaceChildren(main);
}

function renderCommunity(data) {
  const section = data.sections.comunidad;
  const main = element("div", "section-page-inner");
  main.append(createHero(section.title, section.description, "SAMSUNG NATION"));
  const feature = element("section", "community-feature");
  const featureCopy = element("div", "community-feature-copy");
  featureCopy.append(
    element("span", "section-badge", section.badge),
    element("h2", "", section.story),
    element("p", "", section.description),
    createLink(section.infoLabel, section.infoHref, "section-text-link")
  );
  const join = createLink(section.joinLabel, pageUrl("account"), "section-primary-button");
  feature.append(featureCopy, join);
  const promotion = data.monthlyPromotion;
  const reward = element("section", "community-reward");
  const rewardDescription = element("p", "");
  const rewardDetails = element("p", "section-note");
  rewardDetails.append(
    document.createTextNode(`${promotion.detailsStart} `),
    createLink(promotion.linkLabel, promotion.linkHref, "section-text-link"),
    document.createTextNode(".")
  );
  rewardDescription.append(
    document.createTextNode(`${promotion.descriptionStart} `),
    element("strong", "", promotion.descriptionHighlight),
    document.createTextNode(` ${promotion.descriptionMiddle} `),
    element("strong", "", promotion.product),
    document.createTextNode(".")
  );
  reward.append(
    element("span", "section-badge", `MEJOR VALORADO · ${promotion.badge}`),
    element("h2", "", promotion.title),
    rewardDescription,
    rewardDetails
  );
  main.append(feature, reward);
  pageContent.replaceChildren(main);
}

function renderSocial(data) {
  const section = data.sections.social;
  const main = element("div", "section-page-inner");
  main.append(createHero(section.title, section.description, "COMUNIDAD SAMSUNG"));
  const cards = element("section", "section-card-grid");
  const sectionKeys = { twitter: "twitter", photos: "fotos", videos: "videos", reviews: "resenas", buzz: "ideas" };
  communityPages.slice(2).forEach(([slug, label]) => {
    cards.append(createCard(label, data.sections[sectionKeys[slug]].description, pageUrl(slug), "social-card"));
  });
  cards.append(createCard("Samsung Nation", data.sections.comunidad.description, pageUrl("community"), "social-card"));
  main.append(cards);
  pageContent.replaceChildren(main);
}

function renderTwitter(data) {
  const twitter = data.twitterPanel;
  const main = element("div", "section-page-inner");
  main.append(createHero(twitter.title, twitter.subtitle, "COMUNIDAD SAMSUNG"));
  const layout = element("div", "twitter-page-layout");
  const feed = element("section", "section-panel twitter-feed");
  feed.append(element("h2", "", twitter.accountsTitle));
  feed.append(element("p", "", twitter.latestMessage));
  feed.append(element("h3", "", twitter.accountsHint));
  const accounts = element("div", "twitter-handle-grid");
  twitter.officialAccounts.forEach((account) => {
    accounts.append(element("span", "twitter-handle", account.handle));
  });
  feed.append(accounts);
  feed.append(element("h3", "", twitter.teamTitle), element("p", "", twitter.teamHint));
  const team = element("div", "twitter-handle-grid");
  twitter.teamMembers.forEach((member) => {
    team.append(element("span", "twitter-handle", member.handle));
  });
  feed.append(team);

  const compose = element("section", "section-panel twitter-compose-card");
  compose.append(element("h2", "", twitter.composeTitle));
  const textarea = element("textarea", "");
  textarea.value = twitter.composeText;
  textarea.maxLength = 280;
  textarea.rows = 4;
  textarea.setAttribute("aria-label", "Escribe un tuit de demostración");
  compose.append(textarea, element("p", "section-note", "Vista de demostración: no se publica ningún mensaje."));
  layout.append(feed, compose);

  const trends = element("section", "section-panel twitter-trends");
  trends.append(element("h2", "", twitter.trendsTitle), element("p", "", twitter.trendsHint));
  const topicList = element("div", "topic-list");
  twitter.topics.forEach((topic) => topicList.append(element("span", "topic-chip", `#${topic}`)));
  trends.append(topicList);
  main.append(layout, trends);
  pageContent.replaceChildren(main);
}

function renderPhotos(data) {
  const photos = data.photosPanel;
  const main = element("div", "section-page-inner");
  main.append(createHero(photos.title, photos.galleryTitle, "COMUNIDAD SAMSUNG"));
  const feature = element("section", "photo-feature");
  const featureImage = element("img", "photo-feature-image");
  featureImage.alt = photos.photos[0].alt;
  featureImage.src = assetUrl(photos.photos[0].image);
  const featureCopy = element("div", "photo-feature-copy");
  const photoLabel = element("p", "section-eyebrow", photos.photoLabel);
  const photoTitle = element("h2", "", photos.photos[0].title);
  const photoDescription = element("p", "", photos.photos[0].description);
  const photoLink = createLink(photos.visitLabel, photos.photos[0].href, "section-text-link");
  featureCopy.append(photoLabel, photoTitle, photoDescription, photoLink);
  feature.append(featureImage, featureCopy);
  const gallery = element("section", "photo-gallery");
  const galleryHeading = element("h2", "", photos.galleryTitle);
  const galleryGrid = element("div", "photo-gallery-grid");
  photos.photos.forEach((photo) => {
    const button = element("button", "photo-tile");
    button.type = "button";
    button.setAttribute("aria-label", `Ver foto: ${photo.title}`);
    const image = element("img", "");
    image.src = assetUrl(photo.image);
    image.alt = photo.alt;
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      featureImage.src = assetUrl(photo.image);
      featureImage.alt = photo.alt;
      photoTitle.textContent = photo.title;
      photoDescription.textContent = photo.description;
      photoLink.href = photo.href;
    });
    galleryGrid.append(button);
  });
  gallery.append(galleryHeading, galleryGrid);
  main.append(feature, gallery);
  pageContent.replaceChildren(main);
}

function renderVideos(data) {
  const section = data.sections.videos;
  const main = element("div", "section-page-inner");
  main.append(createHero(section.title, section.description, "COMUNIDAD SAMSUNG"));
  main.append(createCard(data.featuredStory.title, data.featuredStory.description, data.featuredStory.href, "video-feature"));
  const grid = element("section", "section-card-grid video-card-grid");
  const status = element("p", "section-note video-status", "Selecciona un video para ver su vista previa.");
  data.videos.forEach((video) => {
    const card = element("button", `video-page-card ${video.theme}`);
    card.type = "button";
    card.append(element("span", "video-page-visual", video.visual || "▶"), element("strong", "", video.title));
    card.addEventListener("click", () => {
      status.textContent = `Vista previa seleccionada: ${video.title}`;
    });
    grid.append(card);
  });
  main.append(grid, status);
  pageContent.replaceChildren(main);
}

function renderEditorial(data, panelKey) {
  const panel = data[panelKey];
  const main = element("div", "section-page-inner");
  main.append(createHero(panel.title, panel.subtitle, "COMUNIDAD SAMSUNG"));
  const grid = element("section", "editorial-grid");
  [...panel.featuredArticles, ...panel.relatedArticles].forEach((article) => {
    const card = createCard(article.title, article.summary, article.href, "editorial-card");
    if (article.detailsLabel && article.details) {
      card.append(element("strong", "editorial-details", `${article.detailsLabel} ${article.details}`));
    }
    if (article.rating) {
      card.append(element("span", "editorial-rating", `★ ${article.rating.toFixed(1)} / 5`));
    }
    if (article.source) card.append(element("span", "editorial-source", article.source));
    grid.append(card);
  });
  main.append(grid);
  pageContent.replaceChildren(main);
}

function renderConnectedLife(data) {
  const main = element("div", "section-page-inner");
  main.append(createHero("Vida conectada", "Tecnología y servicios que conectan tus dispositivos Samsung.", "SAMSUNG"));
  const grid = element("section", "section-card-grid");
  data.connectedLifeMenu.links.forEach((item, index) => {
    const card = createCard(item.label, "Descubre cómo funcionan juntos tus dispositivos.", null, "connected-card");
    card.id = `connected-item-${index + 1}`;
    grid.append(card);
  });
  main.append(grid);
  pageContent.replaceChildren(main);
}

function renderBusiness(data) {
  const business = data.businessPage;
  const main = element("div", "business-page-content");
  const hero = element("section", "business-page-hero");
  const image = element("img", "");
  image.src = assetUrl(business.hero.image);
  image.alt = business.hero.alt;
  const copy = element("div", "");
  copy.append(
    element("p", "section-eyebrow", business.hero.kicker),
    element("p", "business-subtitle", business.hero.subtitle),
    element("h1", "", business.hero.title),
    element("p", "", business.hero.description),
    createLink(business.hero.linkLabel, "#business-innovations", "section-primary-button")
  );
  hero.append(image, copy);
  main.append(hero, element("h2", "business-tagline", business.tagline));

  const products = element("section", "business-page-section");
  products.id = "business-products";
  products.append(element("h2", "", business.productsTitle), element("p", "", business.productsDescription));
  const productGrid = element("div", "section-card-grid business-product-grid");
  business.products.forEach((product) => productGrid.append(createCard(product.title, product.description, "#business-contact", "business-product-card")));
  products.append(productGrid);
  main.append(products);

  const features = element("section", "business-feature-grid");
  features.id = "business-innovations";
  business.features.forEach((feature) => features.append(createCard(feature.title, feature.description, feature.href, "business-feature-card")));
  main.append(features);

  const details = element("div", "business-details-grid");
  const detailMain = element("div", "");
  detailMain.append(createCard(business.oem.title, business.oem.description, "#business-contact", "business-detail-card"));
  const components = element("section", "business-page-section");
  components.id = "business-why";
  components.append(element("h2", "", business.componentsTitle));
  const componentGrid = element("div", "section-card-grid");
  business.components.forEach((component) => componentGrid.append(createCard(component.title, component.description, "#business-contact", "business-detail-card")));
  components.append(componentGrid);
  detailMain.append(components);

  const aside = element("aside", "business-detail-aside");
  aside.append(createCard(business.contact.title, `${business.contact.supportQuestion} ${business.contact.supportLink}\n${business.contact.salesQuestion} ${business.contact.salesLink} ${business.contact.salesPhone}`, "#business-contact", "business-detail-card"));
  aside.append(createCard(business.partner.title, business.partner.description, "#business-why", "business-detail-card"));
  const about = element("section", "business-page-section");
  about.id = "business-about-title";
  about.append(element("h2", "", business.about.title));
  const aboutLinks = element("div", "section-nav-links");
  business.about.links.forEach((item) => aboutLinks.append(createLink(item.label, item.href)));
  about.append(aboutLinks);
  aside.append(about);
  const solutions = element("section", "business-page-section");
  solutions.id = "business-solutions";
  solutions.append(element("h2", "", business.solutions.title), element("p", "", business.solutions.description));
  const solutionLinks = element("div", "section-nav-links");
  business.solutions.links.forEach((item) => solutionLinks.append(createLink(item.label, item.href)));
  solutions.append(solutionLinks);
  aside.append(solutions);
  details.append(detailMain, aside);
  const footer = element("footer", "business-page-footer");
  footer.append(
    element("p", "", business.footer.contactLinks.join(" · ")),
    element("p", "", business.footer.legalLinks.join(" · ")),
    element("p", "section-note", business.footer.copyright)
  );
  main.append(details, footer);
  pageContent.replaceChildren(main);
}

function renderAccount(data) {
  const account = data.accountPage;
  const main = element("div", "section-page-inner account-page-content");
  main.append(createHero(account.heroTitle, "Tu cuenta Samsung reúne tus productos, preferencias y servicios.", account.breadcrumb));
  const layout = element("div", "account-page-layout");
  const hero = element("section", "section-panel account-benefits");
  const image = element("img", "");
  image.src = assetUrl(account.heroImage);
  image.alt = account.heroAlt;
  const list = element("ul", "");
  account.benefits.forEach((benefit) => list.append(element("li", "", benefit)));
  hero.append(image, list);

  const providers = element("section", "section-panel account-providers");
  providers.append(element("h2", "", account.providerPrompt));
  const providerGrid = element("div", "account-provider-grid");
  const status = element("p", "section-note account-status");
  status.hidden = true;
  account.providers.forEach((provider) => {
    const button = element("button", `account-provider ${provider.style}`, provider.label);
    button.type = "button";
    button.addEventListener("click", () => {
      status.textContent = account.demoNotice;
      status.hidden = false;
    });
    providerGrid.append(button);
  });
  providers.append(providerGrid, status, element("p", "section-note", account.demoNotice));
  layout.append(hero, providers);
  const options = element("div", "account-options-grid");
  options.append(
    createCard(account.noAccountPrompt, account.createAccountLabel, null, "account-option-card"),
    createCard(account.hasAccountPrompt, account.signInLabel, null, "account-option-card")
  );
  const footnotes = element("div", "account-footnotes");
  account.footnotes.forEach((footnote) => footnotes.append(element("p", "section-note", footnote)));
  main.append(layout, options, footnotes);
  pageContent.replaceChildren(main);
}

function renderPage(data) {
  document.title = `${pageTitles[pageId]} | Samsung`;
  createHeader();
  createFooter();
  if (pageId === "shop") return renderShop(data);
  if (categoryIds.includes(pageId)) return renderCategory(data);
  if (pageId === "community") return renderCommunity(data);
  if (pageId === "social") return renderSocial(data);
  if (pageId === "twitter") return renderTwitter(data);
  if (pageId === "photos") return renderPhotos(data);
  if (pageId === "videos") return renderVideos(data);
  if (pageId === "reviews") return renderEditorial(data, "reviewsPanel");
  if (pageId === "buzz") return renderEditorial(data, "buzzPanel");
  if (pageId === "business") return renderBusiness(data);
  if (pageId === "connected-life") return renderConnectedLife(data);
  if (pageId === "account") return renderAccount(data);
  throw new Error(`La página "${pageId}" no está configurada.`);
}

fetch(`${rootPath}xFinalDiseño/data/data.json`)
  .then((response) => {
    if (!response.ok) throw new Error(`No se pudo cargar el contenido (${response.status}).`);
    return response.json();
  })
  .then(renderPage)
  .catch((error) => {
    console.error(error);
    pageContent.textContent = "No se pudo cargar esta página. Inténtalo de nuevo más tarde.";
  });
