/* ==========================================================================
   MARS — UNIFIED ARCHIVE PRODUCT CATALOG (16 REAL GARMENTS)
   Preserves all existing assets in img/Products/p1..p8 and img/women-pro/wp1..wp8
   ========================================================================== */

(function (global) {
  const PRODUCTS = [
    /* ---- MEN'S COLLECTION (8 PIECES) ---- */
    {
      id: 'm-01',
      sku: 'MRS-M01',
      gender: 'men',
      category: 'Knitwear',
      name: 'Obsidian Fine-Knit Polo Jumper',
      price: 1499,
      color: 'Obsidian Black',
      fit: 'Slim Tailored',
      fabric: '72% Extra-Fine Merino, 28% Combed Cotton',
      featured: true,
      detailPage: 'sproduct.html',
      image: 'img/Products/p1/EID-10723afd15da64c41d027590fb6d72f6b807c161.jpg',
      gallery: [
        'img/Products/p1/EID-10723afd15da64c41d027590fb6d72f6b807c161.jpg',
        'img/Products/p1/EID-74c89ec9a9a2fa6fccc877c2d490b0ca0b163673.webp',
        'img/Products/p1/EID-a45c2d3b4892dea9b2af28687c1996fbfb0bcc6b.webp',
        'img/Products/p1/EID-c4dc9c4ae787c58165f1ee0dd9862d027326c19c.webp',
        'img/Products/p1/EID-da4875dafd1cf298578d0bece2acfca2e998dfe5.webp',
        'img/Products/p1/EID-f4a00b95c062341df81d281c958db6a7c5e4acd8.webp'
      ],
      description:
        'Precision-knitted in dense matte obsidian jersey with an architectural high fold-over polo collar. Engineered for clean shoulder lines and effortless layering under structured wool outerwear.'
    },
    {
      id: 'm-02',
      sku: 'MRS-M02',
      gender: 'men',
      category: 'Knitwear',
      name: 'Dune Layered Merino Crewneck',
      price: 1690,
      color: 'Warm Taupe',
      fit: 'Architectural Regular',
      fabric: '100% Brushed Fine-Gauge Wool Blend',
      featured: true,
      detailPage: 'sproduct.html',
      image: 'img/Products/p2/EID-b0924d6f482199c43f36c23b09a0e674f6bb3df1.webp',
      gallery: [
        'img/Products/p2/EID-b0924d6f482199c43f36c23b09a0e674f6bb3df1.webp',
        'img/Products/p2/EID-bdf311c3b01a87151604af082d113d77e96890b2.webp',
        'img/Products/p2/EID-2d3dce01081ad7e119663e3cdda8df57a798038a.jpeg',
        'img/Products/p2/EID-53738443873245c3bf5a1e01c9dec65d078ef5ea.jpeg',
        'img/Products/p2/EID-99790b334169e2663949d909f21c279868f87a86.jpeg'
      ],
      description:
        'A tonal sandstone fine-gauge knit cut with crisp ribbed cuffs and fluid drape. Pairs effortlessly with wide pleated tailoring for a calm, monochromatic Red Horizon uniform.'
    },
    {
      id: 'm-03',
      sku: 'MRS-M03',
      gender: 'men',
      category: 'Knitwear',
      name: 'Monolith Mock-Neck Atelier Knit',
      price: 1590,
      color: 'Midnight Slate',
      fit: 'Structured Slim',
      fabric: '80% Compact Viscose, 20% Recycled Polyamide',
      featured: true,
      detailPage: 'sproduct.html',
      image: 'img/Products/p3/EID-ffe8e4d63fe61086ef9149c4f0f56b2e2ee61302.jpeg',
      gallery: [
        'img/Products/p3/EID-ffe8e4d63fe61086ef9149c4f0f56b2e2ee61302.jpeg',
        'img/Products/p3/EID-0d7eae516502bf3e2bb24bdd786ba93c578ff118.jpeg',
        'img/Products/p3/EID-73ec5ccd8ec8acdb4c2932575c89dde58e50b410.jpeg',
        'img/Products/p3/EID-c17620e6ce01f70d1095672172c72275d4df7151.jpeg',
        'img/Products/p3/EID-ce54f080fa9722e8a65b3d4a7be69f03ee04167c.jpeg',
        'img/Products/p3/EID-e400794ec12d10d081f7a3bf04e963bcd820a8e3.jpeg'
      ],
      description:
        'Minimalist midnight-slate mock-neck pullover featuring a dry, sculptural handfeel and subtle tubular hems. Built for gallery evenings and sharp winter transit.'
    },
    {
      id: 'm-04',
      sku: 'MRS-M04',
      gender: 'men',
      category: 'Knitwear',
      name: 'Ochre Full-Zip Funnel Cardigan',
      price: 1890,
      color: 'Desert Sand',
      fit: 'Relaxed Tailored',
      fabric: '100% Combed Heavyweight Cotton Rib',
      featured: true,
      detailPage: 'sproduct.html',
      image: 'img/Products/p4/EID-71496f3914a09564f7163f866286c6bc7ce392a2.jpeg',
      gallery: [
        'img/Products/p4/EID-71496f3914a09564f7163f866286c6bc7ce392a2.jpeg',
        'img/Products/p4/EID-10ab70585e61ffad88d8ef2f8335208f86a045f5.jpeg',
        'img/Products/p4/EID-23d0ba6be71b2fd5494014aaea51bd789976cf57.jpeg',
        'img/Products/p4/EID-3c9a44c9c63fceaf571e9ebda8b56c961091aa87.jpeg',
        'img/Products/p4/EID-aa5552a9820c02a1e50b28ceed92e44884e47c08.jpeg'
      ],
      description:
        'Warm desert-sand ribbed knit finished with a brushed gunmetal two-way zip and standing funnel collar. Clean vertical ribbing lends refined texture without bulk.'
    },
    {
      id: 'm-05',
      sku: 'MRS-M05',
      gender: 'men',
      category: 'Sweatshirts',
      name: 'Quiet Place Half-Zip Sweatshirt',
      price: 2190,
      color: 'Deep Pine',
      fit: 'Boxy Drop-Shoulder',
      fabric: '460 GSM Brushed Organic Cotton Fleece',
      featured: false,
      detailPage: 'sproduct.html',
      image: 'img/Products/p5/07377003594-p.jpg',
      gallery: ['img/Products/p5/07377003594-p.jpg'],
      description:
        'Heavyweight 460 GSM pine fleece cut in an oversized drop-shoulder silhouette with tonal metal half-zip hardware and archival graphic typography across the chest.'
    },
    {
      id: 'm-06',
      sku: 'MRS-M06',
      gender: 'men',
      category: 'Bottoms',
      name: 'Horizon Panelled Cargo Denim',
      price: 2990,
      color: 'Bone / Sand',
      fit: 'Wide Utility',
      fabric: '14 oz Rigid Twill Cotton Denim',
      featured: false,
      detailPage: 'sproduct.html',
      image: 'img/Products/p6/05350335712-p.jpg',
      gallery: ['img/Products/p6/05350335712-p.jpg'],
      description:
        'Architectural wide-leg utility denim cut from raw bone twill with contrast sandstone knee panels and gusseted side bellows pockets.'
    },
    {
      id: 'm-07',
      sku: 'MRS-M07',
      gender: 'men',
      category: 'Sweatshirts',
      name: 'Eclipse Heavyweight Zip Hoodie',
      price: 2190,
      color: 'Pitch Black',
      fit: 'Oversized Boxy',
      fabric: '480 GSM Loopback Heavy Cotton',
      featured: false,
      detailPage: 'sproduct.html',
      image: 'img/Products/p7/07042732800-p.jpg',
      gallery: ['img/Products/p7/07042732800-p.jpg'],
      description:
        'Sculpted double-lined hood and full-length brushed dark-nickel zipper in dense 480 GSM pitch-black loopback cotton. Structured ribbed hem holds a crisp architectural volume.'
    },
    {
      id: 'm-08',
      sku: 'MRS-M08',
      gender: 'men',
      category: 'Outerwear',
      name: 'Valkyrie Matte Leather Blouson',
      price: 3990,
      color: 'Carbon Black',
      fit: 'Sculpted Oversized',
      fabric: 'Matte Grain Vegan Leather · Satin Lined',
      featured: false,
      detailPage: 'sproduct.html',
      image: 'img/Products/p8/06799677800-p.jpg',
      gallery: ['img/Products/p8/06799677800-p.jpg'],
      description:
        'Our flagship cold-weather statement blouson. Crafted in supple matte-grain vegan leather with dropped shoulders, pointed shirt collar, welt pockets, and elasticated cuffs.'
    },

    /* ---- WOMEN'S COLLECTION (8 PIECES) ---- */
    {
      id: 'w-01',
      sku: 'MRS-W01',
      gender: 'women',
      category: 'Tailoring',
      name: 'Wide Architectural Twill Trousers',
      price: 1300,
      color: 'Espresso / Charcoal',
      fit: 'High-Waist Wide',
      fabric: 'Fluid Italian-Weave Suiting Twill',
      featured: true,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp1/EID-0eda9be8b290dabc4ec2d9f0d1f83f37f2876109.jpeg',
      gallery: [
        'img/women-pro/wp1/EID-0eda9be8b290dabc4ec2d9f0d1f83f37f2876109.jpeg',
        'img/women-pro/wp1/EID-5198cc47649c87bea9977121ada04a792cd5c007.jpeg',
        'img/women-pro/wp1/EID-77ce6eb12c1d153ada8ab9b9089f31ecc7f9bcb4.jpeg',
        'img/women-pro/wp1/EID-7cb358a7d6defc554f8f539dfb46bf5f7d43d092.jpeg',
        'img/women-pro/wp1/EID-c2f10598d5ff97972236dea1a8b897283ffced5b.jpeg'
      ],
      description:
        'Loose-fit architectural trousers tailored in dense twill with a high waist, concealed hook-and-bar closure, deep front pleats, and razor-sharp pressed leg creases.'
    },
    {
      id: 'w-02',
      sku: 'MRS-W02',
      gender: 'women',
      category: 'Outerwear',
      name: 'Monochrome Houndstooth Cropped Jacket',
      price: 2490,
      color: 'Chalk / Ink Check',
      fit: 'Structured Boxy',
      fabric: '65% Virgin Wool Blend, 35% Jacquard Weave',
      featured: true,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp2/EID-98e1ba3fbee5f9f52eccc8853dfc7e3cf13c687c.jpeg',
      gallery: ['img/women-pro/wp2/EID-98e1ba3fbee5f9f52eccc8853dfc7e3cf13c687c.jpeg'],
      description:
        'Graphic chalk-and-ink houndstooth woven jacket with a clean spread collar, horn-effect button placket, and tailored cropped hem that frames high-rise denim or suiting.'
    },
    {
      id: 'w-03',
      sku: 'MRS-W03',
      gender: 'women',
      category: 'Tailoring',
      name: 'Noir Oversized Atelier Blazer',
      price: 2690,
      color: 'Onyx Black',
      fit: 'Oversized Editorial',
      fabric: 'Dry-Touch Virgin Wool & Viscose Twill',
      featured: true,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp3/EID-477333f65a0d356d03f0c41ed3a42b8c8da2cbfb.jpeg',
      gallery: ['img/women-pro/wp3/EID-477333f65a0d356d03f0c41ed3a42b8c8da2cbfb.jpeg'],
      description:
        'Sharp squared shoulders meet relaxed street proportions in this onyx single-breasted blazer. Styled effortlessly over washed charcoal wide denim and heavyweight ribbed cotton.'
    },
    {
      id: 'w-04',
      sku: 'MRS-W04',
      gender: 'women',
      category: 'Outerwear',
      name: 'Bouclé Gilt-Button Cropped Jacket',
      price: 2890,
      color: 'Graphite Tweed',
      fit: 'Boxy Tailored',
      fabric: 'Textured Charcoal Bouclé Tweed',
      featured: true,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp4/EID-c3f94d78bc0dfa19ec99fe35b8a77de4ceb1cd2e.jpeg',
      gallery: ['img/women-pro/wp4/EID-c3f94d78bc0dfa19ec99fe35b8a77de4ceb1cd2e.jpeg'],
      description:
        'Collarless graphite bouclé jacket punctuated by brushed gilt dome buttons and four architectural flap pockets. Tactile heritage weaving reimagined for dark minimal wardrobes.'
    },
    {
      id: 'w-05',
      sku: 'MRS-W05',
      gender: 'women',
      category: 'Dresses',
      name: 'Sage Botanical Draped Mini Dress',
      price: 1950,
      color: 'Moss Motif',
      fit: 'Fluid Balloon-Sleeve',
      fabric: '100% Matte Viscose Crepe',
      featured: false,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp5/EID-51f83918bd2726a83964e5206a9b2f738e136227.jpeg',
      gallery: ['img/women-pro/wp5/EID-51f83918bd2726a83964e5206a9b2f738e136227.jpeg'],
      description:
        'Fluid matte crepe mini dress featuring voluminous cuffed sleeves, a soft V-neckline, and a muted botanical sage print that pairs sharply with tall obsidian boots.'
    },
    {
      id: 'w-06',
      sku: 'MRS-W06',
      gender: 'women',
      category: 'Outerwear',
      name: 'Brushed Ochre Plaid Overshirt',
      price: 2290,
      color: 'Sienna / Cream Check',
      fit: 'Longline Oversized',
      fabric: 'Brushed Heavy Flannel Wool Blend',
      featured: false,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp6/EID-1edf1918236a75d271a5ed631635d58120dfdd66.jpeg',
      gallery: ['img/women-pro/wp6/EID-1edf1918236a75d271a5ed631635d58120dfdd66.jpeg'],
      description:
        'Longline brushed wool-blend shacket in warm ochre, bone, and espresso check. Detailed with oversized twin chest flap pockets and curved shirttail hems.'
    },
    {
      id: 'w-07',
      sku: 'MRS-W07',
      gender: 'women',
      category: 'Tailoring',
      name: 'Midnight Satin Cowl & Tuxedo Ensemble',
      price: 3490,
      color: 'Obsidian Silk',
      fit: 'Evening Fluid',
      fabric: 'Liquid Mulberry Satin & Wool Barathea',
      featured: false,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp7/EID-036af9fbec704445a959867f3fef7c9d2fddec25.jpeg',
      gallery: ['img/women-pro/wp7/EID-036af9fbec704445a959867f3fef7c9d2fddec25.jpeg'],
      description:
        'After-hours minimalism: a liquid-draped obsidian satin cowl top anchored by razor-cut wide tuxedo tailoring and satin peak lapels.'
    },
    {
      id: 'w-08',
      sku: 'MRS-W08',
      gender: 'women',
      category: 'Knitwear',
      name: 'Cacao Double-Faced Knit Lounge Set',
      price: 2190,
      color: 'Deep Espresso',
      fit: 'Sculptural Relaxed',
      fabric: 'Double-Faced Interlock Merino Cotton',
      featured: false,
      detailPage: 'wsproduct.html',
      image: 'img/women-pro/wp8/EID-9e5709604965c4ae47b623d6befa8b49b7ca1474.jpeg',
      gallery: ['img/women-pro/wp8/EID-9e5709604965c4ae47b623d6befa8b49b7ca1474.jpeg'],
      description:
        'Elevated off-duty knitwear in rich cacao espresso. Cut from structured double-faced interlock with fluted sleeves, ribbed crew neckline, and matching wide knit trousers.'
    }
  ];

  function formatEGP(amount) {
    return (
      'EGP ' +
      Number(amount || 0).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  global.MARS_CATALOG = {
    products: PRODUCTS,
    formatEGP,
    getById(id) {
      return PRODUCTS.find((p) => p.id === id) || null;
    },
    getByGender(gender) {
      return PRODUCTS.filter((p) => p.gender === gender);
    },
    getFeatured() {
      return PRODUCTS.filter((p) => p.featured);
    },
    getCategories(gender) {
      const list = gender ? PRODUCTS.filter((p) => p.gender === gender) : PRODUCTS;
      const seen = [];
      list.forEach((p) => {
        if (!seen.includes(p.category)) seen.push(p.category);
      });
      return seen;
    },
    getProductUrl(product) {
      return `${product.detailPage}?id=${encodeURIComponent(product.id)}`;
    }
  };
})(window);
