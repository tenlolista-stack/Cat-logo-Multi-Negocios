import {BusinessConfig, BusinessSector, DeliveryZone} from '../types/catalog';

const IMG = {
  polloBrasa: '/src/assets/images/pollo_brasa_jaen_1797601717773.jpg',
  pizzaDelGiuseppe: '/src/assets/images/pizza_del_giuseppe_1797599396494.jpg',
  pizzaHero: '/src/assets/images/hero_pizzeria_jaen_1797599393300.jpg',
  ceviche: '/src/assets/images/ceviche_peruano_fresh_1797601719023.jpg',
  cakeGift: '/src/assets/images/cake_gift_box_1797601718441.jpg',
  balloons: '/src/assets/images/balloon_bouquet_gift_1797627487446.jpg',
  modaHero: '/src/assets/images/hero_vanguardia_store_1797599397744.jpg',
  sneakers: '/src/assets/images/sneakers_urban_white_1797599397421.jpg',
  streetwear: '/src/assets/images/streetwear_hoodie_polo_1797627486792.jpg',
  cosmetics: '/src/assets/images/cosmetics_perfume_set_1797601718464.jpg',
  skincare: '/src/assets/images/skincare_sunscreen_cream_1797627488273.jpg',
  marketHero: '/src/assets/images/hero_jaen_express_1797599393781.jpg',
  drinksPack: '/src/assets/images/grocery_drinks_pack_1797601719160.jpg',
  techEarbuds: '/src/assets/images/tech_earbuds_combo_1797599397407.jpg',
  powerbankCase: '/src/assets/images/smartphone_case_powerbank_1797627489010.jpg',
  hardwareTools: '/src/assets/images/hardware_agro_tools_1797601720317.jpg',
  agroFertilizer: '/src/assets/images/agro_fertilizer_cement_1797627490129.jpg',
  pharmacyBaby: '/src/assets/images/pharmacy_baby_stationery_1797627490465.jpg',
};

/**
 * Sectores de entrega reales de Jaén y envío interprovincial a agencias.
 */
export const JAEN_DELIVERY_ZONES: DeliveryZone[] = [
  {id: 'centro', name: 'Centro / Cercado Jaén', fee: 4.0, eta: '15-25 min'},
  {id: 'morro-solar', name: 'Morro Solar', fee: 5.0, eta: '20-30 min'},
  {id: 'pueblo-libre', name: 'Pueblo Libre / Nuevo Horizonte', fee: 5.0, eta: '20-30 min'},
  {id: 'fila-alta', name: 'Fila Alta', fee: 6.0, eta: '25-35 min'},
  {id: 'magllanal', name: 'Magllanal', fee: 6.0, eta: '25-35 min'},
  {id: 'miraflores', name: 'Miraflores', fee: 6.0, eta: '25-35 min'},
  {id: 'linderos', name: 'Linderos', fee: 7.0, eta: '30-45 min'},
  {
    id: 'agencia',
    name: 'Envío a Agencia - Shalom / Olva / Marvisur',
    fee: 5.0,
    eta: 'Despacho hoy',
    isAgency: true,
  },
];

/**
 * BUSINESS_CONFIG: Los 8 rubros comerciales reales de Jaén, Perú.
 * Cada producto mantiene 100% coherencia entre su título y sus vistas fotográficas.
 */
export const BUSINESS_CONFIG: Record<BusinessSector, BusinessConfig> = {
  gastronomia: {
    id: 'gastronomia',
    shortLabel: 'Gastronomía',
    sectorLabel: 'Pollería, Pizzas & Criollos',
    name: 'Brasas & Leña Jaén',
    subtitle: 'Pollo a la brasa, pizzas artesanales y criollos · Jaén',
    description:
      'Restaurante familiar en el corazón de Jaén especializado en pollo a la brasa al carbón, pizzas en horno de leña y platos criollos frescos del día.',
    coverImage: IMG.polloBrasa,
    logoText: 'BL',
    logoImage: IMG.polloBrasa,
    whatsappPhone: '51976421890',
    prepTimeLabel: 'Entrega Hoy (~25-35 min)',
    modalities: ['Delivery', 'Recojo'],
    address: 'Calle Villanueva Pinillos 412, Centro, Jaén',
    addressReference: 'A media cuadra de la Plaza de Armas de Jaén',
    mapsUrl: 'https://maps.google.com/?q=Calle+Villanueva+Pinillos+412+Jaen+Peru',
    schedule: {
      days: 'Lunes a Domingo',
      hours: '12:00 p. m. - 11:30 p. m.',
      openHour: 12,
      closeHour: 23,
      byDay: [
        {day: 'Lunes a Jueves', hours: '12:00 p. m. - 11:00 p. m.'},
        {day: 'Viernes a Domingo', hours: '12:00 p. m. - 11:30 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    defaultNotePlaceholder: 'Ej. Sin ensalada, papas bien doradas, ají aparte...',
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Ofertas', 'Pollo a la Brasa', 'Pizzas', 'Criollos', 'Bebidas'],
    products: [
      {
        id: 'gas-cuarto-pollo',
        name: '1/4 Pollo a la Brasa + Papas',
        description:
          'Pollo jugoso al carbón acompañado de papas fritas crocantes, ensalada fresca y todas nuestras cremas.',
        price: 22.0,
        originalPrice: 26.0,
        category: 'Pollo a la Brasa',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-15%',
        images: [
          {url: IMG.polloBrasa, objectPosition: '50% 50%', label: 'Plato completo'},
          {url: IMG.polloBrasa, objectPosition: '42% 62%', scale: 1.28, label: 'Detalle presa dorada'},
          {url: IMG.polloBrasa, objectPosition: '82% 68%', scale: 1.32, label: 'Cremas y papas'},
        ],
        variantGroups: [
          {
            id: 'presa',
            title: 'Presa',
            required: true,
            options: [
              {id: 'pecho', label: '1/4 Pecho', priceDelta: 0},
              {id: 'pierna', label: '1/4 Pierna', priceDelta: 0},
            ],
          },
          {
            id: 'cremas',
            title: 'Cremas y guarnición',
            required: true,
            options: [
              {id: 'todas', label: 'Todas las cremas', priceDelta: 0},
              {id: 'sin-aji', label: 'Sin ají', priceDelta: 0},
              {id: 'extra-papas', label: 'Todas las cremas + Extra papas', priceDelta: 5},
            ],
          },
        ],
      },
      {
        id: 'gas-pizza-giuseppe',
        name: 'Pizza Del Giuseppe a la Leña',
        description:
          'Masa artesanal, salsa San Marzano, mozzarella fresca, prosciutto, rúcula y tomates cherry.',
        price: 42.0,
        category: 'Pizzas',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'TOP',
        images: [
          {url: IMG.pizzaDelGiuseppe, objectPosition: '50% 50%', label: 'Vista completa'},
          {url: IMG.pizzaDelGiuseppe, objectPosition: '55% 45%', scale: 1.25, label: 'Detalle ingredientes'},
        ],
        variantGroups: [
          {
            id: 'tamano',
            title: 'Tamaño',
            required: true,
            options: [
              {id: 'mediana', label: 'Mediana (30 cm)', priceDelta: 0},
              {id: 'familiar', label: 'Familiar (40 cm)', priceDelta: 14},
            ],
          },
          {
            id: 'cremas',
            title: 'Cremas',
            required: false,
            multiSelect: true,
            options: [
              {id: 'borde', label: 'Borde relleno de queso', priceDelta: 6},
              {id: 'sin-aji', label: 'Sin ají / aceite de oliva', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'gas-duo-pizzas',
        name: 'Dúo Pizzas Pepperoni & Burrata',
        description:
          'Dos pizzas medianas artesanales: pepperoni americano crocante y burrata fresca con albahaca.',
        price: 68.0,
        originalPrice: 78.0,
        category: 'Pizzas',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'OFERTA',
        images: [
          {url: IMG.pizzaHero, objectPosition: '50% 50%', label: 'Dúo completo'},
          {url: IMG.pizzaHero, objectPosition: '25% 55%', scale: 1.3, label: 'Pepperoni'},
          {url: IMG.pizzaHero, objectPosition: '75% 55%', scale: 1.3, label: 'Burrata'},
        ],
        variantGroups: [
          {
            id: 'tamano',
            title: 'Tamaño del dúo',
            required: true,
            options: [
              {id: 'mediana', label: 'Medianas (x2)', priceDelta: 0},
              {id: 'familiar', label: 'Familiares (x2)', priceDelta: 20},
            ],
          },
        ],
      },
      {
        id: 'gas-ceviche',
        name: 'Ceviche Clásico Norteño',
        description:
          'Pesca fresca del día marinada al momento en limón sutil, camote glaseado y cancha chullpi.',
        price: 34.0,
        category: 'Criollos',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.ceviche, objectPosition: '50% 50%', label: 'Bowl ceviche'},
          {url: IMG.ceviche, objectPosition: '52% 48%', scale: 1.28, label: 'Leche de tigre y cancha'},
        ],
        variantGroups: [
          {
            id: 'picor',
            title: 'Picante / Acompañamiento',
            required: true,
            options: [
              {id: 'sin-aji', label: 'Sin ají (suave)', priceDelta: 0},
              {id: 'clasico', label: 'Todas las cremas / ají limo', priceDelta: 0},
              {id: 'extra-cancha', label: 'Extra cancha y camote', priceDelta: 4},
            ],
          },
        ],
      },
      {
        id: 'gas-bebidas-heladas',
        name: 'Bebidas & Gaseosas Heladas',
        description: 'Gaseosas personales o cerveza helada para acompañar tus brasas.',
        price: 6.0,
        category: 'Bebidas',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.drinksPack, objectPosition: '68% 65%', scale: 1.2, label: 'Bebidas frías'},
        ],
        variantGroups: [
          {
            id: 'formato',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'personal', label: 'Gaseosa 500ml', priceDelta: 0},
              {id: 'litro', label: 'Gaseosa 1.5L', priceDelta: 6},
            ],
          },
        ],
      },
      {
        id: 'gas-torta-postre',
        name: 'Porción Torta Chocolate & Fresa',
        description: 'Bizcocho húmedo de cacao con fresas frescas y ganache artesanal.',
        price: 12.0,
        category: 'Bebidas',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.cakeGift, objectPosition: '15% 82%', scale: 1.45, label: 'Porción de torta'},
        ],
      },
    ],
  },

  pasteleria: {
    id: 'pasteleria',
    shortLabel: 'Pastelería & Regalos',
    sectorLabel: 'Tortas, Boxes & Sorpresas',
    name: 'Dulce Detalle Jaén',
    subtitle: 'Tortas personalizadas, boxes sorpresa y detalles · Jaén',
    description:
      'Pastelería artesanal y tienda de regalos sorpresa en Jaén. Preparamos tortas temáticas personalizadas bajo pedido y contamos con boxes y detalles listos para entrega hoy.',
    coverImage: IMG.cakeGift,
    logoText: 'DD',
    logoImage: IMG.cakeGift,
    whatsappPhone: '51968320145',
    prepTimeLabel: 'Hoy y Bajo Pedido',
    modalities: ['Delivery', 'Recojo'],
    address: 'Calle Mariscal Ureta 620, Jaén',
    addressReference: 'A media cuadra del Parque Héroes del Cenepa',
    mapsUrl: 'https://maps.google.com/?q=Calle+Mariscal+Ureta+620+Jaen+Peru',
    schedule: {
      days: 'Lunes a Domingo',
      hours: '8:30 a. m. - 9:00 p. m.',
      openHour: 8,
      closeHour: 21,
      byDay: [
        {day: 'Lunes a Sábado', hours: '8:30 a. m. - 9:00 p. m.'},
        {day: 'Domingos y Feriados', hours: '9:00 a. m. - 7:00 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    defaultNotePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Tortas Personalizadas', 'Postres en Vitrina', 'Globos & Peluches', 'Boxes Regalo'],
    products: [
      {
        id: 'pas-torta-tematica',
        name: 'Torta Temática Personalizada Celebrate',
        description:
          'Torta de celebración con ganache de chocolate, fresas frescas, topper dorado y texto personalizado.',
        price: 115.0,
        category: 'Tortas Personalizadas',
        availabilityType: 'Bajo Pedido (24h-48h)',
        featured: true,
        featuredBadge: 'A PEDIDO',
        notePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
        images: [
          {url: IMG.cakeGift, objectPosition: '28% 45%', scale: 1.15, label: 'Torta completa'},
          {url: IMG.cakeGift, objectPosition: '26% 28%', scale: 1.4, label: 'Detalle fresas y topper'},
        ],
        variantGroups: [
          {
            id: 'porciones',
            title: 'Porciones',
            required: true,
            options: [
              {id: '10p', label: '10 porciones', priceDelta: 0},
              {id: '20p', label: '20 porciones', priceDelta: 45},
            ],
          },
          {
            id: 'sabor',
            title: 'Sabor de keke / relleno',
            required: true,
            options: [
              {id: 'chocolate', label: 'Chocolate con fudge', priceDelta: 0},
              {id: 'vainilla', label: 'Vainilla con manjar blanco', priceDelta: 0},
              {id: 'redvelvet', label: 'Red Velvet con queso crema', priceDelta: 10},
            ],
          },
          {
            id: 'tematica',
            title: 'Temática',
            required: true,
            options: [
              {id: 'cumple', label: 'Cumpleaños', priceDelta: 0},
              {id: 'aniversario', label: 'Aniversario', priceDelta: 0},
              {id: 'empresarial', label: 'Empresarial', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'pas-porcion-vitrina',
        name: 'Porción Torta Fresa & Chocolate (Vitrina)',
        description:
          'Porción fresca disponible en vitrina lista para entregar hoy mismo en tu domicilio.',
        price: 14.5,
        originalPrice: 17.0,
        category: 'Postres en Vitrina',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'HOY',
        notePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
        images: [
          {url: IMG.cakeGift, objectPosition: '15% 84%', scale: 1.5, label: 'Porción en plato'},
        ],
      },
      {
        id: 'pas-box-flores',
        name: 'Caja Regalo Rosas & Lazo Satén',
        description:
          'Caja rígida crema con arreglo de rosas naturales y eucalipto lista para sorprender.',
        price: 89.0,
        category: 'Boxes Regalo',
        availabilityType: 'Bajo Pedido (24h-48h)',
        notePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
        images: [
          {url: IMG.cakeGift, objectPosition: '75% 58%', scale: 1.28, label: 'Caja y flores'},
          {url: IMG.cakeGift, objectPosition: '82% 40%', scale: 1.55, label: 'Detalle rosas'},
        ],
        variantGroups: [
          {
            id: 'tematica',
            title: 'Temática',
            required: true,
            options: [
              {id: 'cumple', label: 'Cumpleaños', priceDelta: 0},
              {id: 'aniversario', label: 'Aniversario', priceDelta: 0},
              {id: 'empresarial', label: 'Empresarial', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'pas-globo-metalizado',
        name: 'Ramo de Globos Metalizados con Helio',
        description:
          'Bouquet de 5 globos metálicos estrella y esfera inflados con helio y pesa decorativa.',
        price: 38.0,
        category: 'Globos & Peluches',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'HOY',
        isCrossSell: true,
        notePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
        images: [
          {url: IMG.balloons, objectPosition: '24% 25%', scale: 1.32, label: 'Globos metálicos'},
          {url: IMG.balloons, objectPosition: '25% 45%', scale: 1.1, label: 'Ramo con cinta'},
        ],
        variantGroups: [
          {
            id: 'tematica',
            title: 'Motivo del globo',
            required: true,
            options: [
              {id: 'cumple', label: 'Happy Birthday (Rosa / Dorado)', priceDelta: 0},
              {id: 'aniversario', label: 'Aniversario / Te Amo', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'pas-peluche-caja',
        name: 'Osito Peluche + Caja Sorpresa For You',
        description:
          'Tierno peluche beige con lazo de satén acompañado de caja de regalo estampada.',
        price: 65.0,
        originalPrice: 75.0,
        category: 'Globos & Peluches',
        availabilityType: 'Entrega Hoy',
        notePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
        images: [
          {url: IMG.balloons, objectPosition: '40% 72%', scale: 1.35, label: 'Peluche y caja'},
        ],
      },
      {
        id: 'pas-set-regalo-completo',
        name: 'Combo Sorpresa Globos + Peluche + Caja',
        description:
          'El detalle completo: bouquet de globos con helio, osito de peluche y caja de regalo.',
        price: 95.0,
        originalPrice: 112.0,
        category: 'Boxes Regalo',
        availabilityType: 'Entrega Hoy',
        notePlaceholder: 'Dedicatoria para la tarjeta / Texto sobre la torta',
        images: [
          {url: IMG.balloons, objectPosition: '36% 52%', scale: 1.05, label: 'Combo completo'},
          {url: IMG.balloons, objectPosition: '50% 68%', scale: 1.45, label: 'Detalle osito'},
        ],
      },
    ],
  },

  moda: {
    id: 'moda',
    shortLabel: 'Moda & Calzado',
    sectorLabel: 'Ropa, Zapatillas & Accesorios',
    name: 'Vanguardia Store Jaén',
    subtitle: 'Moda urbana, calzado y envíos a todo Jaén y provincias',
    description:
      'Tienda boutique de moda urbana, zapatillas y prendas heavyweight en el centro de Jaén. Envíos el mismo día en la ciudad y despachos por agencia.',
    coverImage: IMG.modaHero,
    logoText: 'VS',
    logoImage: IMG.sneakers,
    whatsappPhone: '51945812304',
    prepTimeLabel: 'Entrega Hoy (Despacho inmediato)',
    modalities: ['Delivery', 'Recojo', 'Envío Agencia'],
    address: 'Calle Orellana 345, Centro, Jaén',
    addressReference: 'A media cuadra del Mercado Central, frente a Galería El Sol',
    mapsUrl: 'https://maps.google.com/?q=Calle+Orellana+345+Jaen+Peru',
    schedule: {
      days: 'Lunes a Sábado',
      hours: '9:30 a. m. - 8:30 p. m.',
      openHour: 9,
      closeHour: 21,
      byDay: [
        {day: 'Lunes a Viernes', hours: '9:30 a. m. - 8:30 p. m.'},
        {day: 'Sábados', hours: '9:30 a. m. - 9:00 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Ofertas', 'Zapatillas', 'Ropa Urbana', 'Accesorios'],
    products: [
      {
        id: 'mod-sneakers-cream',
        name: 'Zapatillas Urban Cream Terracota',
        description:
          'Cuero sintético premium con talón gamuzado terracota, plantilla acolchada y suela antideslizante.',
        price: 169.0,
        originalPrice: 199.0,
        category: 'Zapatillas',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-15%',
        images: [
          {url: IMG.sneakers, objectPosition: '50% 50%', label: 'Vista frontal'},
          {url: IMG.sneakers, objectPosition: '70% 42%', scale: 1.25, label: 'Perfil lateral'},
          {url: IMG.sneakers, objectPosition: '30% 65%', scale: 1.35, label: 'Detalle cuero y suela'},
        ],
        variantGroups: [
          {
            id: 'talla-calzado',
            title: 'Talla de calzado',
            required: true,
            options: [
              {id: '38', label: '38', priceDelta: 0},
              {id: '39', label: '39', priceDelta: 0},
              {id: '40', label: '40', priceDelta: 0},
              {id: '41', label: '41', priceDelta: 0},
              {id: '42', label: '42', priceDelta: 0},
            ],
          },
          {
            id: 'color',
            title: 'Color',
            required: true,
            options: [
              {id: 'crema', label: 'Crema / Terracota', priceDelta: 0},
              {id: 'blanco', label: 'Blanco Clásico', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'mod-hoodie-crema',
        name: 'Hoodie Oversize Crema Heavyweight',
        description:
          'Polera con capucha en algodón franela 360g de tacto suave y caída estructurada.',
        price: 109.0,
        originalPrice: 129.0,
        category: 'Ropa Urbana',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-16%',
        images: [
          {url: IMG.streetwear, objectPosition: '28% 52%', scale: 1.25, label: 'Vista frontal'},
          {url: IMG.streetwear, objectPosition: '22% 30%', scale: 1.45, label: 'Detalle capucha'},
          {url: IMG.streetwear, objectPosition: '25% 65%', scale: 1.4, label: 'Detalle puño y tela'},
        ],
        variantGroups: [
          {
            id: 'talla-ropa',
            title: 'Talla de ropa',
            required: true,
            options: [
              {id: 's', label: 'S', priceDelta: 0},
              {id: 'm', label: 'M', priceDelta: 0},
              {id: 'l', label: 'L', priceDelta: 0},
              {id: 'xl', label: 'XL', priceDelta: 0},
            ],
          },
          {
            id: 'color',
            title: 'Color',
            required: true,
            options: [
              {id: 'crema', label: 'Crema', priceDelta: 0},
              {id: 'negro', label: 'Negro Carbón', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'mod-polo-boxy',
        name: 'Polo Boxy Fit Algodón Pima',
        description:
          'Polo negro mate de cuello rib grueso en algodón peruano 240g resistente al lavado.',
        price: 59.0,
        category: 'Ropa Urbana',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.streetwear, objectPosition: '74% 68%', scale: 1.35, label: 'Vista frontal'},
          {url: IMG.streetwear, objectPosition: '72% 55%', scale: 1.55, label: 'Detalle cuello rib'},
          {url: IMG.streetwear, objectPosition: '50% 50%', label: 'Combinación sugerida'},
        ],
        variantGroups: [
          {
            id: 'talla-ropa',
            title: 'Talla de ropa',
            required: true,
            options: [
              {id: 's', label: 'S', priceDelta: 0},
              {id: 'm', label: 'M', priceDelta: 0},
              {id: 'l', label: 'L', priceDelta: 0},
              {id: 'xl', label: 'XL', priceDelta: 0},
            ],
          },
          {
            id: 'color',
            title: 'Color',
            required: true,
            options: [
              {id: 'negro', label: 'Negro Mate', priceDelta: 0},
              {id: 'blanco', label: 'Blanco Hueso', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'mod-gorra-twill',
        name: 'Gorra Baseball Twill Beige',
        description:
          'Visera curva en tela twill respirable con ajuste posterior regulable.',
        price: 39.0,
        category: 'Accesorios',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.streetwear, objectPosition: '72% 28%', scale: 1.48, label: 'Vista frontal'},
          {url: IMG.streetwear, objectPosition: '68% 30%', scale: 1.65, label: 'Detalle costuras'},
          {url: IMG.modaHero, objectPosition: '82% 20%', scale: 1.35, label: 'Exhibición tienda'},
        ],
        variantGroups: [
          {
            id: 'color',
            title: 'Color',
            required: true,
            options: [
              {id: 'beige', label: 'Beige Arena', priceDelta: 0},
              {id: 'negro', label: 'Negro', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'mod-pack-completo',
        name: 'Outfit Urbano Completo (3 Piezas)',
        description:
          'Incluye Hoodie Crema, Polo Boxy Negro y Gorra Twill Beige con descuento por pack.',
        price: 185.0,
        originalPrice: 207.0,
        category: 'Ropa Urbana',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'PACK',
        images: [
          {url: IMG.streetwear, objectPosition: '50% 50%', label: 'Pack completo'},
          {url: IMG.streetwear, objectPosition: '28% 50%', scale: 1.25, label: 'Hoodie'},
          {url: IMG.streetwear, objectPosition: '72% 65%', scale: 1.25, label: 'Polo y gorra'},
        ],
        variantGroups: [
          {
            id: 'talla-ropa',
            title: 'Talla de ropa',
            required: true,
            options: [
              {id: 's', label: 'S', priceDelta: 0},
              {id: 'm', label: 'M', priceDelta: 0},
              {id: 'l', label: 'L', priceDelta: 0},
              {id: 'xl', label: 'XL', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'mod-exhibicion-boutique',
        name: 'Cápsula Zapatillas + Polos Boutique',
        description:
          'Selección de colección de temporada con tallas limitadas en tienda física Jaén.',
        price: 149.0,
        category: 'Zapatillas',
        availabilityType: 'Bajo Pedido (24h-48h)',
        images: [
          {url: IMG.modaHero, objectPosition: '50% 50%', label: 'Colección tienda'},
          {url: IMG.modaHero, objectPosition: '42% 72%', scale: 1.3, label: 'Perfil calzado'},
          {url: IMG.modaHero, objectPosition: '68% 52%', scale: 1.3, label: 'Detalle prendas'},
        ],
        variantGroups: [
          {
            id: 'talla-calzado',
            title: 'Talla',
            required: true,
            options: [
              {id: '39', label: '39', priceDelta: 0},
              {id: '40', label: '40', priceDelta: 0},
              {id: '41', label: '41', priceDelta: 0},
              {id: '42', label: '42', priceDelta: 0},
            ],
          },
        ],
      },
    ],
  },

  cosmeticos: {
    id: 'cosmeticos',
    shortLabel: 'Cosméticos',
    sectorLabel: 'Perfumes, Skincare & Maquillaje',
    name: 'Essenza Beauty Jaén',
    subtitle: 'Perfumería original, cuidado facial y maquillaje · Jaén',
    description:
      'Boutique especializada en fragancias importadas, skincare dermatológico y maquillaje en el centro de Jaén con envoltura de regalo opcional.',
    coverImage: IMG.cosmetics,
    logoText: 'EB',
    logoImage: IMG.cosmetics,
    whatsappPhone: '51954883210',
    prepTimeLabel: 'Entrega Hoy (~30 min)',
    modalities: ['Delivery', 'Recojo', 'Envío Agencia'],
    supportsGiftWrap: true,
    address: 'Jr. Bolívar 518, Jaén',
    addressReference: 'A media cuadra de la Plaza de Armas, frente a Caja Piura',
    mapsUrl: 'https://maps.google.com/?q=Jiron+Bolivar+518+Jaen+Peru',
    schedule: {
      days: 'Lunes a Sábado',
      hours: '9:00 a. m. - 8:30 p. m.',
      openHour: 9,
      closeHour: 21,
      byDay: [
        {day: 'Lunes a Viernes', hours: '9:00 a. m. - 8:30 p. m.'},
        {day: 'Sábados', hours: '9:30 a. m. - 8:00 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Ofertas', 'Perfumería', 'Skincare', 'Maquillaje'],
    products: [
      {
        id: 'cos-perfume-aurore',
        name: "Eau de Parfum Jardin d'Été Aurore",
        description:
          'Fragancia femenina de larga fijación con notas florales blancas, vainilla y ámbar.',
        price: 118.0,
        originalPrice: 138.0,
        category: 'Perfumería',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-14%',
        supportsGiftWrap: true,
        images: [
          {url: IMG.cosmetics, objectPosition: '28% 55%', scale: 1.32, label: 'Frasco perfume'},
          {url: IMG.cosmetics, objectPosition: '50% 50%', label: 'Presentación boutique'},
        ],
        variantGroups: [
          {
            id: 'presentacion',
            title: 'Presentación',
            required: true,
            options: [
              {id: '50ml', label: '50 ml', priceDelta: 0},
              {id: '100ml', label: '100 ml', priceDelta: 45},
            ],
          },
          {
            id: 'aroma',
            title: 'Aroma',
            required: true,
            options: [
              {id: 'dulce', label: 'Dulce Floral', priceDelta: 0},
              {id: 'citrico', label: 'Cítrico Fresco', priceDelta: 0},
              {id: 'amaderado', label: 'Amaderado Intenso', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'cos-lip-gloss',
        name: 'Lip Gloss Velvet Mate Dusty Rose',
        description:
          'Labial líquido aterciopelado con vitamina E, cobertura uniforme sin resecar.',
        price: 34.0,
        category: 'Maquillaje',
        availabilityType: 'Entrega Hoy',
        supportsGiftWrap: true,
        isCrossSell: true,
        images: [
          {url: IMG.cosmetics, objectPosition: '50% 52%', scale: 1.45, label: 'Labial velvet'},
        ],
        variantGroups: [
          {
            id: 'tono',
            title: 'Tono',
            required: true,
            options: [
              {id: 'natural', label: 'Tono Natural (Dusty Rose)', priceDelta: 0},
              {id: 'medio', label: 'Tono Medio (Caramel)', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'cos-serum-hialuronico',
        name: 'Sérum Hydration Boost Ácido Hialurónico',
        description:
          'Sérum concentrado hidratante efecto relleno para todo tipo de piel, uso diario.',
        price: 58.0,
        category: 'Skincare',
        availabilityType: 'Entrega Hoy',
        supportsGiftWrap: true,
        images: [
          {url: IMG.cosmetics, objectPosition: '74% 55%', scale: 1.38, label: 'Gotero 30ml'},
        ],
      },
      {
        id: 'cos-set-trio-lujo',
        name: 'Set Beauty x3 (Perfume + Gloss + Sérum)',
        description:
          'Trío completo de cuidado y fragancia listo para regalar en estuche de presentación.',
        price: 179.0,
        originalPrice: 210.0,
        category: 'Perfumería',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'SET x3',
        supportsGiftWrap: true,
        images: [
          {url: IMG.cosmetics, objectPosition: '50% 50%', label: 'Set x3 completo'},
          {url: IMG.cosmetics, objectPosition: '28% 55%', scale: 1.3, label: 'Perfume 50ml'},
          {url: IMG.cosmetics, objectPosition: '72% 55%', scale: 1.3, label: 'Sérum y gloss'},
        ],
        variantGroups: [
          {
            id: 'presentacion',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'set3', label: 'Set x3 Completo', priceDelta: 0},
              {id: 'set-grande', label: 'Set x3 + Perfume 100ml', priceDelta: 40},
            ],
          },
        ],
      },
      {
        id: 'cos-rutina-vitamina-c',
        name: 'Rutina Luminosidad (Crema + Vitamina C + SPF50)',
        description:
          'Combo completo para el sol de Jaén: crema hidratante, sérum Vitamina C y bloqueador toque seco.',
        price: 129.0,
        originalPrice: 149.0,
        category: 'Skincare',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-13%',
        supportsGiftWrap: true,
        images: [
          {url: IMG.skincare, objectPosition: '50% 50%', label: 'Trío skincare'},
          {url: IMG.skincare, objectPosition: '64% 48%', scale: 1.38, label: 'Protector SPF50'},
        ],
        variantGroups: [
          {
            id: 'tono',
            title: 'Acabado del bloqueador',
            required: true,
            options: [
              {id: 'natural', label: 'Sin color (Incoloro)', priceDelta: 0},
              {id: 'medio', label: 'Tono Natural / Medio', priceDelta: 5},
            ],
          },
        ],
      },
      {
        id: 'cos-bloqueador-spf50',
        name: 'Bloqueador Facial Matte SPF 50 (75ml)',
        description: 'Protección UVA/UVB sin sensación grasosa ni rastro blanco.',
        price: 49.0,
        category: 'Skincare',
        availabilityType: 'Entrega Hoy',
        supportsGiftWrap: true,
        isCrossSell: true,
        images: [
          {url: IMG.skincare, objectPosition: '64% 48%', scale: 1.45, label: 'Envase 75ml'},
        ],
      },
    ],
  },

  minimarket: {
    id: 'minimarket',
    shortLabel: 'Market & Licorería',
    sectorLabel: 'Abarrotes, Bebidas & Licores',
    name: 'Jaén Market 24/7',
    subtitle: 'Bebidas heladas, abarrotes y combos de previa en 25 min',
    description:
      'Minimarket y licorería con atención continua las 24 horas en Morro Solar, Jaén. Cervezas heladas a 2°C, abarrotes esenciales y delivery nocturno.',
    coverImage: IMG.drinksPack,
    logoText: 'JM',
    logoImage: IMG.marketHero,
    whatsappPhone: '51982104556',
    prepTimeLabel: 'Entrega Hoy (~20-25 min)',
    modalities: ['Delivery', 'Recojo', 'Envío Agencia'],
    address: 'Av. Pakamuros 1150, Morro Solar, Jaén',
    addressReference: 'A 2 cuadras del Óvalo Pakamuros, frente al grifo',
    mapsUrl: 'https://maps.google.com/?q=Avenida+Pakamuros+1150+Jaen+Peru',
    schedule: {
      days: 'Todos los días (24/7)',
      hours: 'Atención continua las 24 horas',
      openHour: 0,
      closeHour: 24,
      byDay: [
        {day: 'Lunes a Domingo', hours: 'Abierto las 24 horas'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Combos Previas', 'Bebidas & Cervezas', 'Abarrotes', 'Hielo & Snacks'],
    products: [
      {
        id: 'mkt-cervezas-heladas',
        name: 'Cerveza Artesanal / Rubia Helada',
        description:
          'Conservada a temperatura ideal con hielo lista para disfrutar en casa o reunión.',
        price: 8.0,
        category: 'Bebidas & Cervezas',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'HELADA',
        images: [
          {url: IMG.drinksPack, objectPosition: '36% 72%', scale: 1.25, label: 'Botellas en hielo'},
          {url: IMG.drinksPack, objectPosition: '50% 60%', label: 'Presentación counter'},
        ],
        variantGroups: [
          {
            id: 'formato',
            title: 'Formato de compra',
            required: true,
            options: [
              {id: 'unidad', label: 'Unidad', priceDelta: 0},
              {id: 'pack6', label: 'Pack x6', priceDelta: 36},
              {id: 'caja12', label: 'Caja x12', priceDelta: 70},
            ],
          },
        ],
      },
      {
        id: 'mkt-combo-previa',
        name: 'Combo Previa Helada (Cervezas + Snacks)',
        description:
          'Incluye Pack x6 cervezas heladas + 2 bolsas de snacks grandes + bolsa de hielo.',
        price: 58.0,
        originalPrice: 68.0,
        category: 'Combos Previas',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-15%',
        images: [
          {url: IMG.drinksPack, objectPosition: '50% 50%', label: 'Combo completo'},
        ],
        variantGroups: [
          {
            id: 'formato',
            title: 'Formato',
            required: true,
            options: [
              {id: 'pack6', label: 'Pack x6 + 2 Snacks', priceDelta: 0},
              {id: 'caja12', label: 'Caja x12 + 3 Snacks', priceDelta: 36},
            ],
          },
        ],
      },
      {
        id: 'mkt-gaseosas-latas',
        name: 'Gaseosas & Aguas Heladas',
        description: 'Coca-Cola, Sprite, Fanta o agua mineral gasificada bien fría.',
        price: 4.5,
        category: 'Bebidas & Cervezas',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.drinksPack, objectPosition: '76% 74%', scale: 1.4, label: 'Latas y botellas frías'},
        ],
        variantGroups: [
          {
            id: 'formato',
            title: 'Formato de compra',
            required: true,
            options: [
              {id: 'unidad', label: 'Unidad 355ml', priceDelta: 0},
              {id: 'pack6', label: 'Pack x6', priceDelta: 20},
            ],
          },
        ],
      },
      {
        id: 'mkt-snacks-piqueos',
        name: 'Piqueos & Papas Importadas',
        description: 'Kettle Chips, Doritos o Pringles crujientes para compartir.',
        price: 9.5,
        category: 'Hielo & Snacks',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.drinksPack, objectPosition: '36% 32%', scale: 1.45, label: 'Snacks crujientes'},
        ],
      },
      {
        id: 'mkt-hielo-3kg',
        name: 'Bolsa de Hielo en Cubos 3kg',
        description: 'Hielo purificado cristalino para enfriar tus bebidas.',
        price: 6.5,
        category: 'Hielo & Snacks',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.drinksPack, objectPosition: '56% 85%', scale: 1.55, label: 'Cubos de hielo'},
        ],
      },
      {
        id: 'mkt-abarrotes-despensa',
        name: 'Canasta Despensa & Abarrotes 5kg',
        description: 'Selección de productos esenciales de despensa, snacks y bebidas del hogar.',
        price: 36.0,
        category: 'Abarrotes',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.marketHero, objectPosition: '68% 58%', scale: 1.25, label: 'Estante abarrotes'},
        ],
        variantGroups: [
          {
            id: 'formato',
            title: 'Formato',
            required: true,
            options: [
              {id: 'bolsa1', label: 'Pack Básico (1kg)', priceDelta: 0},
              {id: 'bolsa5', label: 'Bolsa Familiar 5kg', priceDelta: 24},
            ],
          },
        ],
      },
    ],
  },

  tech: {
    id: 'tech',
    shortLabel: 'Tech & Celulares',
    sectorLabel: 'Accesorios, Audio & Gadgets',
    name: 'Pakamuros Tech Jaén',
    subtitle: 'Audífonos TWS, cargadores rápidos y fundas con garantía',
    description:
      'Tienda especializada en audio Bluetooth, carga rápida certificada y accesorios de protección para celulares en Jaén con garantía directa en tienda.',
    coverImage: IMG.techEarbuds,
    logoText: 'PT',
    logoImage: IMG.techEarbuds,
    whatsappPhone: '51951774029',
    prepTimeLabel: 'Entrega Hoy (~25 min)',
    modalities: ['Delivery', 'Recojo', 'Envío Agencia'],
    address: 'Av. Pakamuros 890, Jaén',
    addressReference: 'A media cuadra de la Plaza Señor de Huamantanga',
    mapsUrl: 'https://maps.google.com/?q=Avenida+Pakamuros+890+Jaen+Peru',
    schedule: {
      days: 'Lunes a Sábado',
      hours: '8:30 a. m. - 8:30 p. m.',
      openHour: 8,
      closeHour: 21,
      byDay: [
        {day: 'Lunes a Sábado', hours: '8:30 a. m. - 8:30 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Ofertas', 'Audio TWS', 'Carga Rápida', 'Protección Celular'],
    products: [
      {
        id: 'tec-earbuds-cargador',
        name: 'Audífonos TWS Pro + Cargador 20W',
        description:
          'Audio inalámbrico Bluetooth 5.3 con estuche de carga y adaptador rápido USB-C.',
        price: 89.0,
        originalPrice: 109.0,
        category: 'Audio TWS',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-18%',
        images: [
          {url: IMG.techEarbuds, objectPosition: '50% 50%', label: 'Combo audio y carga'},
          {url: IMG.techEarbuds, objectPosition: '36% 52%', scale: 1.35, label: 'Audífonos TWS'},
        ],
        variantGroups: [
          {
            id: 'conector',
            title: 'Conector / Modelo',
            required: true,
            options: [
              {id: 'usbc', label: 'USB-C', priceDelta: 0},
              {id: 'lightning', label: 'Lightning iPhone', priceDelta: 6},
              {id: 'universal', label: 'Universal', priceDelta: 0},
            ],
          },
          {
            id: 'garantia',
            title: 'Garantía incluida',
            required: true,
            options: [
              {id: '3m', label: 'Garantía 3 meses', priceDelta: 0},
              {id: '6m', label: 'Garantía extendida 6 meses', priceDelta: 12},
            ],
          },
        ],
      },
      {
        id: 'tec-powerbank-slim',
        name: 'Power Bank Slim 10,000mAh Carga Rápida',
        description:
          'Batería portátil compacta con doble salida USB-A y USB-C para viajes y cortes de luz.',
        price: 79.0,
        category: 'Carga Rápida',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'TOP',
        images: [
          {url: IMG.powerbankCase, objectPosition: '34% 58%', scale: 1.32, label: 'Power bank slim'},
          {url: IMG.powerbankCase, objectPosition: '50% 50%', label: 'Vista escritorio'},
        ],
        variantGroups: [
          {
            id: 'conector',
            title: 'Cable incluido',
            required: true,
            options: [
              {id: 'usbc', label: 'USB-C', priceDelta: 0},
              {id: 'lightning', label: 'Lightning iPhone', priceDelta: 5},
            ],
          },
          {
            id: 'garantia',
            title: 'Garantía incluida',
            required: true,
            options: [
              {id: '3m', label: '3 meses', priceDelta: 0},
              {id: '6m', label: '6 meses', priceDelta: 10},
            ],
          },
        ],
      },
      {
        id: 'tec-cables-trenzados',
        name: 'Cable Trenzado Nylon Carga Rápida 60W',
        description: 'Cable reforzado de alta resistencia con puntas de aluminio.',
        price: 24.0,
        category: 'Carga Rápida',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.powerbankCase, objectPosition: '68% 38%', scale: 1.38, label: 'Cables trenzados'},
        ],
        variantGroups: [
          {
            id: 'conector',
            title: 'Tipo de conector',
            required: true,
            options: [
              {id: 'usbc', label: 'USB-C a USB-C', priceDelta: 0},
              {id: 'lightning', label: 'Lightning iPhone', priceDelta: 4},
              {id: 'universal', label: 'Universal 3 en 1', priceDelta: 6},
            ],
          },
        ],
      },
      {
        id: 'tec-funda-antishock',
        name: 'Funda Transparente Anti-Shock MagSafe',
        description: 'Esquinas reforzadas antigolpes con anillo protector de cámaras.',
        price: 29.0,
        category: 'Protección Celular',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.powerbankCase, objectPosition: '58% 66%', scale: 1.45, label: 'Funda cristal'},
        ],
        variantGroups: [
          {
            id: 'conector',
            title: 'Compatibilidad',
            required: true,
            options: [
              {id: 'iphone', label: 'iPhone (Serie 12-16)', priceDelta: 0},
              {id: 'samsung', label: 'Samsung / Xiaomi', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'tec-cubo-20w',
        name: 'Cubo Cargador Rápido 20W PD',
        description: 'Carga del 0% al 50% en 30 minutos con protección contra sobrecarga.',
        price: 38.0,
        category: 'Carga Rápida',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.techEarbuds, objectPosition: '74% 58%', scale: 1.45, label: 'Cubo 20W'},
        ],
        variantGroups: [
          {
            id: 'garantia',
            title: 'Garantía',
            required: true,
            options: [
              {id: '3m', label: '3 meses', priceDelta: 0},
              {id: '6m', label: '6 meses', priceDelta: 8},
            ],
          },
        ],
      },
      {
        id: 'tec-combo-estuche',
        name: 'Kit Viajero (Power Bank + Funda + 2 Cables)',
        description: 'Paquete completo de autonomía y protección para tu smartphone.',
        price: 119.0,
        originalPrice: 138.0,
        category: 'Protección Celular',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.powerbankCase, objectPosition: '50% 50%', label: 'Kit completo'},
        ],
        variantGroups: [
          {
            id: 'garantia',
            title: 'Garantía incluida',
            required: true,
            options: [
              {id: '3m', label: '3 meses', priceDelta: 0},
              {id: '6m', label: '6 meses', priceDelta: 15},
            ],
          },
        ],
      },
    ],
  },

  ferreagro: {
    id: 'ferreagro',
    shortLabel: 'Ferretería & Agro',
    sectorLabel: 'Construcción, Herramientas & Campo',
    name: 'FerreAgro El Sol Jaén',
    subtitle: 'Insumos agrícolas, ferretería y despacho a obra o fundo',
    description:
      'Abastecimiento para agricultura (café, arroz, cacao) y ferretería industrial en Jaén. Emitimos Factura con RUC y despachamos en motofurgón o recojo directo en almacén.',
    coverImage: IMG.agroFertilizer,
    logoText: 'FE',
    logoImage: IMG.hardwareTools,
    whatsappPhone: '51942608911',
    prepTimeLabel: 'Recojo en almacén / Motofurgón',
    modalities: ['Delivery', 'Recojo', 'Envío Agencia'],
    pickupLabel: 'Recojo en almacén (Gratis - S/ 0.00)',
    b2bHighlight: true,
    address: 'Av. Pakamuros 1420 (Salida a Chamaya), Jaén',
    addressReference: 'Almacén principal a 100m del desvío a Fila Alta',
    mapsUrl: 'https://maps.google.com/?q=Avenida+Pakamuros+1420+Jaen+Peru',
    schedule: {
      days: 'Lunes a Sábado',
      hours: '7:30 a. m. - 6:30 p. m.',
      openHour: 7,
      closeHour: 19,
      byDay: [
        {day: 'Lunes a Viernes', hours: '7:30 a. m. - 6:30 p. m.'},
        {day: 'Sábados', hours: '7:30 a. m. - 4:00 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Ofertas', 'Fertilizantes & Campo', 'Herramientas', 'Construcción'],
    products: [
      {
        id: 'fer-abono-saco',
        name: 'Fertilizante NPK 20-20-20 Agri-Grow',
        description:
          'Fertilizante balanceado de rápida asimilación para cafetales, arroz y cacao en Jaén.',
        price: 138.0,
        originalPrice: 152.0,
        category: 'Fertilizantes & Campo',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'CAMPO',
        images: [
          {url: IMG.agroFertilizer, objectPosition: '32% 50%', scale: 1.25, label: 'Saco sellado'},
          {url: IMG.agroFertilizer, objectPosition: '50% 50%', label: 'Almacén Jaén'},
        ],
        variantGroups: [
          {
            id: 'medida',
            title: 'Medida / Presentación',
            required: true,
            options: [
              {id: 'saco', label: 'Saco 25kg / 50kg', priceDelta: 0},
              {id: '5sacos', label: 'Lote x5 Sacos (Envío motofurgón)', priceDelta: 530},
            ],
          },
        ],
      },
      {
        id: 'fer-foliar-litro',
        name: 'Nutriente Foliar Líquido Green-Leaf',
        description:
          'Bioestimulante foliar para floración y llenado de grano. Alta solubilidad.',
        price: 42.0,
        category: 'Fertilizantes & Campo',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.agroFertilizer, objectPosition: '54% 56%', scale: 1.48, label: 'Envase 1 Litro'},
        ],
        variantGroups: [
          {
            id: 'medida',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'litro', label: 'Botella 1 Litro', priceDelta: 0},
              {id: 'galon', label: 'Galón 4 Litros', priceDelta: 108},
              {id: 'caja', label: 'Caja x12 Litros', priceDelta: 410},
            ],
          },
        ],
      },
      {
        id: 'fer-taladro-20v',
        name: 'Taladro Inalámbrico 20V Profesional',
        description:
          'Taladro atornillador compacto con batería de litio 20V, ideal para obra y carpintería.',
        price: 245.0,
        originalPrice: 280.0,
        category: 'Herramientas',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-12%',
        images: [
          {url: IMG.hardwareTools, objectPosition: '20% 55%', scale: 1.38, label: 'Taladro 20V'},
        ],
        variantGroups: [
          {
            id: 'medida',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'unidad', label: 'Unidad + 1 batería', priceDelta: 0},
              {id: 'caja', label: 'Caja completa + 2 baterías', priceDelta: 75},
            ],
          },
        ],
      },
      {
        id: 'fer-kit-destornilladores',
        name: 'Estuche Juego de Herramientas x38',
        description:
          'Caja organizadora con alicates de precisión, puntas magnéticas y desarmadores.',
        price: 68.0,
        category: 'Herramientas',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.hardwareTools, objectPosition: '50% 56%', scale: 1.32, label: 'Estuche x38'},
        ],
      },
      {
        id: 'fer-fumigadora-2l',
        name: 'Pulverizador Manual Presión 2 Litros',
        description: 'Boquilla de bronce regulable resistente a agroquímicos.',
        price: 38.0,
        category: 'Fertilizantes & Campo',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.hardwareTools, objectPosition: '80% 54%', scale: 1.35, label: 'Pulverizador 2L'},
        ],
      },
      {
        id: 'fer-plancha-guantes',
        name: 'Plancha de Acero + Guantes de Obra',
        description: 'Plancha frotacho de acero templado con mango ergonómico y guantes reforzados.',
        price: 34.0,
        category: 'Construcción',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.agroFertilizer, objectPosition: '76% 64%', scale: 1.42, label: 'Plancha y guantes'},
        ],
      },
    ],
  },

  botica: {
    id: 'botica',
    shortLabel: 'Botica & Librería',
    sectorLabel: 'Cuidado Personal, Bebé & Útiles',
    name: 'Botica & Bazar San Martín',
    subtitle: 'Vitaminas, cuidado infantil, dermatología y librería · Jaén',
    description:
      'Atención rápida en cuidado personal, línea bebé, suplementos vitamínicos y útiles escolares o de oficina en Jr. San Martín, Jaén.',
    headerNotice:
      'Productos de cuidado personal, vitaminas, bebé y librería. Para medicamentos con receta consultar directamente por WhatsApp.',
    coverImage: IMG.pharmacyBaby,
    logoText: 'BM',
    logoImage: IMG.pharmacyBaby,
    whatsappPhone: '51961230840',
    prepTimeLabel: 'Entrega Hoy (~20 min)',
    modalities: ['Delivery', 'Recojo'],
    address: 'Jr. San Martín 1210, Jaén',
    addressReference: 'A una cuadra de EsSalud / frente al Colegio San Martín',
    mapsUrl: 'https://maps.google.com/?q=Jiron+San+Martin+1210+Jaen+Peru',
    schedule: {
      days: 'Lunes a Domingo',
      hours: '7:30 a. m. - 10:00 p. m.',
      openHour: 7,
      closeHour: 22,
      byDay: [
        {day: 'Lunes a Sábado', hours: '7:30 a. m. - 10:00 p. m.'},
        {day: 'Domingos', hours: '8:00 a. m. - 8:00 p. m.'},
      ],
    },
    isOpenOverride: true,
    paymentMethods: ['Yape', 'Plin', 'Efectivo', 'Transferencia'],
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
    },
    categories: ['Ofertas', 'Bebé & Mamá', 'Vitaminas & Piel', 'Librería & Bazar'],
    products: [
      {
        id: 'bot-toallitas-bebe',
        name: 'Toallitas Húmedas Natural Care',
        description: 'Toallitas suaves con algodón natural sin fragancia ni alcohol para piel sensible.',
        price: 16.5,
        originalPrice: 19.5,
        category: 'Bebé & Mamá',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: '-15%',
        images: [
          {url: IMG.pharmacyBaby, objectPosition: '54% 64%', scale: 1.38, label: 'Paquete sellado'},
        ],
        variantGroups: [
          {
            id: 'presentacion',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'u70', label: 'Paquete x70 unidades', priceDelta: 0},
              {id: 'pack3', label: 'Paquete x3 (210 unidades)', priceDelta: 29},
            ],
          },
        ],
      },
      {
        id: 'bot-locion-bebe',
        name: 'Loción Hidratante Bebé Manzanilla 200ml',
        description: 'Fórmula hipoalergénica con extracto de manzanilla y karité para uso diario.',
        price: 26.0,
        category: 'Bebé & Mamá',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.pharmacyBaby, objectPosition: '73% 62%', scale: 1.48, label: 'Frasco 200ml'},
        ],
      },
      {
        id: 'bot-multivitaminas',
        name: 'Gomitas Multivitamínicas Familiares x60',
        description: 'Suplemento nutricional sabor frutos rojos con Vitaminas A, C, D3 y Zinc.',
        price: 44.0,
        originalPrice: 52.0,
        category: 'Vitaminas & Piel',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'OFERTA',
        images: [
          {url: IMG.pharmacyBaby, objectPosition: '85% 64%', scale: 1.5, label: 'Frasco x60 gomitas'},
        ],
        variantGroups: [
          {
            id: 'presentacion',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'p30', label: 'Paquete x30 gomitas', priceDelta: -16},
              {id: 'c60', label: 'Frasco x60 gomitas', priceDelta: 0},
              {id: 'c100', label: 'Caja x100 unidades', priceDelta: 26},
            ],
          },
        ],
      },
      {
        id: 'bot-cuadernos-lapiceros',
        name: 'Pack Cuadernos Anillados + Lapiceros',
        description: 'Dos cuadernos tapa dura pastel de 100 hojas + set de lapiceros tinta gel.',
        price: 28.0,
        category: 'Librería & Bazar',
        availabilityType: 'Entrega Hoy',
        featured: true,
        featuredBadge: 'ÚTILES',
        images: [
          {url: IMG.pharmacyBaby, objectPosition: '24% 58%', scale: 1.32, label: 'Cuadernos y lapiceros'},
        ],
        variantGroups: [
          {
            id: 'presentacion',
            title: 'Presentación',
            required: true,
            options: [
              {id: 'unidad', label: 'Unidad (1 cuaderno + lapicero)', priceDelta: -12},
              {id: 'pack', label: 'Dúo + 2 lapiceros', priceDelta: 0},
            ],
          },
        ],
      },
      {
        id: 'bot-bloqueador-spf',
        name: 'Protector Solar Dermatológico SPF 50',
        description: 'Cuidado diario facial resistente al sudor para el clima soleado de Jaén.',
        price: 54.0,
        category: 'Vitaminas & Piel',
        availabilityType: 'Entrega Hoy',
        isCrossSell: true,
        images: [
          {url: IMG.skincare, objectPosition: '64% 48%', scale: 1.45, label: 'Tubo 75ml'},
        ],
      },
      {
        id: 'bot-combo-bebe-lib',
        name: 'Pack Cuidado Bebé & Control Pediátrico',
        description:
          'Incluye libreta de control anillada, loción hidratante 200ml y toallitas Natural Care.',
        price: 59.0,
        originalPrice: 68.0,
        category: 'Bebé & Mamá',
        availabilityType: 'Entrega Hoy',
        images: [
          {url: IMG.pharmacyBaby, objectPosition: '50% 52%', label: 'Set completo'},
        ],
      },
    ],
  },
};
