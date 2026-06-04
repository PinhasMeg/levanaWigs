"use client";

import { useEffect, useMemo, useState } from "react";
import OptimizedImage from "./components/optimized-image";
import { pixiesetSize } from "./utils/pixieset";

const products = [
  {
    id: "perruque-blonde-1",
    name: "Perruque blonde 1",
    price: 189,
    image: "https://images.pixieset.com/986039701/19c938aa8fc7af39454be4e2584fe8a7-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/19c938aa8fc7af39454be4e2584fe8a7-large.jpg",
      "https://images.pixieset.com/986039701/6810604783ad10a2e5c5dba2335953dc-large.jpg",
      "https://images.pixieset.com/986039701/dfceb19ba883e9568bfbe0d4cccae2a1-large.jpg",
      "https://images.pixieset.com/986039701/21e629f1a326bcbf53c551444a236db5-large.jpg"
    ],
    description: "Blond lumineux, finition feminine et style premium pour un rendu elegant."
  },
  {
    id: "perruque-brune-courte",
    name: "Perruque brune courte",
    price: 129,
    image: "https://images.pixieset.com/986039701/a67cb41787ac5c7a2ea1a88820f46942-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/a67cb41787ac5c7a2ea1a88820f46942-large.jpg",
      "https://images.pixieset.com/986039701/6846ee3a8a4d9ae7ed4b92d39eabb1db-large.jpg",
      "https://images.pixieset.com/986039701/afb0f90bdcb309c2b809ae5863b734e4-large.jpg",
      "https://images.pixieset.com/986039701/3449a771b2f120a2249115740c321ac9-large.jpg"
    ],
    description: "Coupe courte brune, naturelle, chic et facile a porter au quotidien."
  },
  {
    id: "perruque-courte-miel",
    name: "Perruque courte miel",
    price: 169,
    image: "https://images.pixieset.com/986039701/0025f48868bf156eef7f7969f9a72f44-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/0025f48868bf156eef7f7969f9a72f44-large.jpg",
      "https://images.pixieset.com/986039701/f4a76459079b06c70d2c2d71227bd4d9-large.jpg",
      "https://images.pixieset.com/986039701/b0d476928c6cd3f80c42a34edba1911b-large.jpg",
      "https://images.pixieset.com/986039701/196d3ab5fafb679303b30a5b7e4118b1-large.jpg"
    ],
    description: "Nuance miel douce, coupe courte moderne et effet lumineux."
  },
  {
    id: "perruque-courte-rousse",
    name: "Perruque courte rousse",
    price: 169,
    image: "https://images.pixieset.com/986039701/2432b3d6f4fb6e9473847aa0c6921dd3-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/2432b3d6f4fb6e9473847aa0c6921dd3-large.jpg",
      "https://images.pixieset.com/986039701/1e0b6ee2469f804f3a3f9a7ea31e5a5a-large.jpg",
      "https://images.pixieset.com/986039701/aec16fa11e2e4eb6ad7a80b724bba960-large.jpg",
      "https://images.pixieset.com/986039701/93324b89b30ac60cfc2424c33fd9ec84-large.jpg"
    ],
    description: "Roux intense, coupe courte stylée et presence forte pour un look tendance."
  },
  {
    id: "perruque-rousse-intense",
    name: "Perruque rousse intense",
    price: 179,
    image: "https://images.pixieset.com/986039701/5d859618fb0259db8a4fbedb125735d8-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/5d859618fb0259db8a4fbedb125735d8-large.jpg",
      "https://images.pixieset.com/986039701/8af97ceec6bbb7be278bcf4ab76634b9-large.jpg",
      "https://images.pixieset.com/986039701/b95a1e9078b52560cd5ad0cbdefa9393-large.jpg",
      "https://images.pixieset.com/986039701/7fe5f3879c4188a314d4b4bdea095204-large.jpg"
    ],
    description: "Deuxieme modele roux, plus intense, avec une coupe elegante et moderne."
  },
  {
    id: "perruque-longue-miel-1",
    name: "Perruque longue miel 1",
    price: 189,
    image: "https://images.pixieset.com/986039701/2d628a51aea5312511b2f2d8e48ad72b-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/2d628a51aea5312511b2f2d8e48ad72b-large.jpg",
      "https://images.pixieset.com/986039701/bb945c43d08581e6560e4bb4d438bc37-large.jpg"
    ],
    description: "Longueur miel lumineuse, finition glamour et rendu tres feminin."
  },
  {
    id: "perruque-longue-miel-2",
    name: "Perruque longue miel 2",
    price: 199,
    image: "https://images.pixieset.com/986039701/0d1f1da2f0d42d013129a8821d42b2e5-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/0d1f1da2f0d42d013129a8821d42b2e5-large.jpg",
      "https://images.pixieset.com/986039701/53d187a21e13b5b387655206a7f46abe-large.jpg",
      "https://images.pixieset.com/986039701/a1a0f8cbebc1b8afbc672e360202ab07-large.jpg",
      "https://images.pixieset.com/986039701/1ebdedff3ea8f39cfdec511870dc51bf-large.jpg"
    ],
    description: "Deuxieme modele long miel, volume souple et mouvement premium."
  },
  {
    id: "perruque-queue-de-cheval",
    name: "Perruque queue de cheval",
    price: 149,
    image: "https://images.pixieset.com/986039701/cf8404ab0db46df6096412cb6fb1eacf-large.jpg",
    images: [
      "https://images.pixieset.com/986039701/cf8404ab0db46df6096412cb6fb1eacf-large.jpg",
      "https://images.pixieset.com/986039701/17741ba39ca90ad2afb7daaee72e326b-large.jpg",
      "https://images.pixieset.com/986039701/590f32cceb05740ae93eafa6c43924f2-large.jpg"
    ],
    description: "Queue de cheval pratique, moderne et parfaite pour un look net et sophistique."
  },
  {
    id: "levana-academy",
    name: "Formation Levana Academy",
    price: 149,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85",
    description: "Acces illimite a la formation en ligne pour pose, entretien et business."
  }
];

const tariffCategories = [
  {
    title: "Reparation",
    items: [
      { label: "BB HAIR", price: "sur devis", suffix: "(en fonction de l'implantation)" },
      { label: "Highlight", price: "100€" },
      { label: "Resserage du lace", price: "70€" },
      { label: "Retrait de volume", price: "14€", suffix: "la rangee" },
      { label: "Resserrage du bonnet", price: "120€" },
      { label: "Extension du lace", price: "300€" },
      { label: "Lace dechirer", price: "sur devis", suffix: "(en fonction du trou)" },
      { label: "Coupe du lace", price: "20€" },
      { label: "Ajout de fond de soie", price: "40€" },
      { label: "Remplissage du lace", price: "sur devis" },
      {
        label: "Restructuration de la raie",
        price: "170€",
        suffix: "(nettoyage + remplissage)"
      },
      { label: "Raie degarnie", price: "sur devis" }
    ]
  },
  {
    title: "Les transformations",
    items: [
      { label: "Transformation en chapeau", price: "110€" },
      { label: "Transformation en bandeau", price: "200€" },
      { label: "Transformation en front lace", price: "690€" }
    ]
  },
  {
    title: "L'entretien",
    items: [
      { label: "Lavage: courte et mi longue", price: "30€", suffix: "/ Longue 35€" },
      {
        label: "Masque Booster",
        price: "10€",
        suffix: "(ajout de 10€ pour beach wavy)"
      }
    ]
  },
  {
    title: "Couleurs",
    items: [
      { label: "Patine", price: "80€" },
      { label: "Foncer les racines: courte", price: "70€", suffix: "/ Longue 90€" },
      { label: "Foncer une perruque : courte", price: "80€", suffix: "/ Longue 100€" },
      { label: "Ombre et balayage", price: "sur devis" },
      { label: "Coupe", price: "80€" }
    ]
  }
];

const contactInfo = {
  phone: "+33 6 00 00 00 00",
  phoneLink: "+33600000000",
  city: "Paris, France"
};

const galleryImages = [
  {
    src: "https://images.pixieset.com/986039701/19c938aa8fc7af39454be4e2584fe8a7-medium.jpg",
    alt: "Perruque blonde LevanaWigs"
  },
  {
    src: "https://images.pixieset.com/986039701/a67cb41787ac5c7a2ea1a88820f46942-medium.jpg",
    alt: "Perruque brune courte LevanaWigs"
  },
  {
    src: "https://images.pixieset.com/986039701/0025f48868bf156eef7f7969f9a72f44-medium.jpg",
    alt: "Perruque courte miel LevanaWigs"
  },
  {
    src: "https://images.pixieset.com/986039701/2d628a51aea5312511b2f2d8e48ad72b-medium.jpg",
    alt: "Perruque longue miel LevanaWigs"
  }
];

const formatPrice = (price) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(price);

export default function Home() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [toast, setToast] = useState("");

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  useEffect(() => {
    const urls = new Set([
      ...galleryImages.map((image) => image.src),
      ...products
        .filter((product) => product.id !== "levana-academy")
        .slice(0, 6)
        .map((product) => pixiesetSize(product.image, "large"))
    ]);

    urls.forEach((url) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = url;
    });
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const openProductGallery = (product, imageIndex = 0) => {
    setSelectedProduct(product);
    setSelectedImageIndex(imageIndex);
  };

  const closeProductGallery = () => {
    setSelectedProduct(null);
    setSelectedImageIndex(0);
  };

  const showPreviousImage = () => {
    setSelectedImageIndex((currentIndex) =>
      currentIndex === 0 ? selectedProduct.images.length - 1 : currentIndex - 1
    );
  };

  const showNextImage = () => {
    setSelectedImageIndex((currentIndex) =>
      currentIndex === selectedProduct.images.length - 1 ? 0 : currentIndex + 1
    );
  };

  const addToCart = (productId) => {
    const product = products.find((item) => item.id === productId);

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === productId);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    showToast(`${product.name} ajoute au panier`);
  };

  const changeQuantity = (productId, delta) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const closeCart = () => {
    setIsCartOpen(false);
    setIsPaymentOpen(false);
  };

  const handlePayment = (event) => {
    event.preventDefault();
    const paidTotal = formatPrice(cartTotal);
    const methodLabel = paymentMethod === "paypal" ? "PayPal" : "CB";
    setCart([]);
    closeCart();
    showToast(`Paiement demo ${methodLabel} accepte : ${paidTotal}.`);
  };

  const handleContact = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    showToast("Merci, votre message a bien ete prepare.");
  };

  return (
    <>
      <header className="site-header">
        <nav className="navbar" aria-label="Navigation principale">
          <a className="logo" href="#accueil" aria-label="Accueil Levana Wigs">
            <span className="logo-title">Levana Wigs</span>
            <span className="logo-tagline">Hair repair</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>
            {[
              { id: "photos", label: "Photos" },
              { id: "modeles", label: "Modeles" },
              { id: "reparation", label: "Reparation" },
              { id: "formation", label: "Formation" },
              { id: "contact", label: "Contact" }
            ].map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {section.label}
              </a>
            ))}
          </div>
          <button className="cart-button" type="button" onClick={() => setIsCartOpen(true)}>
            Panier <span className="cart-count">{cartCount}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-content">
            <p className="eyebrow">Collection premium 2026</p>
            <h1>Des perruques modernes pour un style chic, naturel et confiant.</h1>
            <p>
              LevanaWigs propose des perruques haut de gamme, des modeles tendance et une
              formation en ligne pour apprendre la pose, l&apos;entretien et la vente.
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#modeles">
                Voir les modeles
              </a>
              <a className="secondary-link" href="#formation">
                Decouvrir la formation
              </a>
            </div>
            <div className="hero-stats" aria-label="Points forts">
              <span>
                <strong>100%</strong> fibres premium
              </span>
              <span>
                <strong>48h</strong> expedition
              </span>
              <span>
                <strong>4.9/5</strong> avis clientes
              </span>
            </div>
          </div>
          <div className="hero-card" aria-label="Perruque mise en avant">
            <OptimizedImage
              src={products[0].image}
              alt="Perruque blonde elegante LevanaWigs"
              fill
              priority
              sizes="(max-width: 920px) 100vw, 560px"
              displaySize="large"
            />
            <div className="floating-card">
              <span>Best seller</span>
              <strong>Perruque blonde 1</strong>
              <small>a partir de 189 EUR</small>
            </div>
          </div>
        </section>

        <section className="section intro">
          <div>
            <p className="eyebrow">Pourquoi LevanaWigs</p>
            <h2>Une boutique pensee pour acheter, apprendre et briller.</h2>
          </div>
          <p>
            Un design pro, un catalogue clair, un service de reparation expert et des formations
            accessibles en ligne pour accompagner chaque cliente du choix a l&apos;entretien.
          </p>
        </section>

        <section className="section photos-section" id="photos">
          <div className="section-heading">
            <p className="eyebrow">Photos</p>
            <h2>Inspiration et rendu naturel</h2>
            <p>
              Decouvrez des looks elegants pour le quotidien, les evenements et les transformations
              premium.
            </p>
          </div>
          <p className="carousel-hint photos-carousel-hint">Glissez pour voir les looks</p>
          <div className="photo-mosaic" aria-label="Galerie inspiration">
            {galleryImages.map((image, index) => (
              <figure key={image.src} className="photo-tile">
                <div className="photo-frame">
                  <OptimizedImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 920px) 72vw, 50vw"
                    fit="contain"
                    displaySize="medium"
                  />
                </div>
                {index === 0 ? <span className="photo-tag">Look du moment</span> : null}
              </figure>
            ))}
          </div>
        </section>

        <section className="section models-section" id="modeles">
          <div className="section-heading">
            <p className="eyebrow">Modeles</p>
            <h2>Nos perruques incontournables</h2>
            <p>Choisissez votre modele favori et ajoutez-le au panier en un clic.</p>
          </div>
          <p className="carousel-hint">Glissez sur le cote pour parcourir les modeles</p>
          <div className="product-grid" aria-live="polite">
            {products
              .filter((product) => product.id !== "levana-academy")
              .map((product, productIndex) => (
                <article
                  className="product-card"
                  key={product.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openProductGallery(product)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProductGallery(product);
                    }
                  }}
                >
                  <div className="product-media">
                    <OptimizedImage
                      src={product.image}
                      alt={product.name}
                      fill
                      fit="contain"
                      priority={productIndex < 2}
                      sizes="(max-width: 920px) 82vw, 360px"
                      displaySize="large"
                    />
                  </div>
                  <div className="product-info">
                    <div className="product-top">
                      <h3>{product.name}</h3>
                      <span className="price">{formatPrice(product.price)}</span>
                    </div>
                    <p>{product.description}</p>
                    <span className="product-hint">Cliquez pour voir toutes les photos</span>
                    <div className="product-thumbs" aria-label={`Photos ${product.name}`}>
                      {product.images?.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            openProductGallery(product, index);
                          }}
                          aria-label={`Voir ${product.name} photo ${index + 1}`}
                        >
                          <OptimizedImage
                            src={image}
                            alt={`${product.name} photo ${index + 1}`}
                            width={120}
                            height={120}
                            fit="contain"
                            sizes="80px"
                            displaySize="medium"
                          />
                        </button>
                      ))}
                    </div>
                    <button
                      className="add-to-cart"
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        addToCart(product.id);
                      }}
                    >
                      Ajouter au panier
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>

        <section className="section training-section" id="formation">
          <div className="training-content">
            <p className="eyebrow">Formation en ligne</p>
            <h2>Apprenez a poser, personnaliser et vendre vos perruques.</h2>
            <p>
              Une formation video complete avec modules progressifs, fiches pratiques et
              accompagnement pour transformer votre passion en competence professionnelle.
            </p>
            <div className="training-list">
              <span>Pose lace front sans demarcation</span>
              <span>Entretien, lavage et customisation</span>
              <span>Conseils business & reseaux sociaux</span>
            </div>
            <button
              className="primary-link add-training"
              type="button"
              onClick={() => {
                addToCart("levana-academy");
                setIsCartOpen(true);
              }}
            >
              Ajouter la formation - 149 EUR
            </button>
          </div>
          <div className="training-card">
            <span className="badge">Acces immediat</span>
            <h3>Levana Academy</h3>
            <p>12 modules video, support PDF, certificat de fin de formation.</p>
            <ul>
              <li>Debutant a avance</li>
              <li>Compatible mobile</li>
              <li>Acces illimite</li>
            </ul>
          </div>
        </section>

        <section className="section repair-section" id="reparation">
          <div className="repair-header section-heading">
            <p className="eyebrow">Reparation & soins</p>
            <h2>Une prise en charge expert pour sublimer vos perruques</h2>
            <p>
              Reparation, transformations, entretien et couleurs — des prestations premium
              realisees avec soin pour prolonger la vie de vos perruques.
            </p>
          </div>

          <div className="repair-categories">
            <article className="repair-category-card repair-category-card-wide">
              <div className="repair-category-head">
                <span className="repair-category-index">01</span>
                <h3>{tariffCategories[0].title}</h3>
              </div>
              <ul className="repair-menu repair-menu-columns">
                {tariffCategories[0].items.map((item) => (
                  <li key={item.label}>
                    <div className="repair-menu-info">
                      <span>{item.label}</span>
                      {item.suffix ? <small>{item.suffix}</small> : null}
                    </div>
                    <strong>{item.price}</strong>
                  </li>
                ))}
              </ul>
            </article>

            <div className="repair-categories-row">
              {tariffCategories.slice(1).map((category, index) => (
                <article className="repair-category-card" key={category.title}>
                  <div className="repair-category-head">
                    <span className="repair-category-index">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <h3>{category.title}</h3>
                  </div>
                  <ul className="repair-menu">
                    {category.items.map((item) => (
                      <li key={item.label}>
                        <div className="repair-menu-info">
                          <span>{item.label}</span>
                          {item.suffix ? <small>{item.suffix}</small> : null}
                        </div>
                        <strong>{item.price}</strong>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="repair-footer">
            <div>
              <p className="repair-footer-title">Besoin d&apos;un devis personnalise ?</p>
              <p>
                Certaines prestations sont sur devis selon l&apos;etat de la perruque. Contactez-nous
                pour une estimation rapide.
              </p>
            </div>
            <a
              className="primary-link"
              href="https://wa.me/33000000000?text=Bonjour%20LevanaWigs%2C%20je%20souhaite%20un%20devis%20reparation."
              target="_blank"
              rel="noreferrer"
            >
              Demander un devis
            </a>
          </div>
        </section>

        <section className="section checkout-preview">
          <div>
            <p className="eyebrow">Paiement en ligne</p>
            <h2>Un panier clair avec checkout securise.</h2>
            <p>
              Cette maquette inclut un tunnel de paiement interactif. Pour encaisser de vrais
              paiements, il suffira de connecter Stripe pour la CB et PayPal Checkout pour PayPal.
            </p>
          </div>
          <button className="secondary-link dark" type="button" onClick={() => setIsCartOpen(true)}>
            Ouvrir le panier
          </button>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Besoin d&apos;un conseil avant achat ?</h2>
            <p>Envoyez un message pour recevoir une recommandation personnalisee.</p>
            <div className="contact-details">
              <a className="contact-detail" href={`tel:${contactInfo.phoneLink}`}>
                <span>Telephone</span>
                <strong>{contactInfo.phone}</strong>
              </a>
              <div className="contact-detail">
                <span>Ville</span>
                <strong>{contactInfo.city}</strong>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContact}>
            <label>
              Nom
              <input type="text" name="name" placeholder="Votre nom" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="vous@email.com" required />
            </label>
            <label>
              Telephone
              <input type="tel" name="phone" placeholder="+33 6 00 00 00 00" required />
            </label>
            <label>
              Ville
              <input type="text" name="city" placeholder="Votre ville" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" placeholder="Quel style recherchez-vous ?" required />
            </label>
            <button className="primary-link" type="submit">
              Envoyer
            </button>
          </form>
        </section>
      </main>

      {selectedProduct ? (
        <div className="product-modal" role="dialog" aria-modal="true" aria-label={selectedProduct.name}>
          <button
            className="modal-backdrop"
            type="button"
            aria-label="Fermer la galerie"
            onClick={closeProductGallery}
          />
          <div className="modal-content">
            <button
              className="modal-close"
              type="button"
              aria-label="Fermer la galerie"
              onClick={closeProductGallery}
            >
              &times;
            </button>
            <div className="modal-layout">
              <div className="modal-image-wrap">
                <button
                  className="modal-nav prev"
                  type="button"
                  aria-label="Photo precedente"
                  onClick={showPreviousImage}
                >
                  &lt;
                </button>
                <OptimizedImage
                  src={selectedProduct.images[selectedImageIndex]}
                  alt={`${selectedProduct.name} photo ${selectedImageIndex + 1}`}
                  fill
                  sizes="(max-width: 768px) 92vw, 560px"
                  fit="contain"
                  priority
                  displaySize="xlarge"
                />
                <button
                  className="modal-nav next"
                  type="button"
                  aria-label="Photo suivante"
                  onClick={showNextImage}
                >
                  &gt;
                </button>
              </div>
              <div className="modal-sidebar">
                <div className="modal-details">
                  <div>
                    <p className="eyebrow">Galerie produit</p>
                    <h2>{selectedProduct.name}</h2>
                    <p>{selectedProduct.description}</p>
                  </div>
                  <strong>{formatPrice(selectedProduct.price)}</strong>
                </div>
                <div className="modal-thumbs" aria-label={`Toutes les photos ${selectedProduct.name}`}>
                  {selectedProduct.images.map((image, index) => (
                    <button
                      className={selectedImageIndex === index ? "active" : ""}
                      key={image}
                      type="button"
                      onClick={() => setSelectedImageIndex(index)}
                      aria-label={`Afficher la photo ${index + 1}`}
                    >
                      <OptimizedImage
                        src={image}
                        alt={`${selectedProduct.name} miniature ${index + 1}`}
                        width={96}
                        height={96}
                        fit="contain"
                        sizes="72px"
                        displaySize="medium"
                      />
                    </button>
                  ))}
                </div>
                <button
                  className="primary-link modal-cart-button"
                  type="button"
                  onClick={() => addToCart(selectedProduct.id)}
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <aside className={`cart-drawer ${isCartOpen ? "open" : ""}`} aria-hidden={!isCartOpen}>
        <div className="cart-panel" role="dialog" aria-modal="true" aria-label="Panier">
          <div className="cart-header">
            <div>
              <p className="eyebrow">Votre selection</p>
              <h2>Panier</h2>
            </div>
            <button className="close-cart" type="button" aria-label="Fermer le panier" onClick={closeCart}>
              &times;
            </button>
          </div>
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <OptimizedImage
                  src={item.image}
                  alt={item.name}
                  width={120}
                  height={150}
                  sizes="120px"
                  displaySize="medium"
                />
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {formatPrice(item.price)} x {item.quantity}
                  </p>
                </div>
                <div className="quantity-controls" aria-label={`Quantite pour ${item.name}`}>
                  <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label="Retirer un article">
                    -
                  </button>
                  <strong>{item.quantity}</strong>
                  <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label="Ajouter un article">
                    +
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className={`cart-empty ${cart.length === 0 ? "show" : ""}`}>
            Votre panier est vide pour le moment.
          </div>
          <div className="cart-summary">
            <div>
              <span>Sous-total</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>
            <button
              className="checkout-button"
              type="button"
              disabled={cart.length === 0}
              onClick={() => setIsPaymentOpen((open) => !open)}
            >
              Passer au paiement
            </button>
          </div>
          <form className={`payment-form ${isPaymentOpen ? "open" : ""}`} onSubmit={handlePayment}>
            <h3>Paiement securise</h3>
            <p className="payment-note">
              Mode demo sans encaissement reel. Les boutons sont prets a etre branches plus tard a
              Stripe et PayPal.
            </p>
            <div className="payment-methods" role="tablist" aria-label="Choisir le moyen de paiement">
              <button
                className={paymentMethod === "card" ? "active" : ""}
                type="button"
                role="tab"
                aria-selected={paymentMethod === "card"}
                onClick={() => setPaymentMethod("card")}
              >
                CB
              </button>
              <button
                className={paymentMethod === "paypal" ? "active paypal" : "paypal"}
                type="button"
                role="tab"
                aria-selected={paymentMethod === "paypal"}
                onClick={() => setPaymentMethod("paypal")}
              >
                PayPal
              </button>
            </div>
            {paymentMethod === "card" ? (
              <>
                <label>
                  Nom sur la carte
                  <input type="text" placeholder="Levana Doe" required />
                </label>
                <label>
                  Numero de carte
                  <input type="text" inputMode="numeric" placeholder="4242 4242 4242 4242" required />
                </label>
                <div className="payment-row">
                  <label>
                    Expiration
                    <input type="text" placeholder="MM/AA" required />
                  </label>
                  <label>
                    CVC
                    <input type="text" inputMode="numeric" placeholder="123" required />
                  </label>
                </div>
              </>
            ) : (
              <div className="paypal-demo">
                <strong>PayPal Checkout</strong>
                <p>
                  En mode reel, ce bouton ouvrira la fenetre PayPal pour payer avec un compte PayPal
                  ou une carte bancaire compatible.
                </p>
              </div>
            )}
            <button className={`primary-link pay-now ${paymentMethod}`} type="submit">
              {paymentMethod === "paypal" ? "Continuer avec PayPal" : "Payer par CB"}
            </button>
          </form>
        </div>
      </aside>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>

      <a
        className="whatsapp-float"
        href="https://wa.me/33000000000?text=Bonjour%20LevanaWigs%2C%20je%20souhaite%20avoir%20des%20informations."
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter LevanaWigs sur WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.02 3.2A12.73 12.73 0 0 0 5.1 22.48L3.58 28.8l6.45-1.48a12.75 12.75 0 1 0 5.99-24.12Zm0 22.96c-1.92 0-3.7-.53-5.24-1.45l-.37-.22-3.82.88.9-3.74-.24-.39a10.17 10.17 0 1 1 8.77 4.92Zm5.6-7.62c-.3-.16-1.82-.9-2.1-1-.28-.1-.49-.16-.7.16-.2.3-.8 1-.98 1.2-.18.2-.36.23-.67.08-.3-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.63.14-.14.3-.36.46-.54.15-.18.2-.3.3-.51.1-.2.05-.38-.03-.54-.08-.16-.7-1.68-.95-2.3-.25-.6-.5-.52-.7-.53h-.59c-.2 0-.54.08-.82.38-.28.31-1.08 1.06-1.08 2.58 0 1.52 1.1 2.99 1.26 3.2.16.2 2.18 3.33 5.28 4.67.74.32 1.32.51 1.77.65.74.24 1.42.2 1.95.12.6-.09 1.82-.74 2.08-1.46.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.6-.36Z" />
        </svg>
        <span>WhatsApp</span>
      </a>

      <footer className="footer">
        <a className="logo logo--footer" href="#accueil" aria-label="Accueil Levana Wigs">
          <span className="logo-title">Levana Wigs</span>
          <span className="logo-tagline">Hair repair</span>
        </a>
        <p>&copy; 2026 LevanaWigs. Perruques premium, modeles tendance et formations en ligne.</p>
      </footer>
    </>
  );
}
