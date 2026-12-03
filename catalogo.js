/* =========================================================
   CATÁLOGO DE GAMÉ
   Todo lo que aparece en el catálogo sale de este archivo.

   MARCAS
     id, nombre y logo (ruta de la imagen, opcional). Con más de una
     marca aparece el filtro por marca. Enlace directo: tusitio.com/#marca-<id>

   PRODUCTO
     id           solo minúsculas, números y guiones; no se repite
                  (también es el enlace directo: tusitio.com/#p-<id>)
     marca        uno de los id de "marcas"
     categoria    uno de los id de "categorias"
     modelo       nombre del modelo, como aparece en la tarjeta
     subtitulo    opcional; frase corta bajo el nombre
     detalles     opcional; pares ["Etiqueta", "Valor"] comunes a todas
                  las variantes (se muestran en "Resumen rápido")
     secciones    opcional; bloques de texto con título, como en Thule:
                  { titulo: "...", texto: "..." }  (línea en blanco = párrafo)

   VARIANTE (una por cada versión y color)
     version      opcional; por ejemplo "28 L" o "40 L"
     modelo       opcional; nombre completo de esa versión ("Thule Aion 28L")
     subtitulo    opcional; reemplaza el del producto en esa versión
     color        nombre del color
     muestra      opcional; color del circulito, ej. "#2b2b2b"
     sku          opcional; código del producto
     precio       en colones, sin símbolo ni puntos: 45900
                  null = "Precio a consultar"
     descuento    opcional; porcentaje de descuento, ej. 10
     existencias  unidades disponibles. 0 = AGOTADO (se puede ver,
                  pero solo se puede consultar reposición).
                  null = "Disponibilidad por confirmar"
     fotos        rutas de las fotos (o videos .mp4) de ese color;
                  la primera es la principal
     detalles     datos de esa versión (peso, volumen, medidas...)

   Orden automático: disponibles, luego por confirmar, luego agotados.
   ========================================================= */
window.GAME_CATALOGO = {

  marcas: [
    { "id": "thule", "nombre": "Thule", "logo": "marca/thule.webp" },
    { "id": "yukon", "nombre": "Yukon Outfitters", "logo": "marca/yukon.webp" },
    { "id": "kop", "nombre": "KOP", "logo": "marca/kop.webp" },
    { "id": "pioneer", "nombre": "Pioneer", "logo": "" },
    { "id": "focal", "nombre": "Focal", "logo": "" }
  ],

  categorias: [
    { "id": "mochilas", "nombre": "Mochilas" },
    { "id": "bolsos", "nombre": "Bolsos" },
    { "id": "organizadores", "nombre": "Organizadores" },
    { "id": "vasos", "nombre": "Vasos y botellas" },
    { "id": "hieleras", "nombre": "Hieleras" },
    { "id": "sillas", "nombre": "Sillas" },
    { "id": "camping", "nombre": "Camping" },
    { "id": "parrillas", "nombre": "Cocina y parrillas" },
    { "id": "cajas", "nombre": "Cajas tácticas" },
    { "id": "overland", "nombre": "Techo y vehículo" },
    { "id": "proteccion", "nombre": "Protección solar" },
    { "id": "accesorios", "nombre": "Accesorios" },
    { "id": "parlantes", "nombre": "Parlantes" }
  ],

  productos: [

    // ---------- Thule EnRoute 12L ----------
    {
      "id": "thule-enroute-12l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule EnRoute 12L",
      "subtitulo": "Una mochila compacta y ligera",
      "secciones": [
        {
          "titulo": "Descripción",
          "texto": "El compartimento principal acomoda fácilmente una tableta, una chaqueta y accesorios diarios. Un bolsillo frontal con cierre ofrece acceso rápido a artículos imprescindibles, mientras que un bolsillo interno de malla mantiene los pequeños elementos esenciales organizados. El bucle para luz de bicicleta añade funcionalidad adicional para los viajeros."
        },
        {
          "titulo": "Producto de consumo bluepass",
          "texto": "Esta mochila ligera está hecha con nailon 400D y cuenta con un acabado resistente al agua elaborado sin PFAS añadidos intencionalmente. Las correas para el hombro transpirables y una correa pectoral brindan una carga cómoda, mientras que los cierres YKK y los detalles reflectantes mejoran la seguridad y la visibilidad.\n\nEste producto cuenta con la certificación bluepass. Sus materiales se producen mediante procesos que cumplen con los criterios bluesign® de protección ambiental, eficiencia de recursos y responsabilidad social y laboral."
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.5 kg"
        ],
        [
          "Volumen",
          "12 L"
        ],
        [
          "Dimensiones",
          "26 x 17 x 38.5 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3205497",
          "precio": 43000,
          "existencias": 1,
          "fotos": ["fotos/enroute12/enroute-12l-negro-1.webp", "fotos/enroute12/enroute-12l-negro-2.webp", "fotos/enroute12/enroute-12l-negro-3.webp", "fotos/enroute12/enroute-12l-negro-4.webp"]
        },
        {
          "color": "Azul suave / azul oscuro",
          "muestra": "#8fa9bd",
          "sku": "3205498",
          "precio": 43000,
          "existencias": 1,
          "fotos": [
            "fotos/enroute12/enroute-12l-azul-1.webp",
            "fotos/enroute12/enroute-12l-azul-2.webp",
            "fotos/enroute12/enroute-12l-azul-3.webp",
            "fotos/enroute12/enroute-12l-azul-4.webp"
          ]
        }
      ]
    },

    // ---------- Thule EnRoute 21L ----------
    {
      "id": "thule-enroute-21l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule EnRoute 21L",
      "subtitulo": "Una mochila deportiva y versátil",
      "secciones": [
        {
          "titulo": "Descripción",
          "texto": "Esta mochila cuenta con un espacioso compartimento principal con una funda acolchada para mantener seguro tu laptop de 16\" y tableta. La amplia apertura facilita empacar y acceder a tus pertenencias, mientras que el panel de organización interno y los bolsillos de malla ayudan a mantener los pequeños artículos en su lugar. Un bolsillo lateral elástico proporciona acceso rápido a tu botella de agua o paraguas."
        },
        {
          "titulo": "Características",
          "lista": [
            [
              "Protege tus esenciales",
              "Bolsillos dedicados elevados protegen hasta una computadora portátil de 16\" y una tableta"
            ],
            [
              "Mantente organizado",
              "Bolsillo de malla con cremallera y amplio espacio que se extiende para almacenar accesorios electrónicos y otros artículos personales"
            ],
            [
              "Hidratación en movimiento",
              "Bolsillo lateral exterior de malla permite guardar rápidamente una botella de agua"
            ],
            [
              "Almacenamiento de acceso rápido",
              "Bolsillo exterior con cierre permite acceder rápidamente a los artículos mientras estás en movimiento"
            ],
            [
              "Expande tus opciones de transporte",
              "Los puntos de sujeción en el panel delantero permiten adjuntar fácilmente equipo adicional"
            ],
            [
              "Diseño estilizado",
              "Panel de paso permite que adjuntes la mochila al equipaje con ruedas para facilitar el viaje"
            ],
            [
              "Transporte cómodo",
              "Correa pectoral con panel posterior acolchado con canal de flujo de aire hace que sea más cómodo de llevar"
            ],
            [
              "Mantén los objetos pequeños en su lugar",
              "Bolsillos interiores dedicados facilitan el almacenamiento de accesorios pequeños"
            ]
          ]
        },
        {
          "titulo": "Producto de consumo bluepass",
          "texto": "Diseñada para el uso diario, la Thule EnRoute 21L está hecha con nailon 400D. El recubrimiento resistente al agua se elabora sin PFAS añadidos intencionalmente y ayuda a proteger tu equipo de los cambios inesperados del clima, mientras que los cierres YKK y los detalles reflectantes brindan mayor seguridad y visibilidad en condiciones de poca luz.\n\nEste producto cuenta con la certificación bluepass. Sus materiales se producen mediante procesos que cumplen con los criterios bluesign® de protección ambiental, eficiencia de recursos y responsabilidad social y laboral."
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.6 kg"
        ],
        [
          "Volumen",
          "21 L"
        ],
        [
          "Dimensiones",
          "30 x 20 x 47 cm"
        ],
        [
          "Compartimento para laptop",
          "36 x 25.1 x 1.8 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3204838",
          "precio": 64410,
          "existencias": 1,
          "fotos": [
            "fotos/enroute21/enroute-21l-negro-1.webp",
            "fotos/enroute21/enroute-21l-negro-2.webp",
            "fotos/enroute21/enroute-21l-negro-3.webp",
            "fotos/enroute21/enroute-21l-negro-4.webp"
          ]
        },
        {
          "color": "Gris (Pelican / Vetiver)",
          "muestra": "#9a9c98",
          "sku": "3204840",
          "precio": 65000,
          "existencias": 1,
          "fotos": [
            "fotos/enroute21/enroute-21l-pelican-1.webp",
            "fotos/enroute21/enroute-21l-pelican-2.webp",
            "fotos/enroute21/enroute-21l-pelican-3.webp",
            "fotos/enroute21/enroute-21l-pelican-4.webp"
          ]
        },
        {
          "color": "Verde (Mallard)",
          "muestra": "#3f5a4c",
          "sku": "3204839",
          "precio": 64410,
          "existencias": 0,
          "fotos": ["fotos/enroute21/enroute-21l-verde-1.webp", "fotos/enroute21/enroute-21l-verde-2.webp", "fotos/enroute21/enroute-21l-verde-3.webp", "fotos/enroute21/enroute-21l-verde-4.webp"]
        }
      ]
    },

    // ---------- Thule Chasm 26L ----------
    {
      "id": "thule-chasm-26l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Chasm 26L",
      "subtitulo": "Una mochila para computadora portátil diseñada para un buen rendimiento",
      "secciones": [
        {
          "titulo": "Cómoda para transportar",
          "texto": "Las correas transpirables para los hombros, el panel posterior acolchado y la correa pectoral ajustable garantizan un transporte cómodo. Guarda tu computadora portátil en la funda acolchada gruesa a la que se puede acceder desde la parte superior o lateral."
        },
        {
          "titulo": "Materiales de construcción duraderos y reciclados",
          "texto": "Diseñada para rendir, esta mochila está fabricada con una resistente tela 900D con acabado repelente al agua elaborado sin PFAS agregados intencionalmente, para soportar el desgaste de tus aventuras y proteger tu equipo de las inclemencias del clima. Todas las telas exteriores e interiores, las cintas y la malla están hechas con materiales reciclados."
        },
        {
          "titulo": "Características",
          "lista": [
            [
              "Almacenamiento inteligente",
              "Los accesorios se mantienen a salvo y es fácil ubicarlos en el panel de organización que cuenta con un bolsillo de malla con forro suave, bolsillos y un espacio de almacenamiento amplio para una fuente de poder externa"
            ],
            [
              "Conveniente cremallera lateral",
              "Accede fácilmente a tu computadora portátil mientras estás en movimiento usando la cremallera lateral"
            ],
            [
              "Cómoda para transportar",
              "Lleva tus artículos con comodidad gracias a las correas para el hombro moldeadas y respirables, el panel posterior acolchado y la correa pectoral totalmente ajustable"
            ],
            [
              "Fácil de guardar una botella de agua",
              "Guarda una botella de agua u otros artículos esenciales en el bolsillo lateral expansible"
            ]
          ]
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.9 kg"
        ],
        [
          "Volumen",
          "26 L"
        ],
        [
          "Dimensiones",
          "21 x 30 x 53 cm"
        ],
        [
          "Compartimento para laptop",
          "40.1 x 25.9 x 2 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3204292",
          "precio": 107350,
          "existencias": 1,
          "fotos": [
            "fotos/chasm26/chasm-26l-negro-1.webp",
            "fotos/chasm26/chasm-26l-negro-2.webp",
            "fotos/chasm26/chasm-26l-negro-3.webp",
            "fotos/chasm26/chasm-26l-negro-4.webp"
          ]
        },
        {
          "color": "Gris (Pond Gray)",
          "muestra": "#8e979a",
          "sku": "3204984",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/chasm26/chasm-26l-pond-1.webp",
            "fotos/chasm26/chasm-26l-pond-2.webp",
            "fotos/chasm26/chasm-26l-pond-3.webp",
            "fotos/chasm26/chasm-26l-pond-4.webp"
          ]
        },
        {
          "color": "Caqui (Deep Khaki)",
          "muestra": "#6e6a4f",
          "sku": "3205223",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/chasm26/chasm-26l-caqui-1.webp",
            "fotos/chasm26/chasm-26l-caqui-2.webp",
            "fotos/chasm26/chasm-26l-caqui-3.webp",
            "fotos/chasm26/chasm-26l-caqui-4.webp"
          ]
        },
        {
          "color": "Azul oscuro (Darkest Blue)",
          "muestra": "#2b3442",
          "sku": "3205583",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/chasm26/chasm-26l-azul-1.webp",
            "fotos/chasm26/chasm-26l-azul-2.webp",
            "fotos/chasm26/chasm-26l-azul-3.webp"
          ]
        }
      ]
    },

    // ---------- Thule Paramount 27L ----------
    {
      "id": "thule-paramount-27l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Paramount 27L",
      "subtitulo": "El estilo se une a la función para tu estilo de vida en movimiento",
      "secciones": [
        {
          "titulo": "Refleja las diferentes formas en que te desplazas",
          "texto": "Anda en bicicleta un día, toma un tren al día siguiente: esta mochila te ayuda a enfrentarte a la ciudad con una amplia gama de características convenientes. Cuando estés en movimiento, accede fácilmente a los artículos en el compartimento principal desde las aberturas superiores o laterales o coloca tu chaqueta o candado para bicicleta en los bolsillos Shove-it expandibles.\n\nEl cierre con cubierta plegable se expande para brindar más espacio para empacar y protege tus pertenencias ante las inclemencias del tiempo. Por la noche, el lazo de la luz de bicicleta y los detalles reflectantes te mantienen visible."
        },
        {
          "titulo": "Un bolso que complementa tu estilo",
          "texto": "Con un aspecto moderno que es claramente Thule, el estilo limpio y moderno de los bolsos y los colores vivos en tonos tierra están listos para un día de trabajo informal de negocios o una reunión con amigos después del trabajo."
        },
        {
          "titulo": "Producto de consumo bluepass",
          "texto": "Este producto cuenta con la certificación bluepass. Sus materiales se producen mediante procesos que cumplen con los criterios bluesign® de protección ambiental, eficiencia de recursos y responsabilidad social y laboral."
        }
      ],
      "detalles": [
        [
          "Peso",
          "1.1 kg"
        ],
        [
          "Volumen",
          "27 L"
        ],
        [
          "Dimensiones",
          "34.5 x 21 x 51.5 cm"
        ],
        [
          "Compartimento para laptop",
          "40.1 x 25.9 x 2 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Verde (Soft Green)",
          "muestra": "#7d8c6a",
          "sku": "3205015",
          "precio": 129950,
          "existencias": 1,
          "fotos": [
            "fotos/paramount27/paramount-27l-verde-1.webp",
            "fotos/paramount27/paramount-27l-verde-2.webp",
            "fotos/paramount27/paramount-27l-verde-3.webp"
          ]
        },
        {
          "color": "Café (Nutria)",
          "muestra": "#8a6a43",
          "sku": "3205016",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/paramount27/paramount-27l-nutria-1.webp",
            "fotos/paramount27/paramount-27l-nutria-2.webp",
            "fotos/paramount27/paramount-27l-nutria-3.webp"
          ]
        },
        {
          "color": "Beige (Gentle Beige)",
          "muestra": "#d6c9b2",
          "sku": "3205549",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/paramount27/paramount-27l-beige-1.webp",
            "fotos/paramount27/paramount-27l-beige-2.webp",
            "fotos/paramount27/paramount-27l-beige-3.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3205014",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/paramount27/paramount-27l-negro-1.webp",
            "fotos/paramount27/paramount-27l-negro-2.webp",
            "fotos/paramount27/paramount-27l-negro-3.webp"
          ]
        }
      ]
    },

    // ---------- Thule Subterra 25L ----------
    {
      "id": "thule-subterra-25l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Subterra 25L",
      "subtitulo": "Mochila inspirada en el viajero diario",
      "secciones": [
        {
          "titulo": "Descripción",
          "texto": "Mochila inspirada en el viajero diario con compartimientos expandibles y de acceso rápido y protección exclusiva para una MacBook® de 15 pulgadas y un iPad® o una tableta de 10,1 pulgadas."
        },
        {
          "titulo": "Características",
          "lista": [
            "Acceso de dos vías a la computadora portátil y tableta mediante el compartimento de carga superior o la cremallera lateral",
            "El compartimento desmontable SafeZone protege anteojos de sol, smartphone o cualquier otro artículo frágil",
            "La cremallera de lona permite abrir bien el compartimento principal para empacar de manera simple y obtener una visualización completa",
            "El bolsillo frontal de acceso rápido se expande para guardar elementos grandes, como un candado U o un transformador para computadoras portátiles",
            "El bolsillo vertical oculto permite guardar elementos medianos de uso frecuente, como audífonos, guantes o un sombrero",
            "Bolsillos de organización con sujetador para llaves o una tarjeta de acceso",
            "Sistema de fijación de cadena integrado para un mosquetón o una luz de bicicleta",
            "El bolsillo interior de malla con cremallera mantiene los elementos pequeños visibles pero protegidos",
            "Protección superior contra golpes gracias a la construcción SafeEdge dentro del compartimento para computadora portátil",
            "Protege tu computadora portátil de 16 pulgadas con la funda para computadora portátil acolchada con tecnología SafeEdge",
            "Bolsillo protector para tableta con suave forro interior"
          ]
        }
      ],
      "detalles": [
        [
          "Peso",
          "1 kg"
        ],
        [
          "Volumen",
          "25 L"
        ],
        [
          "Dimensiones",
          "33 x 28 x 47 cm"
        ],
        [
          "Compartimento para laptop",
          "36.4 x 2.4 x 24.9 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Gris oscuro (Dark Shadow)",
          "muestra": "#3e4245",
          "sku": "3205289",
          "precio": 96050,
          "existencias": 1,
          "fotos": [
            "fotos/subterra25/subterra-25l-dark-shadow-1.webp",
            "fotos/subterra25/subterra-25l-dark-shadow-2.webp",
            "fotos/subterra25/subterra-25l-dark-shadow-3.webp",
            "fotos/subterra25/subterra-25l-dark-shadow-4.webp"
          ]
        }
      ]
    },

    // ---------- Thule Indago 23L ----------
    {
      "id": "thule-indago-23l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Indago 23L",
      "secciones": [
        {
          "titulo": "Características",
          "lista": [
            "Protege una computadora portátil de hasta 16 pulgadas o una MacBook Pro de 16 pulgadas en el bolsillo acolchado y elevado",
            "El compartimento principal grande es perfecto para guardar libros, carpetas y artículos cotidianos esenciales",
            "El bolsillo delantero incluye bolsillos de almacenamiento para llaves y otros accesorios pequeños",
            "El bolsillo interior translúcido permite mantener los accesorios pequeños y los bolígrafos seguros y fáciles de encontrar",
            "El bolsillo permite un fácil acceso a bocadillos o una llave de tarjeta",
            "Dos bolsillos laterales permiten guardar con facilidad botellas de agua, cables de corriente y otros accesorios",
            "El diseño duradero incluye un panel de base acolchado y cremalleras YKK",
            "Los detalles personalizados incluyen lo siguiente: forro con un estampado geométrico, cuerda de sujeción de tres colores y estampado tallado en el tejido de la correa para el hombro y la manija"
          ]
        },
        {
          "titulo": "Producto de consumo bluepass",
          "texto": "Fabricada con telas de poliéster 600D reciclado y nailon 400D. Este producto cuenta con la certificación bluepass. Sus materiales se producen mediante procesos que cumplen con los criterios bluesign® de protección ambiental, eficiencia de recursos y responsabilidad social y laboral."
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.7 kg"
        ],
        [
          "Volumen",
          "23 L"
        ],
        [
          "Dimensiones",
          "30 x 24 x 45 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Taupe (Tinted Taupe)",
          "muestra": "#8a7d72",
          "sku": "3205205",
          "precio": 62500,
          "existencias": 1,
          "fotos": ["fotos/indago/indago-23l-taupe-1.webp", "fotos/indago/indago-23l-taupe-2.webp", "fotos/indago/indago-23l-taupe-3.webp", "fotos/indago/indago-23l-taupe-4.webp"]
        },
        {
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#4f6071",
          "sku": "3205206",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/indago/indago-23l-gris-pizarra-1.webp", "fotos/indago/indago-23l-gris-pizarra-2.webp", "fotos/indago/indago-23l-gris-pizarra-3.webp", "fotos/indago/indago-23l-gris-pizarra-4.webp"]
        },
        {
          "color": "Verde (Quiet Green)",
          "muestra": "#6f7d6b",
          "sku": "3205207",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/indago/indago-23l-verde-1.webp", "fotos/indago/indago-23l-verde-2.webp", "fotos/indago/indago-23l-verde-3.webp", "fotos/indago/indago-23l-verde-4.webp"]
        },
        {
          "color": "Arena (Soft Sand)",
          "muestra": "#cbbd9f",
          "sku": "3205208",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/indago/indago-23l-arena-1.webp", "fotos/indago/indago-23l-arena-2.webp", "fotos/indago/indago-23l-arena-3.webp", "fotos/indago/indago-23l-arena-4.webp"]
        },
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3204313",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/indago/indago-23l-negro-1.webp", "fotos/indago/indago-23l-negro-2.webp", "fotos/indago/indago-23l-negro-3.webp"]
        }
      ]
    },

    // ---------- Thule Lithos 16L ----------
    {
      "id": "thule-lithos-16l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Lithos 16L",
      "secciones": [
        {
          "titulo": "Características",
          "lista": [
            [
              "Protección para laptop",
              "El bolsillo acolchado elevado protege una MacBook de 16\" o una PC de 14\""
            ],
            [
              "Protección de tablet",
              "Un bolsillo dedicado deslizable protege una tableta de hasta 10,5\""
            ],
            [
              "Cierre de solapa seguro",
              "Una solapa ajustable con cierre oculto con broche protege las pertenencias en el compartimiento principal"
            ],
            [
              "Almacenamiento de fácil acceso",
              "El bolsillo interior con malla y cremallera le permite localizar fácilmente los accesorios"
            ],
            [
              "Bolsillos laterales",
              "El bolsillo lateral permite que sea fácil acceder a la botella de agua al estar en movimiento"
            ],
            [
              "Bolsillo pequeño",
              "El bolsillo exterior del panel posterior permite acceder rápidamente a los artículos más pequeños"
            ],
            [
              "Transporte cómodo",
              "El panel posterior acolchado y las correas para el hombro crean un transporte muy cómodo"
            ],
            [
              "Accesorio adicional",
              "Puntos de fijación en el panel frontal que permiten amarrar fácilmente equipo adicional"
            ],
            [
              "Sistema de manejo de correas",
              "El sistema de manejo de correas evita que se enreden los sobrantes de las correas en los hombros"
            ]
          ]
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.7 kg"
        ],
        [
          "Volumen",
          "16 L"
        ],
        [
          "Dimensiones",
          "27 x 20 x 43 cm"
        ],
        [
          "Compartimento para laptop",
          "35.9 x 1.8 x 24.7 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3204832",
          "precio": 51000,
          "existencias": 1,
          "fotos": ["fotos/lithos16/lithos-16l-negro-1.webp", "fotos/lithos16/lithos-16l-negro-2.webp", "fotos/lithos16/lithos-16l-negro-3.webp", "fotos/lithos16/lithos-16l-negro-4.webp"]
        },
        {
          "color": "Verde (Quiet Green)",
          "muestra": "#6f7d6b",
          "sku": "3205451",
          "precio": 51000,
          "existencias": 1,
          "fotos": ["fotos/lithos16/lithos-16l-verde-1.webp", "fotos/lithos16/lithos-16l-verde-2.webp", "fotos/lithos16/lithos-16l-verde-3.webp", "fotos/lithos16/lithos-16l-verde-4.webp"]
        },
        {
          "color": "Café (Nuanced Brown)",
          "muestra": "#7a5e48",
          "sku": "3205450",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/lithos16/lithos-16l-cafe-1.webp", "fotos/lithos16/lithos-16l-cafe-2.webp", "fotos/lithos16/lithos-16l-cafe-3.webp", "fotos/lithos16/lithos-16l-cafe-4.webp"]
        },
        {
          "color": "Gris / caqui (Pelican / Faded Khaki)",
          "muestra": "#a8a593",
          "sku": "3205094",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/lithos16/lithos-16l-pelican-caqui-1.webp", "fotos/lithos16/lithos-16l-pelican-caqui-2.webp", "fotos/lithos16/lithos-16l-pelican-caqui-3.webp", "fotos/lithos16/lithos-16l-pelican-caqui-4.webp"]
        },
        {
          "color": "Azul / gris pizarra (Pond / Dark Slate)",
          "muestra": "#5b6d78",
          "sku": "3205095",
          "precio": null,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- Thule Vital 3L ----------
    {
      "id": "thule-vital-3l",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Vital 3L",
      "subtitulo": "Mochila de hidratación para ciclismo",
      "secciones": [
        {
          "titulo": "La mochila de hidratación diseñada por expertos",
          "texto": "Para mejorar el manejo de la bicicleta y reducir la tensión muscular, la mochila de hidratación está fabricada con un centro de gravedad bajo para una distribución óptima del peso. La manguera de hidratación Thule ReTrakt tiene un diseño magnético único que hace que la manguera vuelva automáticamente a su lugar entre cada sorbo. Esto significa que puedes mantenerte hidratado en el camino sin tener que bajar la velocidad.\n\nLos materiales ligeros y ventilados aseguran un viaje cómodo, y el almacenamiento de 3 L te permite llevar herramientas, bocadillos y otros artículos pequeños."
        },
        {
          "titulo": "Características",
          "lista": [
            "Mantente hidratado sin bajar tu velocidad mediante el sistema de manguera de retorno magnético ReTrakt que no requiere usar las manos",
            "Accede rápidamente a tus alimentos, ropa o herramientas mientras te desplazas sin tener que detenerte o quitarte la mochila gracias a los convenientes bolsillos estilo jersey",
            "Mejora la maniobrabilidad de la bicicleta y reduce el desgaste muscular con una distribución de peso óptima gracias al centro de gravedad bajo",
            "Mantente hidratado en viajes rápidos de 1 a 3 horas con el depósito de hidratación Hydrapak de 1,75 litros",
            "Transporta alimentos, ropa y herramientas adicionales con un volumen mínimo en el espacio de carga de 3 litros",
            "Mantente visible en condiciones de poca luz con la fijación para luz trasera",
            "Logra estabilidad y aumenta la comodidad en cualquier terreno con la correa pectoral",
            "Maximiza el rendimiento en ascenso y descenso gracias a los materiales ventilados livianos",
            "Guarda el teléfono, las llaves u otros pequeños artículos esenciales en el bolsillo interior con cremallera"
          ]
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.45 kg"
        ],
        [
          "Volumen",
          "3 L"
        ],
        [
          "Dimensiones",
          "21 x 8 x 37 cm"
        ],
        [
          "Depósito de hidratación",
          "Hydrapak de 1,75 L"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3204150",
          "precio": 84750,
          "existencias": 1,
          "fotos": [
            "fotos/vital/vital-3l-negro-1.webp",
            "fotos/vital/vital-3l-negro-2.webp",
            "fotos/vital/vital-3l-negro-3.webp",
            "fotos/vital/vital-3l-negro-4.webp"
          ]
        }
      ]
    },

    // ---------- Thule RoundTrip Bike Duffel 55L ----------
    {
      "id": "thule-roundtrip-bike-duffel-55l",
      "categoria": "bolsos",
      "marca": "thule",
      "modelo": "Thule RoundTrip Bike Duffel 55L",
      "subtitulo": "Un bolso de lona para bicicleta para los ciclistas profesionales",
      "secciones": [
        {
          "titulo": "Descripción",
          "texto": "Hay una razón por la cual el bolso de lona para bicicletas Thule RoundTrip es el favorito entre los ciclistas. Este bolso para accesorios de bicicleta está fabricado con infinitas opciones de organización para empacar prendas y accesorios para cada viaje.\n\nLas soluciones de almacenamiento inteligentes incluyen el compartimento para zapatos forrado con lona para facilitar la limpieza, un compartimento especial para el casco y un bolsillo con tapa para la ropa sudada. Empacar todo es fácil gracias a la boca ancha del bolso y, con una capacidad de 55 L, es perfecto para llevar accesorios de bicicleta de carretera o de montaña para 3 a 5 días."
        }
      ],
      "detalles": [
        [
          "Peso",
          "1.3 kg"
        ],
        [
          "Volumen",
          "55 L"
        ],
        [
          "Dimensiones",
          "67 x 36 x 30 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3205172",
          "precio": 107350,
          "existencias": 1,
          "fotos": [
            "fotos/roundtrip/roundtrip-55l-negro-1.webp",
            "fotos/roundtrip/roundtrip-55l-negro-2.webp",
            "fotos/roundtrip/roundtrip-55l-negro-3.webp"
          ]
        },
        {
          "color": "Azul medio (Mid Blue)",
          "muestra": "#3e6c9c",
          "sku": "3205174",
          "precio": 107350,
          "existencias": 0,
          "fotos": []
        },
        {
          "color": "Caqui (Deep Khaki)",
          "muestra": "#6e6a4f",
          "sku": "3205173",
          "precio": 107350,
          "existencias": 0,
          "fotos": []
        },
        {
          "color": "Verde (Hazy Green)",
          "muestra": "#8a9a86",
          "sku": "3205175",
          "precio": null,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- Thule Paramount Crossbody 2L ----------
    {
      "id": "thule-paramount-crossbody-2l",
      "categoria": "bolsos",
      "marca": "thule",
      "modelo": "Thule Paramount Crossbody 2L",
      "subtitulo": "Una bandolera versátil para viajes o excursiones al centro",
      "secciones": [
        {
          "titulo": "Mantén los objetos de valor a mano",
          "texto": "Usa este bolso cruzado solo o quita la correa para el hombro y colócala dentro de un bolso más grande. Este bolso versátil te ayudará a moverte sin problemas por la ciudad con tu teléfono, auriculares y otros elementos esenciales. El estilo limpio y moderno de los bolsos y los colores vivos en tonos tierra están listos para un día de trabajo informal de negocios o una reunión con amigos después del trabajo."
        },
        {
          "titulo": "Producto de consumo bluepass",
          "texto": "Este producto cuenta con la certificación bluepass. Sus materiales se producen mediante procesos que cumplen con los criterios bluesign® de protección ambiental, eficiencia de recursos y responsabilidad social y laboral."
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.2 kg"
        ],
        [
          "Volumen",
          "2 L"
        ],
        [
          "Dimensiones",
          "22 x 7 x 16 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3205005",
          "precio": 42950,
          "existencias": 1,
          "fotos": ["fotos/paramount2l/paramount-2l-negro-1.webp", "fotos/paramount2l/paramount-2l-negro-2.webp", "fotos/paramount2l/paramount-2l-negro-3.webp"]
        },
        {
          "color": "Verde (Soft Green)",
          "muestra": "#7d8c6a",
          "sku": "3205006",
          "precio": 42950,
          "existencias": 1,
          "fotos": ["fotos/paramount2l/paramount-2l-verde-1.webp", "fotos/paramount2l/paramount-2l-verde-2.webp", "fotos/paramount2l/paramount-2l-verde-3.webp"]
        },
        {
          "color": "Beige (Gentle Beige)",
          "muestra": "#d6c9b2",
          "sku": "3205544",
          "precio": null,
          "existencias": 0,
          "fotos": ["fotos/paramount2l/paramount-2l-beige-1.webp", "fotos/paramount2l/paramount-2l-beige-2.webp", "fotos/paramount2l/paramount-2l-beige-3.webp"]
        }
      ]
    },

    // ---------- Thule Subterra 2 Sling Bag 3L ----------
    {
      "id": "thule-subterra-2-sling-3l",
      "categoria": "bolsos",
      "marca": "thule",
      "modelo": "Thule Subterra 2 Sling Bag 3L",
      "detalles": [
        [
          "Peso",
          "0.3 kg"
        ],
        [
          "Volumen",
          "3 L"
        ],
        [
          "Dimensiones",
          "32.5 x 11 x 15.5 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#4f6071",
          "sku": "3205067",
          "precio": 47500,
          "existencias": 1,
          "fotos": [
            "fotos/subterra-sling/subterra-sling-3l-gris-1.webp",
            "fotos/subterra-sling/subterra-sling-3l-gris-2.webp",
            "fotos/subterra-sling/subterra-sling-3l-gris-3.webp",
            "fotos/subterra-sling/subterra-sling-3l-gris-4.webp",
            "fotos/subterra-sling/subterra-sling-3l-gris-5.webp",
            "fotos/subterra-sling/subterra-sling-3l-gris-6.webp"
          ]
        }
      ]
    },

    // ---------- Thule Subterra 2 Toiletry Bag ----------
    {
      "id": "thule-subterra-2-toiletry",
      "categoria": "organizadores",
      "marca": "thule",
      "modelo": "Thule Subterra 2 Toiletry Bag",
      "secciones": [
        {
          "titulo": "Características",
          "lista": [
            [
              "Interior recubierto de TPU que se puede limpiar",
              "El interior completamente recubierto de TPU es simple y fácil de limpiar"
            ],
            [
              "Bolso desmontable 3-1-1",
              "Pasar por seguridad es muy fácil con el bolso exclusivo hecho de material que se puede limpiar, que almacena líquidos y cremas y cumple con las reglas de líquidos de la TSA para viajes aéreos"
            ],
            [
              "Correa para colgar que se puede guardar",
              "Cuando llegues a tu destino, cuelga cómodamente el bolso para productos de aseo personal con la correa que también se puede guardar cuando no se usa"
            ],
            [
              "Cuidadoso almacenamiento interior",
              "El panel de malla con cremallera que se puede limpiar en la tapa de apertura y el bolsillo de malla adicional dentro del bolso brindan soluciones de almacenamiento versátiles"
            ],
            [
              "Construcción de alta calidad",
              "Construcción duradera gracias a las cremalleras YKK y nailon 800D que tiene un acabado resistente al agua libre de PFC, químicos que pueden ser dañinos para el medioambiente"
            ]
          ]
        },
        {
          "titulo": "Producto de consumo bluepass",
          "texto": "Este producto cuenta con la certificación bluepass. Sus materiales se producen mediante procesos que cumplen con los criterios bluesign® de protección ambiental, eficiencia de recursos y responsabilidad social y laboral."
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.3 kg"
        ],
        [
          "Dimensiones",
          "26.5 x 14 x 15 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Gris (Vetiver Gray)",
          "muestra": "#5d5c58",
          "sku": "3205070",
          "precio": 40680,
          "existencias": 1,
          "fotos": [
            "fotos/toiletry/subterra2-toiletry-vetiver-1.webp",
            "fotos/toiletry/subterra2-toiletry-vetiver-2.webp",
            "fotos/toiletry/subterra2-toiletry-vetiver-3.webp",
            "fotos/toiletry/subterra2-toiletry-vetiver-4.webp"
          ]
        },
        {
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#3c4752",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/toiletry/subterra2-toiletry-gris-pizarra-1.webp",
            "fotos/toiletry/subterra2-toiletry-gris-pizarra-2.webp",
            "fotos/toiletry/subterra2-toiletry-gris-pizarra-3.webp",
            "fotos/toiletry/subterra2-toiletry-gris-pizarra-4.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#232323",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/toiletry/subterra2-toiletry-negro-1.webp",
            "fotos/toiletry/subterra2-toiletry-negro-2.webp",
            "fotos/toiletry/subterra2-toiletry-negro-3.webp",
            "fotos/toiletry/subterra2-toiletry-negro-4.webp"
          ]
        }
      ]
    },

    // ---------- Thule Subterra 2 PowerShuttle Medium ----------
    {
      "id": "thule-subterra-2-powershuttle-medium",
      "categoria": "organizadores",
      "marca": "thule",
      "modelo": "Thule Subterra 2 PowerShuttle Medium",
      "subtitulo": "Elegante, versátil y construido para el viajero moderno",
      "secciones": [
        {
          "titulo": "Descripción",
          "texto": "El Thule Subterra 2 Powershuttle proporciona un almacenamiento cuidadoso para cargadores, cables, pequeños dispositivos electrónicos, bolígrafos y otros artículos."
        },
        {
          "titulo": "Características",
          "lista": [
            [
              "Un lugar conveniente y seguro para artículos importantes",
              "Mantén tu pasaporte o cuaderno pequeño en un bolsillo de fácil acceso o en un bolsillo seguro con cremallera"
            ],
            [
              "Los bolsillos elásticos mantienen todo limpio y ordenado",
              "Mantén todo en su lugar con bolsillos elásticos que sujetan artículos más pequeños o se expanden para adaptarse a objetos más grandes"
            ],
            [
              "Materiales duraderos",
              "Hecho para durar y proteger tus pertenencias con materiales duraderos, acolchado y cierres YKK"
            ],
            [
              "Diseño que ahorra espacio",
              "La forma aerodinámica te ayuda a acceder a tus elementos esenciales, deslizándote fácilmente dentro y fuera de un bolso más grande, incluso cuando está lleno de cosas"
            ],
            [
              "Mantén tus llaves a mano",
              "Mantén tus llaves aseguradas con confianza pero fuera del camino, unidas al llavero que se puede usar dentro o fuera del bolsillo con cremallera"
            ]
          ]
        }
      ],
      "detalles": [
        [
          "Tamaño",
          "Mediano"
        ],
        [
          "Peso",
          "0.2 kg"
        ],
        [
          "Dimensiones",
          "22 x 5 x 14.5 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#4f6071",
          "sku": "3205041",
          "precio": 21000,
          "existencias": 1,
          "fotos": [
            "fotos/powershuttle/powershuttle-medium-gris-pizarra-1.webp",
            "fotos/powershuttle/powershuttle-medium-gris-pizarra-2.webp",
            "fotos/powershuttle/powershuttle-medium-gris-pizarra-3.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3205040",
          "precio": 20500,
          "existencias": 0,
          "fotos": [
            "fotos/powershuttle/powershuttle-medium-negro-1.webp",
            "fotos/powershuttle/powershuttle-medium-negro-2.webp",
            "fotos/powershuttle/powershuttle-medium-negro-3.webp"
          ]
        },
        {
          "color": "Gris (Vetiver Gray)",
          "muestra": "#8b8f86",
          "sku": "3205042",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/powershuttle/powershuttle-medium-vetiver-1.webp",
            "fotos/powershuttle/powershuttle-medium-vetiver-2.webp",
            "fotos/powershuttle/powershuttle-medium-vetiver-3.webp"
          ]
        }
      ]
    },

    // ---------- Thule Subterra 2 PowerShuttle Small ----------
    {
      "id": "thule-subterra-2-powershuttle-small",
      "categoria": "organizadores",
      "marca": "thule",
      "modelo": "Thule Subterra 2 PowerShuttle Small",
      "secciones": [
        {
          "titulo": "Características",
          "lista": [
            [
              "Organiza los accesorios pequeños",
              "Organiza cables, adaptadores, audífonos y accesorios personales pequeños en distintos bolsillos versátiles y lazos elásticos"
            ],
            [
              "Un lugar conveniente y seguro para artículos importantes",
              "Mantén tu pasaporte o cuaderno pequeño en un bolsillo de fácil acceso o en un bolsillo seguro con cremallera"
            ],
            [
              "Los bolsillos elásticos mantienen todo limpio y ordenado",
              "Mantén todo en su lugar con bolsillos elásticos que sujetan artículos más pequeños o se expanden para adaptarse a objetos más grandes"
            ],
            [
              "Materiales duraderos",
              "Hecho para durar y proteger tus pertenencias con materiales duraderos, acolchado y cierres YKK"
            ],
            [
              "Diseño que ahorra espacio",
              "La forma aerodinámica te ayuda a acceder a tus elementos esenciales, deslizándote fácilmente dentro y fuera de un bolso más grande, incluso cuando está lleno de cosas"
            ],
            [
              "Mantén tus llaves a mano",
              "Mantén tus llaves aseguradas con confianza pero fuera del camino, unidas al llavero que se puede usar dentro o fuera del bolsillo con cremallera"
            ]
          ]
        }
      ],
      "detalles": [
        [
          "Tamaño",
          "Pequeño (mini)"
        ],
        [
          "Peso",
          "0.1 kg"
        ],
        [
          "Dimensiones",
          "11.5 x 4.5 x 21.5 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#232323",
          "sku": "3205037",
          "precio": 17000,
          "existencias": 1,
          "fotos": [
            "fotos/powershuttle/powershuttle-small-negro-1.webp",
            "fotos/powershuttle/powershuttle-small-negro-2.webp",
            "fotos/powershuttle/powershuttle-small-negro-3.webp"
          ]
        },
        {
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#4f6071",
          "sku": "3205038",
          "precio": 17000,
          "existencias": 1,
          "fotos": [
            "fotos/powershuttle/powershuttle-small-gris-pizarra-1.webp",
            "fotos/powershuttle/powershuttle-small-gris-pizarra-2.webp",
            "fotos/powershuttle/powershuttle-small-gris-pizarra-3.webp"
          ]
        },
        {
          "color": "Gris (Vetiver Gray)",
          "muestra": "#8b8f86",
          "sku": "3205039",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/powershuttle/powershuttle-small-vetiver-1.webp",
            "fotos/powershuttle/powershuttle-small-vetiver-2.webp",
            "fotos/powershuttle/powershuttle-small-vetiver-3.webp"
          ]
        }
      ]
    },

    // ---------- Thule Chasm Small Gear Cube 3L ----------
    {
      "id": "thule-chasm-small-gear-cube-3l",
      "categoria": "organizadores",
      "marca": "thule",
      "modelo": "Thule Chasm Small Gear Cube 3L",
      "subtitulo": "Organizador compacto de 3 L para mantener en orden los pequeños esenciales en cualquier viaje",
      "secciones": [
        {
          "titulo": "Un cubo de equipo duradero y versátil",
          "texto": "El cubo de equipo pequeño comprimible Thule Chasm es resistente al clima y versátil. Es ideal como cubo de empaque, estuche para equipo o cubo de almacenamiento, tanto en casa como de viaje.\n\nLa cremallera de compresión te permite expulsar el aire de tu ropa y maximizar el espacio en tu equipaje, lo que lo convierte en un salvavidas ante las estrictas restricciones de las aerolíneas. La tela con doble recubrimiento y la cremallera revestida aseguran que tus esenciales se mantengan protegidos del polvo y la humedad."
        },
        {
          "titulo": "Puedes llevarlo a donde sea",
          "texto": "Lleva tus pequeños esenciales a donde te lleve la vida con este cubo de equipo pequeño. Su tela duradera, 100 % reciclada y fabricada sin PFAS añadidos intencionalmente, ayuda al cubo Thule Chasm a resistir el desgaste de todas tus aventuras."
        },
        {
          "titulo": "Características",
          "lista": [
            [
              "Asa con clip",
              "La manija con broche permite colgar el cubo de equipo de una amplia gama de objetos, incluyendo otras bolsas"
            ],
            [
              "Materiales resistentes a la intemperie",
              "Protege el contenido de los elementos con la lona duradera y resistente al clima y los cierres con revestimiento de poliuretano"
            ],
            [
              "Fácil de limpiar",
              "La tela recubierta y resistente al agua facilita la limpieza de la bolsa, tanto por dentro como por fuera"
            ],
            [
              "Construcción duradera",
              "La tela de doble recubrimiento 900D hace que estos cubos sean muy duraderos"
            ],
            [
              "Tejido 100% reciclado",
              "Toda la tela es 100% reciclada"
            ]
          ]
        }
      ],
      "detalles": [
        [
          "Peso",
          "0.2 kg"
        ],
        [
          "Volumen",
          "3 L"
        ],
        [
          "Dimensiones",
          "21.5 x 11.5 x 14 cm"
        ]
      ],
      "variantes": [
        {
          "color": "Gris (Pond Gray)",
          "muestra": "#8e979a",
          "sku": "3205217",
          "precio": 23050,
          "existencias": 1,
          "fotos": [
            "fotos/gearcube/chasm-gear-cube-3l-gris-1.webp",
            "fotos/gearcube/chasm-gear-cube-3l-gris-2.webp",
            "fotos/gearcube/chasm-gear-cube-3l-gris-3.webp"
          ]
        },
        {
          "color": "Caqui (Deep Khaki)",
          "muestra": "#6e6a4f",
          "precio": null,
          "existencias": 0,
          "fotos": [
            "fotos/gearcube/chasm-gear-cube-3l-caqui-1.webp",
            "fotos/gearcube/chasm-gear-cube-3l-caqui-2.webp",
            "fotos/gearcube/chasm-gear-cube-3l-caqui-3.webp"
          ]
        }
      ]
    },

    // ---------- Thule Aion ----------
    {
      "id": "thule-aion",
      "categoria": "mochilas",
      "marca": "thule",
      "modelo": "Thule Aion",
      "secciones": [
        {
          "titulo": "La mochila pensada para los días activos o para las escapadas de fin de semana",
          "texto": "El panel posterior se abre por completo como una maleta para empacar con mayor facilidad. El divisor extraíble recubierto con TPU que se encuentra dentro te ayuda a organizar el equipo e impide que la humedad, el olor y la suciedad se esparzan por el resto del contenido.\n\nLa mochila de viaje también tiene áreas específicas para guardar dispositivos electrónicos y un bolsillo para botellas de agua. La Thule Aion Sling (se vende por separado) se puede utilizar como correa de cadera para soportar mayor peso y proporcionar un acceso rápido a los artículos vitales."
        },
        {
          "titulo": "Producto de consumo bluepass fabricado con materiales reciclados duraderos",
          "texto": "La tela exterior, el forro y la malla están hechos 100 % con materiales reciclados. Su resistente lona encerada adquiere aún más carácter con el tiempo y tiene un acabado resistente al agua fabricado sin PFAS añadidos intencionalmente."
        }
      ],
      "variantes": [
        {
          "version": "28 L",
          "modelo": "Thule Aion 28L",
          "subtitulo": "Mochila expandible de 28 L para días activos y escapadas de fin de semana",
          "color": "Negro",
          "muestra": "#232323",
          "precio": null,
          "existencias": 0,
          "detalles": [
            [
              "Peso",
              "1.2 kg"
            ],
            [
              "Volumen",
              "28 L"
            ],
            [
              "Dimensiones",
              "28 x 23 x 47 cm"
            ]
          ],
          "fotos": [
            "fotos/aion/aion-28l-negro-1.webp",
            "fotos/aion/aion-28l-negro-2.webp",
            "fotos/aion/aion-28l-negro-3.webp"
          ],
          "sku": "3204721"
        },
        {
          "version": "28 L",
          "modelo": "Thule Aion 28L",
          "subtitulo": "Mochila expandible de 28 L para días activos y escapadas de fin de semana",
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#4f6071",
          "sku": "3205018",
          "precio": 169500,
          "existencias": 0,
          "detalles": [
            [
              "Peso",
              "1.2 kg"
            ],
            [
              "Volumen",
              "28 L"
            ],
            [
              "Dimensiones",
              "28 x 23 x 47 cm"
            ]
          ],
          "fotos": [
            "fotos/aion/aion-28l-dark-slate-1.webp",
            "fotos/aion/aion-28l-dark-slate-2.webp",
            "fotos/aion/aion-28l-dark-slate-3.webp"
          ]
        },
        {
          "version": "28 L",
          "modelo": "Thule Aion 28L",
          "subtitulo": "Mochila expandible de 28 L para días activos y escapadas de fin de semana",
          "color": "Café (Nutria)",
          "muestra": "#a98c45",
          "sku": "3204722",
          "precio": 169500,
          "existencias": 1,
          "detalles": [
            [
              "Peso",
              "1.2 kg"
            ],
            [
              "Volumen",
              "28 L"
            ],
            [
              "Dimensiones",
              "28 x 23 x 47 cm"
            ]
          ],
          "fotos": [
            "fotos/aion/aion-28l-nutria-1.webp",
            "fotos/aion/aion-28l-nutria-2.webp",
            "fotos/aion/aion-28l-nutria-3.webp"
          ]
        },
        {
          "version": "40 L",
          "modelo": "Thule Aion 40L",
          "color": "Negro",
          "muestra": "#232323",
          "precio": null,
          "existencias": 0,
          "detalles": [
            [
              "Peso",
              "1.5 kg"
            ],
            [
              "Volumen",
              "40 L"
            ],
            [
              "Dimensiones",
              "33 x 23 x 52 cm"
            ]
          ],
          "fotos": [
            "fotos/aion/aion-40l-negro-1.webp",
            "fotos/aion/aion-40l-negro-2.webp",
            "fotos/aion/aion-40l-negro-3.webp"
          ]
        },
        {
          "version": "40 L",
          "modelo": "Thule Aion 40L",
          "color": "Gris pizarra (Dark Slate)",
          "muestra": "#4f6071",
          "precio": null,
          "existencias": 0,
          "detalles": [
            [
              "Peso",
              "1.5 kg"
            ],
            [
              "Volumen",
              "40 L"
            ],
            [
              "Dimensiones",
              "33 x 23 x 52 cm"
            ]
          ],
          "fotos": [
            "fotos/aion/aion-40l-dark-slate-1.webp",
            "fotos/aion/aion-40l-dark-slate-2.webp",
            "fotos/aion/aion-40l-dark-slate-3.webp"
          ]
        },
        {
          "version": "40 L",
          "modelo": "Thule Aion 40L",
          "color": "Café (Nutria)",
          "muestra": "#a98c45",
          "precio": null,
          "existencias": 0,
          "detalles": [
            [
              "Peso",
              "1.5 kg"
            ],
            [
              "Volumen",
              "40 L"
            ],
            [
              "Dimensiones",
              "33 x 23 x 52 cm"
            ]
          ],
          "fotos": [
            "fotos/aion/aion-40l-nutria-1.webp",
            "fotos/aion/aion-40l-nutria-2.webp",
            "fotos/aion/aion-40l-nutria-3.webp"
          ]
        }
      ]
    },
    /* =====================  THULE · TECHO Y VEHÍCULO  =====================
       Productos en tienda que no estaban en el Excel. Fotos de thule.com (fotos/thule-techo/). */

    // ---------- Thule WingBar Evo ----------
    {
      "id": "thule-wingbar-evo",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Thule WingBar Evo",
      "subtitulo": "Barras de techo aerodinámicas de aluminio",
      "detalles": [
        ["Material", "Aluminio"],
        ["Largo", "Te confirmamos la medida para tu vehículo por WhatsApp"]
      ],
      "variantes": [
        {
          "color": "Plata",
          "muestra": "#c9ccd0",
          "sku": null,
          "existencias": null,
          "fotos": ["fotos/thule-techo/wingbar-evo/plata-1.webp", "fotos/thule-techo/wingbar-evo/plata-2.webp"]
        },
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": null,
          "existencias": null,
          "fotos": ["fotos/thule-techo/wingbar-evo/negro-1.webp", "fotos/thule-techo/wingbar-evo/negro-2.webp"]
        }
      ]
    },

    // ---------- Thule Evo Flush Rail ----------
    {
      "id": "thule-evo-flush-rail",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Thule Evo Flush Rail",
      "subtitulo": "Pies para barras Thule Evo en vehículos con rieles al ras del techo",
      "detalles": [
        ["Código Thule", "710600"]
      ],
      "variantes": [
        {
          "sku": "710600",
          "existencias": null,
          "fotos": ["fotos/thule-techo/evo-flush-rail/710600-1.webp", "fotos/thule-techo/evo-flush-rail/710600-2.webp"]
        }
      ]
    },

    // ---------- Thule Evo Clamp ----------
    {
      "id": "thule-evo-clamp",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Thule Evo Clamp",
      "subtitulo": "Pies para barras Thule Evo en vehículos sin puntos de fijación en el techo",
      "detalles": [
        ["Código Thule", "710500"]
      ],
      "variantes": [
        {
          "sku": "710500",
          "existencias": null,
          "fotos": ["fotos/thule-techo/evo-clamp/710500-1.webp", "fotos/thule-techo/evo-clamp/710500-2.webp"]
        }
      ]
    },

    // ---------- Thule Oversize Rail Foot ----------
    {
      "id": "thule-oversize-rail-foot",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Thule Oversize Rail Foot",
      "subtitulo": "Pies para vehículos con rieles elevados grandes o de forma irregular",
      "detalles": [
        ["Código Thule", "710800"]
      ],
      "variantes": [
        {
          "sku": "710800",
          "existencias": null,
          "fotos": [
            "fotos/thule-techo/oversize-rail-foot/710800-1.webp",
            "fotos/thule-techo/oversize-rail-foot/710800-2.webp",
            "fotos/thule-techo/oversize-rail-foot/710800-3.webp"
          ]
        }
      ]
    },

    // ---------- Thule Rain Gutter Low 9512 ----------
    {
      "id": "thule-rain-gutter-9512",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Thule Rain Gutter Low 9512",
      "subtitulo": "Pies para vehículos con canaletas de lluvia en el techo",
      "detalles": [
        ["Código Thule", "951200"]
      ],
      "variantes": [
        {
          "sku": "951200",
          "existencias": null,
          "fotos": [
            "fotos/thule-techo/rain-gutter-9512/951200-1.webp"
          ]
        }
      ]
    },

    // ---------- Thule Surf Pads Wide 20" ----------
    {
      "id": "thule-surf-pads-wide-20",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Thule Surf Pads Wide 20\"",
      "subtitulo": "Almohadillas para llevar tablas de surf o SUP sobre barras anchas",
      "detalles": [
        [
          "Largo",
          "20\" (51 cm)"
        ],
        ["Código Thule", "845000"]
      ],
      "variantes": [
        {
          "sku": "845000",
          "precio": 43000,
          "existencias": null,
          "fotos": [
            "fotos/thule-techo/surf-pads/845000-1.webp",
            "fotos/thule-techo/surf-pads/845000-2.webp",
            "fotos/thule-techo/surf-pads/845000-3.webp"
          ]
        }
      ]
    },

    // ---------- Espumas protectoras Thule ----------
    {
      "id": "thule-espumas-genericas",
      "marca": "thule",
      "categoria": "overland",
      "modelo": "Espumas protectoras Thule",
      "subtitulo": "Juego de 2 espumas para barras de techo",
      "detalles": [
        ["Incluye", "2 piezas"]
      ],
      "variantes": [
        {
          "sku": "CC-111",
          "precio": 19500,
          "existencias": null,
          "fotos": [
            "fotos/thule-techo/espumas/cc-111-1.webp"
          ]
        }
      ]
    },

    // ---------- Thule Bike Frame Adapter ----------
    {
      "id": "thule-bike-frame-adapter",
      "marca": "thule",
      "categoria": "accesorios",
      "modelo": "Thule Bike Frame Adapter",
      "subtitulo": "Adaptador para llevar bicicletas de cuadro no estándar en portabicicletas",
      "detalles": [
        ["Ideal para", "Bicicletas de cuadro no estándar: de mujer, BMX y de descenso"],
        ["Código Thule", "982"]
      ],
      "variantes": [
        {
          "sku": "982",
          "existencias": null,
          "fotos": ["fotos/thule-techo/bike-frame-adapter/982-1.webp", "fotos/thule-techo/bike-frame-adapter/982-2.webp"]
        }
      ]
    },

    /* =====================  YUKON OUTFITTERS  =====================
       Inventario del 2/12/2026. Fotos de yukon-outfitters.com (fotos/yukon/). */

    // ---------- Yukon Freedom Tumbler 20 oz ----------
    {
      "id": "yukon-freedom-tumbler-20oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Freedom Tumbler 20 oz",
      "subtitulo": "Vaso térmico de acero inoxidable con tapa deslizante",
      "detalles": [
        ["Capacidad", "20 oz (591 ml)"],
        ["Material", "Acero inoxidable"],
        ["Tapa", "Deslizante, tinte UV"]
      ],
      "variantes": [
        {
          "color": "Negro con dorado PVD",
          "muestra": "#1c1c1e",
          "sku": "MGYT20BLKG-PVD",
          "precio": 14800,
          "existencias": 11,
          "fotos": [
            "fotos/yukon/freedom-tumbler-20oz/mgyt20blkgpvd-1.webp"
          ]
        },
        {
          "color": "Marigold",
          "muestra": "#e9a23b",
          "sku": "MGYT20MG",
          "precio": 14500,
          "existencias": 5,
          "fotos": [
            "fotos/yukon/freedom-tumbler-20oz/mgyt20mg-1.webp"
          ]
        },
        {
          "color": "Soft Pink",
          "muestra": "#efc3c9",
          "sku": "MGYT2008",
          "precio": 14500,
          "existencias": 2,
          "fotos": [
            "fotos/yukon/freedom-tumbler-20oz/mgyt2008-1.webp"
          ]
        },
        {
          "color": "Morado",
          "muestra": "#6c4f8c",
          "sku": "MGYT2004",
          "precio": 14000,
          "existencias": 1,
          "fotos": [
            "fotos/yukon/freedom-tumbler-20oz/mgyt2004-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Freedom Tumbler 30 oz ----------
    {
      "id": "yukon-freedom-tumbler-30oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Freedom Tumbler 30 oz",
      "subtitulo": "Vaso térmico grande con tapa deslizante",
      "detalles": [
        ["Capacidad", "30 oz (887 ml)"],
        ["Material", "Acero inoxidable"]
      ],
      "variantes": [
        {
          "color": "Maroon",
          "muestra": "#6b1f2a",
          "sku": "MGYT3004",
          "precio": 16000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/freedom-tumbler-30oz/mgyt3004-1.webp"
          ]
        },
        {
          "color": "Kings XK7 Camo",
          "muestra": "#8a8064",
          "sku": "MGYT30XK7",
          "precio": 16000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/freedom-tumbler-30oz/mgyt30xk7-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Double Pint 32 oz ----------
    {
      "id": "yukon-double-pint-32oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Double Pint 32 oz",
      "subtitulo": "Vaso térmico de 32 oz con tapa deslizante",
      "detalles": [
        ["Capacidad", "32 oz (946 ml)"],
        ["Material", "Acero inoxidable"]
      ],
      "variantes": [
        {
          "color": "Teal con cobre PVD",
          "muestra": "#1d7377",
          "sku": "YDP32TB-PVD",
          "precio": 23000,
          "existencias": 6,
          "fotos": [
            "fotos/yukon/double-pint-32oz/ydp32tbpvd-1.webp",
            "fotos/yukon/double-pint-32oz/ydp32tbpvd-2.webp",
            "fotos/yukon/double-pint-32oz/ydp32tbpvd-3.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Fit Forty 40 oz ----------
    {
      "id": "yukon-fit-forty-40oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Fit Forty 40 oz",
      "subtitulo": "Vaso térmico de 40 oz con manija",
      "detalles": [
        ["Capacidad", "40 oz (1.18 L)"],
        ["Material", "Acero inoxidable"]
      ],
      "variantes": [
        {
          "color": "Negro con dorado PVD",
          "muestra": "#1c1c1e",
          "sku": "YH40BLKG-PVD",
          "precio": 25000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/fit-forty-40oz/yh40blkgpvd-1.webp",
            "fotos/yukon/fit-forty-40oz/yh40blkgpvd-2.webp",
            "fotos/yukon/fit-forty-40oz/yh40blkgpvd-3.webp"
          ]
        },
        {
          "color": "Dorado",
          "muestra": "#d4a937",
          "sku": "YH40GLD",
          "precio": 25000,
          "existencias": null,
          "fotos": []
        },
        {
          "color": "Neon Splatter",
          "muestra": "#f4f1ea",
          "sku": "YH40NS",
          "precio": 25000,
          "existencias": null,
          "fotos": ["fotos/yukon/fit-forty-40oz/yh40ns-1.webp", "fotos/yukon/fit-forty-40oz/yh40ns-2.webp"]
        }
      ]
    },

    // ---------- Yukon Freedom Coffee Mug 16 oz ----------
    {
      "id": "yukon-freedom-mug-16oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Freedom Coffee Mug 16 oz",
      "subtitulo": "Taza térmica para café con agarradera",
      "detalles": [
        ["Capacidad", "16 oz (473 ml)"],
        ["Material", "Acero inoxidable"]
      ],
      "variantes": [
        {
          "color": "Olive Drab",
          "muestra": "#5a5a3b",
          "sku": "YOMG16OD",
          "precio": 18000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/freedom-mug-16oz/yomg16od-1.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "YOMG16BLK",
          "precio": 18000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/freedom-mug-16oz/yomg16blk-1.webp"
          ]
        },
        {
          "color": "Navy",
          "muestra": "#22304f",
          "sku": "YOMG16NB",
          "precio": 17500,
          "existencias": 1,
          "fotos": ["fotos/yukon/freedom-mug-16oz/yomg16nb-1.webp", "fotos/yukon/freedom-mug-16oz/yomg16nb-2.webp"]
        }
      ]
    },

    // ---------- Yukon Freedom Wine 10 oz ----------
    {
      "id": "yukon-freedom-wine-10oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Freedom Wine 10 oz",
      "subtitulo": "Copa térmica sin tallo con tapa deslizante",
      "detalles": [
        ["Capacidad", "10 oz (296 ml)"],
        ["Tapa", "Deslizante, tinte UV"]
      ],
      "variantes": [
        {
          "color": "Maroon",
          "muestra": "#6b1f2a",
          "sku": "YOWT1003",
          "precio": 14000,
          "existencias": 8,
          "fotos": [
            "fotos/yukon/freedom-wine-10oz/yowt1003-1.webp",
            "fotos/yukon/freedom-wine-10oz/yowt1003-2.webp",
            "fotos/yukon/freedom-wine-10oz/yowt1003-3.webp"
          ]
        },
        {
          "color": "Seafoam",
          "muestra": "#8fcfbf",
          "sku": "YOWT10SF",
          "precio": 14000,
          "existencias": 2,
          "fotos": ["fotos/yukon/freedom-wine-10oz/yowt10sf-1.webp", "fotos/yukon/freedom-wine-10oz/yowt10sf-2.webp"]
        }
      ]
    },

    // ---------- Yukon Fiesta Cup 591 ml ----------
    {
      "id": "yukon-fiesta-cup",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Fiesta Cup 591 ml",
      "subtitulo": "Vaso de acero inoxidable con tapa transparente",
      "detalles": [
        ["Capacidad", "591 ml (20 oz)"]
      ],
      "variantes": [
        {
          "color": "Navy",
          "muestra": "#22304f",
          "sku": "YFC20NB",
          "precio": 16000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/fiesta-cup/yfc20nb-1.webp"
          ]
        },
        {
          "color": "Shocking Pink",
          "muestra": "#e0368a",
          "sku": "YFC20SP",
          "precio": 16000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/fiesta-cup/yfc20sp-1.webp"
          ]
        },
        {
          "color": "Neon Splatter",
          "muestra": "#f4f1ea",
          "sku": "YFC20NS",
          "precio": 16000,
          "existencias": null,
          "fotos": ["fotos/yukon/fiesta-cup/yfc20ns-1.webp", "fotos/yukon/fiesta-cup/yfc20ns-2.webp"]
        }
      ]
    },

    // ---------- Yukon Drink Cooler 4 en 1 ----------
    {
      "id": "yukon-drink-cooler-4en1",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Drink Cooler 4 en 1",
      "subtitulo": "Enfriador para lata o botella que también es vaso de 12 oz",
      "detalles": [
        ["Compatible con", "Latas regulares, latas delgadas y botellas"],
        ["Incluye", "Vaso de 12 oz"]
      ],
      "variantes": [
        {
          "color": "Neon Splatter",
          "muestra": "#f4f1ea",
          "sku": "Y41NS",
          "precio": 17000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/drink-cooler-4en1/y41ns-1.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "Y41BLK",
          "precio": 17000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/drink-cooler-4en1/y41blk-1.webp"
          ]
        },
        {
          "color": "UV Black Leopard",
          "muestra": "#3a3536",
          "sku": "Y41UVBL",
          "precio": 17000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/drink-cooler-4en1/y41uvbl-1.webp"
          ]
        },
        {
          "color": "Gold Leopard",
          "muestra": "#c9a050",
          "sku": "Y41GDL",
          "precio": 17000,
          "existencias": 2,
          "fotos": []
        }
      ]
    },

    // ---------- Yukon Highline Flask 9 oz ----------
    {
      "id": "yukon-highliner-flask-9oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Highline Flask 9 oz",
      "subtitulo": "Petaca de acero inoxidable con tapa de rosca",
      "detalles": [
        ["Capacidad", "9 oz (266 ml)"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "YF09BLK",
          "precio": 16000,
          "existencias": 0,
          "fotos": ["fotos/yukon/highliner-flask-9oz/yf09blk-1.webp", "fotos/yukon/highliner-flask-9oz/yf09blk-2.webp"]
        },
        {
          "color": "Olive Drab",
          "muestra": "#5a5a3b",
          "sku": "YF09GB",
          "precio": 16000,
          "existencias": 0,
          "fotos": ["fotos/yukon/highliner-flask-9oz/yf09gb-1.webp", "fotos/yukon/highliner-flask-9oz/yf09gb-2.webp"]
        },
        {
          "color": "Negro con cobre PVD",
          "muestra": "#2b2420",
          "sku": "YF09BLKC-PVD",
          "precio": 16000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/highliner-flask-9oz/yf09blkcpvd-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Surge Water Bottle 32 oz ----------
    {
      "id": "yukon-surge-32oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Surge Water Bottle 32 oz",
      "subtitulo": "Botella térmica de acero inoxidable con tapa de rosca",
      "detalles": [
        ["Capacidad", "32 oz (946 ml)"],
        ["Material", "Acero inoxidable"]
      ],
      "variantes": [
        {
          "color": "Blanco",
          "muestra": "#f1f0ec",
          "sku": "YSB32WHT",
          "precio": 26000,
          "existencias": 4,
          "fotos": [
            "fotos/yukon/surge-32oz/ysb32wht-1.webp"
          ]
        },
        {
          "color": "Neon Splatter",
          "muestra": "#f4f1ea",
          "sku": "YSB32NS",
          "precio": 26000,
          "existencias": null,
          "fotos": ["fotos/yukon/surge-32oz/ysb32ns-1.webp", "fotos/yukon/surge-32oz/ysb32ns-2.webp"]
        },
        {
          "color": "Navy",
          "muestra": "#22304f",
          "sku": "YSB32NB",
          "precio": 26000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/surge-32oz/ysb32nb-1.webp"
          ]
        },
        {
          "color": "UV Black Leopard",
          "muestra": "#3a3536",
          "sku": "YSB32UVBL",
          "precio": 26000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/surge-32oz/ysb32uvbl-1.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "YSB32BLK",
          "precio": 26000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/surge-32oz/ysb32blk-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Water Bottle 24 oz ----------
    {
      "id": "yukon-botella-24oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Water Bottle 24 oz",
      "subtitulo": "Botella térmica con tapa negra de rosca",
      "detalles": [
        ["Capacidad", "24 oz (710 ml)"]
      ],
      "variantes": [
        {
          "color": "Dorado",
          "muestra": "#d4a937",
          "sku": "YWB24GOLD",
          "precio": 22000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/botella-24oz/ywb24gold-1.webp"
          ]
        },
        {
          "color": "Blanco",
          "muestra": "#f1f0ec",
          "sku": "YWB24WHT",
          "precio": 22000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/botella-24oz/ywb24wht-1.webp"
          ]
        },
        {
          "color": "Shocking Pink",
          "muestra": "#e0368a",
          "sku": "YWB24SP",
          "precio": 22000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/botella-24oz/ywb24sp-1.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "YWB24BLK",
          "precio": 26000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/botella-24oz/ywb24blk-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Botella para niños 16 oz ----------
    {
      "id": "yukon-botella-ninos-16oz",
      "marca": "yukon",
      "categoria": "vasos",
      "modelo": "Yukon Botella para niños 16 oz",
      "subtitulo": "Tapa con pajilla y base de silicona",
      "detalles": [
        ["Capacidad", "16 oz (473 ml)"],
        ["Material", "Acero inoxidable"]
      ],
      "variantes": [
        {
          "color": "Navy",
          "muestra": "#22304f",
          "sku": "YKB16NB",
          "precio": 16000,
          "existencias": 1,
          "fotos": [
            "fotos/yukon/botella-ninos-16oz/ykb16nb-1.webp",
            "fotos/yukon/botella-ninos-16oz/ykb16nb-2.webp",
            "fotos/yukon/botella-ninos-16oz/ykb16nb-3.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Lunch Box Cooler ----------
    {
      "id": "yukon-lunch-box-cooler",
      "marca": "yukon",
      "categoria": "hieleras",
      "modelo": "Yukon Lunch Box Cooler",
      "subtitulo": "Lonchera térmica para 8 latas",
      "detalles": [
        ["Capacidad", "8 latas"]
      ],
      "variantes": [
        {
          "color": "Olive Drab / Earth",
          "muestra": "#6b6847",
          "sku": "MGDYC84",
          "precio": 27000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/lunch-box-cooler/mgdyc84-1.webp",
            "fotos/yukon/lunch-box-cooler/mgdyc84-2.webp",
            "fotos/yukon/lunch-box-cooler/mgdyc84-3.webp",
            "fotos/yukon/lunch-box-cooler/mgdyc84-4.webp"
          ]
        },
        {
          "color": "Gris / negro",
          "muestra": "#6b6b6b",
          "sku": "MGDYC83",
          "precio": 27000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/lunch-box-cooler/mgdyc83-1.webp"
          ]
        },
        {
          "color": "Navy",
          "muestra": "#22304f",
          "sku": "MGDYC85",
          "precio": 27000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/lunch-box-cooler/mgdyc85-1.webp",
            "fotos/yukon/lunch-box-cooler/mgdyc85-2.webp",
            "fotos/yukon/lunch-box-cooler/mgdyc85-3.webp",
            "fotos/yukon/lunch-box-cooler/mgdyc85-4.webp"
          ]
        }
      ]
    },

    // ---------- Yukon 30 Can Tech Cooler ----------
    {
      "id": "yukon-30-can-tech-cooler",
      "marca": "yukon",
      "categoria": "hieleras",
      "modelo": "Yukon 30 Can Tech Cooler",
      "subtitulo": "Bolso térmico para 30 latas",
      "detalles": [
        ["Capacidad", "30 latas"]
      ],
      "variantes": [
        {
          "color": "Mossy Oak Bottomland",
          "muestra": "#6f5d42",
          "sku": "MG30CTSCMOB",
          "precio": 110800,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/30-can-tech-cooler/mg30ctscmob-1.webp",
            "fotos/yukon/30-can-tech-cooler/mg30ctscmob-2.webp",
            "fotos/yukon/30-can-tech-cooler/mg30ctscmob-3.webp",
            "fotos/yukon/30-can-tech-cooler/mg30ctscmob-4.webp",
            "fotos/yukon/30-can-tech-cooler/mg30ctscmob-5.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Round Cooler 20 qt ----------
    {
      "id": "yukon-cooler-bucket-20",
      "marca": "yukon",
      "categoria": "hieleras",
      "modelo": "Yukon Round Cooler 20 qt",
      "subtitulo": "Hielera cilíndrica tipo balde",
      "detalles": [
        ["Capacidad", "20 cuartos"]
      ],
      "variantes": [
        {
          "color": "Charcoal",
          "muestra": "#3a3b3d",
          "sku": "MGYRHC2005",
          "precio": 135600,
          "existencias": 0,
          "fotos": ["fotos/yukon/cooler-bucket-20/mgyrhc2005-1.webp", "fotos/yukon/cooler-bucket-20/mgyrhc2005-2.webp"]
        }
      ]
    },

    // ---------- Yukon Alpha Backpack ----------
    {
      "id": "yukon-alpha-backpack",
      "marca": "yukon",
      "categoria": "mochilas",
      "modelo": "Yukon Alpha Backpack",
      "subtitulo": "Mochila táctica",
      "variantes": [
        {
          "color": "Coyote / Foliage",
          "muestra": "#8a7457",
          "sku": "MG-5033TT",
          "precio": 67800,
          "existencias": 1,
          "detalles": [
            ["Carga", "Hasta 30 kg"]
          ],
          "fotos": [
            "fotos/yukon/alpha-backpack/mg5033tt-1.webp",
            "fotos/yukon/alpha-backpack/mg5033tt-2.webp",
            "fotos/yukon/alpha-backpack/mg5033tt-3.webp",
            "fotos/yukon/alpha-backpack/mg5033tt-4.webp",
            "fotos/yukon/alpha-backpack/mg5033tt-5.webp"
          ]
        },
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "MG-5033",
          "precio": 63000,
          "existencias": 1,
          "fotos": [
            "fotos/yukon/alpha-backpack/mg5033-1.webp",
            "fotos/yukon/alpha-backpack/mg5033-2.webp",
            "fotos/yukon/alpha-backpack/mg5033-3.webp",
            "fotos/yukon/alpha-backpack/mg5033-4.webp",
            "fotos/yukon/alpha-backpack/mg5033-5.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Overwatch Sling Pack ----------
    {
      "id": "yukon-overwatch-sling",
      "marca": "yukon",
      "categoria": "bolsos",
      "modelo": "Yukon Overwatch Sling Pack",
      "subtitulo": "Bolso cruzado táctico",
      "variantes": [
        {
          "color": "Coyote / Foliage",
          "muestra": "#8a7457",
          "sku": "MG-5032TT",
          "precio": 60000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/overwatch-sling/mg5032tt-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Folding Camp Chair ----------
    {
      "id": "yukon-camp-chair",
      "marca": "yukon",
      "categoria": "sillas",
      "modelo": "Yukon Folding Camp Chair",
      "subtitulo": "Silla plegable para acampar",
      "variantes": [
        {
          "color": "Azul / gris",
          "muestra": "#3e6aa8",
          "sku": "YCC8104BG",
          "precio": 40000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/camp-chair/ycc8104bg-1.webp",
            "fotos/yukon/camp-chair/ycc8104bg-2.webp",
            "fotos/yukon/camp-chair/ycc8104bg-3.webp",
            "fotos/yukon/camp-chair/ycc8104bg-4.webp",
            "fotos/yukon/camp-chair/ycc8104bg-5.webp"
          ]
        },
        {
          "color": "Vintage Camo",
          "muestra": "#6f6a4e",
          "sku": "YCC8103VC",
          "precio": 40000,
          "existencias": 0,
          "fotos": [
            "fotos/yukon/camp-chair/ycc8103vc-1.webp",
            "fotos/yukon/camp-chair/ycc8103vc-2.webp",
            "fotos/yukon/camp-chair/ycc8103vc-3.webp",
            "fotos/yukon/camp-chair/ycc8103vc-4.webp",
            "fotos/yukon/camp-chair/ycc8103vc-5.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Sherpa Blanket ----------
    {
      "id": "yukon-sherpa-blanket",
      "marca": "yukon",
      "categoria": "camping",
      "modelo": "Yukon Sherpa Blanket",
      "subtitulo": "Cobija forrada en sherpa",
      "detalles": [
        [
          "Medidas",
          "50\" x 60\" (127 x 152 cm)"
        ]
      ],
      "variantes": [
        {
          "color": "Maya Festival",
          "muestra": "#a0473a",
          "sku": "MGYSB8029",
          "precio": 32000,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- Yukon Pour Over Coffee ----------
    {
      "id": "yukon-pour-over",
      "marca": "yukon",
      "categoria": "parrillas",
      "modelo": "Yukon Pour Over Coffee",
      "subtitulo": "Chorreador de café para el campo o la casa",
      "variantes": [
        {
          "color": "Olive Drab",
          "muestra": "#5a5a3b",
          "sku": "YPC23DRB",
          "precio": 14800,
          "existencias": 1,
          "fotos": [
            "fotos/yukon/pour-over/ypc23drb-1.webp",
            "fotos/yukon/pour-over/ypc23drb-2.webp",
            "fotos/yukon/pour-over/ypc23drb-3.webp",
            "fotos/yukon/pour-over/ypc23drb-4.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Charcoal Starter ----------
    {
      "id": "yukon-charcoal-starter",
      "marca": "yukon",
      "categoria": "parrillas",
      "modelo": "Yukon Charcoal Starter",
      "subtitulo": "Chimenea para encender carbón",
      "variantes": [
        {
          "sku": "MGBBQCS1",
          "precio": 16500,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- Yukon Neck Gaiter ----------
    {
      "id": "yukon-neck-gaiter",
      "marca": "yukon",
      "categoria": "proteccion",
      "modelo": "Yukon Neck Gaiter",
      "subtitulo": "Cuello multiuso con protección solar SPF 50",
      "detalles": [
        ["Protección", "SPF 50"],
        ["Material", "Poli-Spandex Polar Tech PowerDry"]
      ],
      "variantes": [
        {
          "color": "Aztec",
          "muestra": "#a0473a",
          "sku": "MGYNG816",
          "precio": 6000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/neck-gaiter/mgyng816-1.webp",
            "fotos/yukon/neck-gaiter/mgyng816-2.webp",
            "fotos/yukon/neck-gaiter/mgyng816-3.webp",
            "fotos/yukon/neck-gaiter/mgyng816-4.webp",
            "fotos/yukon/neck-gaiter/mgyng816-5.webp"
          ]
        },
        {
          "color": "Olive Drab",
          "muestra": "#5a5a3b",
          "sku": "MGYNG813",
          "precio": 6000,
          "existencias": null,
          "fotos": [
            "fotos/yukon/neck-gaiter/mgyng813-1.webp",
            "fotos/yukon/neck-gaiter/mgyng813-2.webp",
            "fotos/yukon/neck-gaiter/mgyng813-3.webp",
            "fotos/yukon/neck-gaiter/mgyng813-4.webp",
            "fotos/yukon/neck-gaiter/mgyng813-5.webp"
          ]
        },
        {
          "color": "Otro diseño",
          "sku": "MGYNG820",
          "precio": 6000,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- Yukon Arm Sleeves ----------
    {
      "id": "yukon-arm-sleeves",
      "marca": "yukon",
      "categoria": "proteccion",
      "modelo": "Yukon Arm Sleeves",
      "subtitulo": "Mangas para brazos con protección solar SPF 50",
      "detalles": [
        ["Protección", "SPF 50"],
        ["Colores", "Te confirmamos los colores disponibles por WhatsApp"]
      ],
      "variantes": [
        {
          "color": "Colores surtidos",
          "sku": "MGYAS804",
          "precio": 6000,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- Yukon Dog Bowl 64 oz ----------
    {
      "id": "yukon-dog-bowl-64oz",
      "marca": "yukon",
      "categoria": "accesorios",
      "modelo": "Yukon Dog Bowl 64 oz",
      "subtitulo": "Plato de acero inoxidable para mascota",
      "detalles": [
        ["Capacidad", "64 oz (1.9 L)"]
      ],
      "variantes": [
        {
          "color": "Olive Drab",
          "muestra": "#5a5a3b",
          "sku": "MG64DB-DRB",
          "precio": 21000,
          "existencias": 2,
          "fotos": [
            "fotos/yukon/dog-bowl-64oz/mg64dbdrb-1.webp",
            "fotos/yukon/dog-bowl-64oz/mg64dbdrb-2.webp",
            "fotos/yukon/dog-bowl-64oz/mg64dbdrb-3.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Repuestos para vasos ----------
    {
      "id": "yukon-repuestos-vasos",
      "marca": "yukon",
      "categoria": "accesorios",
      "modelo": "Yukon Repuestos para vasos",
      "subtitulo": "Agarraderas y tapas de repuesto",
      "variantes": [
        {
          "version": "Agarradera 20 oz",
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "MGTH201",
          "precio": 6400,
          "existencias": 1,
          "fotos": [
            "fotos/yukon/repuestos-vasos/mgth201-1.webp"
          ]
        },
        {
          "version": "Agarradera 30 oz",
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "MGTH301",
          "precio": 6400,
          "existencias": 2,
          "fotos": [
            "fotos/yukon/repuestos-vasos/mgth301-1.webp"
          ]
        },
        {
          "version": "Tapa 20 oz",
          "color": "Smoke",
          "muestra": "#4a4a4a",
          "sku": "MGL2001SM",
          "precio": 6400,
          "existencias": 3,
          "fotos": [
            "fotos/yukon/repuestos-vasos/mgl2001sm-1.webp"
          ]
        },
        {
          "version": "Tapa 16 · 30 · 32 oz",
          "color": "Smoke",
          "muestra": "#4a4a4a",
          "sku": "MGL3001SM",
          "precio": 6400,
          "existencias": 1,
          "detalles": [
            ["Compatible con", "Coffee Mug 16 oz, Tumbler 30 oz y Double Pint 32 oz"]
          ],
          "fotos": [
            "fotos/yukon/repuestos-vasos/mgl3001sm-1.webp"
          ]
        }
      ]
    },

    // ---------- Yukon Set de cepillos ----------
    {
      "id": "yukon-cepillos",
      "marca": "yukon",
      "categoria": "accesorios",
      "modelo": "Yukon Set de cepillos",
      "subtitulo": "Para limpiar botellas y pajillas",
      "variantes": [
        {
          "color": "Azul / gris",
          "muestra": "#5b7a99",
          "sku": "YBS12BG",
          "precio": 5950,
          "existencias": 1,
          "fotos": ["fotos/yukon/cepillos/ybs12bg-1.webp", "fotos/yukon/cepillos/ybs12bg-2.webp"]
        }
      ]
    },

    // ---------- Yukon Parches con velcro ----------
    {
      "id": "yukon-parches",
      "marca": "yukon",
      "categoria": "accesorios",
      "modelo": "Yukon Parches con velcro",
      "subtitulo": "Diseños variados",
      "variantes": [
        {
          "sku": "519",
          "precio": 3500,
          "existencias": 3,
          "fotos": []
        }
      ]
    },

    // ---------- Grabado láser de nombre ----------
    {
      "id": "yukon-grabado-laser",
      "marca": "yukon",
      "categoria": "accesorios",
      "modelo": "Grabado láser de nombre",
      "subtitulo": "Personalizá tu vaso Yukon con tu nombre",
      "secciones": [
        {
          "titulo": "Descripción",
          "texto": "Agregalo junto a tu vaso o botella Yukon y escribinos por WhatsApp el nombre que querés grabar."
        }
      ],
      "variantes": [
        {
          "sku": "GRABNOM",
          "precio": 3500,
          "existencias": null,
          "fotos": []
        }
      ]
    },

    /* =====================  KOP · CAMPING Y OVERLAND  =====================
       Inventario del 2/12/2026. Fotos pendientes: agregalas en "fotos". */

    // ---------- KOP Tactical Box 105 L ----------
    {
      "id": "kop-tactical-box-105l",
      "marca": "kop",
      "categoria": "cajas",
      "modelo": "KOP Tactical Box 105 L",
      "subtitulo": "Caja hermética con cerradura bloqueable",
      "detalles": [
        ["Capacidad", "105 L"],
        ["Cierre", "Hermético, con tapón de drenaje"],
        ["Seguridad", "Cerradura bloqueable"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KPTB-000712",
          "precio": 152900,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Arena",
          "muestra": "#c8b48f",
          "sku": "KPTB-000736",
          "precio": 152900,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Tactical Box 95 L ----------
    {
      "id": "kop-tactical-box-95l",
      "marca": "kop",
      "categoria": "cajas",
      "modelo": "KOP Tactical Box 95 L",
      "subtitulo": "Caja táctica para equipo y viajes",
      "detalles": [
        ["Capacidad", "95 L"],
        ["Medidas", "120 x 48 x 29 cm"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KPTB-000798",
          "precio": 180900,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Olive",
          "muestra": "#5d6046",
          "sku": "KPTB-000774",
          "precio": 180900,
          "existencias": 0,
          "fotos": []
        },
        {
          "color": "Arena",
          "muestra": "#c8b48f",
          "sku": "KPTB-000781",
          "precio": 180900,
          "existencias": 0,
          "fotos": ["fotos/kop/tactical-box-95l/kptb-000781-1.webp", "fotos/kop/tactical-box-95l/kptb-000781-2.webp"]
        }
      ]
    },

    // ---------- KOP Lid Pockets Tactical Box 95 L ----------
    {
      "id": "kop-tactical-box-lid-pockets",
      "marca": "kop",
      "categoria": "cajas",
      "modelo": "KOP Lid Pockets Tactical Box 95 L",
      "subtitulo": "Bolsos organizadores para la tapa de la caja",
      "variantes": [
        {
          "sku": "KPTB-000811",
          "precio": 80000,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Durika 45 QT ----------
    {
      "id": "kop-durika-45qt",
      "marca": "kop",
      "categoria": "hieleras",
      "modelo": "KOP Durika 45 QT",
      "subtitulo": "Hielera rígida",
      "detalles": [
        ["Capacidad", "45 QT (42.6 L)"]
      ],
      "variantes": [
        {
          "color": "Ocean",
          "muestra": "#2f6f8f",
          "sku": "KPCL-002655",
          "precio": 145000,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Naranja",
          "muestra": "#e86a2b",
          "sku": "KPCL-002662",
          "precio": 145000,
          "existencias": 1,
          "fotos": ["fotos/kop/durika-45qt/kpcl-002662-1.webp"]
        },
        {
          "color": "Arena",
          "muestra": "#c8b48f",
          "sku": "KPCL-002679",
          "precio": 145000,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Amarillo",
          "muestra": "#f2c230",
          "sku": "KPCL-002686",
          "precio": 145000,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Azul marino",
          "muestra": "#1f2d4a",
          "sku": null,
          "precio": 145000,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Durika 20 QT ----------
    {
      "id": "kop-durika-20qt",
      "marca": "kop",
      "categoria": "hieleras",
      "modelo": "KOP Durika 20 QT",
      "subtitulo": "Hielera rígida compacta",
      "detalles": [
        ["Capacidad", "20 QT (18.9 L)"]
      ],
      "variantes": [
        {
          "color": "Naranja",
          "muestra": "#e86a2b",
          "sku": "KPCL-002617",
          "precio": 99000,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Amarillo",
          "muestra": "#f2c230",
          "sku": "KPCL-002648",
          "precio": 99000,
          "existencias": 1,
          "fotos": ["fotos/kop/durika-20qt/kpcl-002648-1.webp"]
        }
      ]
    },

    // ---------- KOP Durika Slim 20 QT ----------
    {
      "id": "kop-durika-slim-20qt",
      "marca": "kop",
      "categoria": "hieleras",
      "modelo": "KOP Durika Slim 20 QT",
      "subtitulo": "Hielera rígida de perfil delgado",
      "detalles": [
        ["Capacidad", "20 QT (18.9 L)"]
      ],
      "variantes": [
        {
          "color": "Ocean",
          "muestra": "#2f6f8f",
          "sku": "KPCL-002624",
          "precio": 95000,
          "existencias": 1,
          "fotos": ["fotos/kop/durika-slim-20qt/kpcl-002624-1.webp"]
        },
        {
          "color": "Naranja",
          "muestra": "#e86a2b",
          "sku": "KPCL-002587",
          "precio": 95000,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Kamuk AT 70 QT ----------
    {
      "id": "kop-kamuk-70qt",
      "marca": "kop",
      "categoria": "hieleras",
      "modelo": "KOP Kamuk AT 70 QT",
      "subtitulo": "Hielera rígida de 70 cuartos",
      "detalles": [
        ["Capacidad", "70 QT (66 L)"]
      ],
      "variantes": [
        {
          "color": "Amarillo",
          "muestra": "#f2c230",
          "sku": "1486",
          "precio": 195000,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Chair Comfort ----------
    {
      "id": "kop-chair-comfort",
      "marca": "kop",
      "categoria": "sillas",
      "modelo": "KOP Chair Comfort",
      "subtitulo": "Silla plegable acolchada",
      "detalles": [
        ["Soporta", "Hasta 150 kg"],
        ["Garantía", "6 meses"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KPCH-002105",
          "precio": 55000,
          "existencias": 3,
          "fotos": ["fotos/kop/chair-comfort/kpch-002105-1.webp"]
        },
        {
          "color": "Vino",
          "muestra": "#7a2433",
          "sku": "KPCH-0001",
          "precio": 55000,
          "existencias": 3,
          "fotos": ["fotos/kop/chair-comfort/kpch-0001-1.webp"]
        },
        {
          "color": "Azul marino",
          "muestra": "#22304f",
          "sku": "KPCH-0002",
          "precio": 58000,
          "existencias": 0,
          "fotos": ["fotos/kop/chair-comfort/kpch-0002-1.webp"]
        }
      ]
    },

    // ---------- KOP Chair Vortex ----------
    {
      "id": "kop-chair-vortex",
      "marca": "kop",
      "categoria": "sillas",
      "modelo": "KOP Chair Vortex",
      "subtitulo": "Silla de campamento",
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KPCH-002488",
          "precio": 65000,
          "existencias": 3,
          "fotos": ["fotos/kop/chair-vortex/kpch-002488-1.webp"]
        },
        {
          "color": "Olive",
          "muestra": "#5d6046",
          "sku": "KPCH-002495",
          "precio": 65000,
          "existencias": 4,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Chair Terra ----------
    {
      "id": "kop-chair-terra",
      "marca": "kop",
      "categoria": "sillas",
      "modelo": "KOP Chair Terra",
      "subtitulo": "Silla baja con brazos de madera",
      "variantes": [
        {
          "sku": "KPCH-002471",
          "precio": 64900,
          "existencias": 1,
          "fotos": ["fotos/kop/chair-terra/kpch-002471-1.webp"]
        }
      ]
    },

    // ---------- KOP Grill Firebox ----------
    {
      "id": "kop-firebox",
      "marca": "kop",
      "categoria": "parrillas",
      "modelo": "KOP Grill Firebox",
      "subtitulo": "Parrilla portátil",
      "variantes": [
        {
          "version": "Carbón",
          "sku": "KPGR-002501",
          "precio": 30000,
          "existencias": 3,
          "fotos": ["fotos/kop/firebox/kpgr-002501-1.webp", "fotos/kop/videos/firebox-parrilla.mp4"]
        },
        {
          "version": "Gas butano",
          "sku": "KPGR-002518",
          "precio": 35000,
          "existencias": 1,
          "fotos": ["fotos/kop/videos/firebox-parrilla.mp4"]
        }
      ]
    },

    // ---------- KOP Cook Set ----------
    {
      "id": "kop-cook-set",
      "marca": "kop",
      "categoria": "parrillas",
      "modelo": "KOP Cook Set",
      "subtitulo": "Set de ollas para camping",
      "variantes": [
        {
          "version": "2 personas",
          "sku": "KPCG-002525",
          "precio": 22900,
          "existencias": 2,
          "fotos": []
        },
        {
          "version": "4 personas",
          "sku": "KPCG-002532",
          "precio": 29900,
          "existencias": 2,
          "fotos": ["fotos/kop/cook-set/kpcg-002532-1.webp", "fotos/kop/cook-set/kpcg-002532-2.webp", "fotos/kop/cook-set/kpcg-002532-3.webp"]
        }
      ]
    },

    // ---------- KOP Eolic Camping Fan ----------
    {
      "id": "kop-camping-fan-eolic",
      "marca": "kop",
      "categoria": "camping",
      "modelo": "KOP Eolic Camping Fan",
      "subtitulo": "Ventilador recargable para acampar",
      "detalles": [
        ["Batería", "20 Ah"]
      ],
      "variantes": [
        {
          "sku": "KPAC-03003",
          "precio": 34900,
          "existencias": 5,
          "fotos": ["fotos/kop/camping-fan-eolic/kpac-03003-1.webp"]
        }
      ]
    },

    // ---------- KOP Mesa plegable Ditkevi ----------
    {
      "id": "kop-ditkevi-table",
      "marca": "kop",
      "categoria": "camping",
      "modelo": "KOP Mesa plegable Ditkevi",
      "subtitulo": "Mesa de aluminio con patas ajustables",
      "detalles": [
        ["Medidas", "67 x 121 cm"],
        ["Material", "Aluminio"],
        ["Incluye", "Bolso de viaje"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KPFT-002204",
          "precio": 79900,
          "existencias": 0,
          "fotos": ["fotos/kop/ditkevi-table/kpft-002204-1.webp"]
        }
      ]
    },

    // ---------- KOP Hammock ----------
    {
      "id": "kop-hammock",
      "marca": "kop",
      "categoria": "camping",
      "modelo": "KOP Hammock",
      "subtitulo": "Hamaca para camping",
      "variantes": [
        {
          "color": "Azul / Amarillo",
          "muestra": "#2f6f8f",
          "sku": "1443",
          "precio": 16900,
          "existencias": 2,
          "fotos": []
        },
        {
          "color": "Rosado / Gris",
          "muestra": "#d98ea0",
          "sku": "KPAC-002402",
          "precio": 16900,
          "existencias": 3,
          "fotos": ["fotos/kop/hammock/kpac-002402-1.webp"]
        }
      ]
    },

    // ---------- KOP Inflatable Pillow ----------
    {
      "id": "kop-inflatable-pillow",
      "marca": "kop",
      "categoria": "camping",
      "modelo": "KOP Inflatable Pillow",
      "subtitulo": "Almohada inflable",
      "variantes": [
        {
          "color": "Azul",
          "muestra": "#2f6f8f",
          "sku": "KPAC-000088",
          "precio": 14900,
          "existencias": 3,
          "fotos": ["fotos/kop/inflatable-pillow/kpac-000088-1.webp", "fotos/kop/inflatable-pillow/kpac-000088-2.webp"]
        }
      ]
    },

    // ---------- KOP Golf Umbrella ----------
    {
      "id": "kop-golf-umbrella",
      "marca": "kop",
      "categoria": "camping",
      "modelo": "KOP Golf Umbrella",
      "subtitulo": "Sombrilla grande de 1.3 m",
      "detalles": [
        ["Diámetro", "1.3 m"]
      ],
      "variantes": [
        {
          "color": "Amarillo",
          "muestra": "#f2c230",
          "sku": "KPMR-002969",
          "precio": 9000,
          "existencias": 4,
          "fotos": []
        },
        {
          "color": "Azul",
          "muestra": "#2f6f8f",
          "sku": "KPMR-000262",
          "precio": 9000,
          "existencias": 1,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Nomadic Vacuum Backpack ----------
    {
      "id": "kop-nomadic-vacuum-backpack",
      "marca": "kop",
      "categoria": "mochilas",
      "modelo": "KOP Nomadic Vacuum Backpack",
      "subtitulo": "Mochila expandible al vacío con bomba de aire",
      "detalles": [
        ["Capacidad", "30 a 60 L"],
        ["Material", "Repelente al agua"],
        ["Incluye", "Bomba de aire"]
      ],
      "variantes": [
        {
          "color": "Índigo",
          "muestra": "#33407a",
          "sku": "KPBP-900001",
          "precio": 69900,
          "existencias": 2,
          "fotos": ["fotos/kop/videos/nomadic-mochila.mp4", "fotos/kop/videos/nomadic-empaque.mp4"]
        }
      ]
    },

    // ---------- KOP Tienda de techo Chirripó ----------
    {
      "id": "kop-chirripo-hardshell",
      "marca": "kop",
      "categoria": "overland",
      "modelo": "KOP Tienda de techo Chirripó",
      "subtitulo": "Hardshell para 1 a 2 personas",
      "detalles": [
        ["Capacidad", "1 a 2 personas"],
        ["Ancho", "1.33 m"],
        ["Peso", "83 kg"],
        ["Incluye", "Colchón de alta densidad, escalera telescópica y zapatera"]
      ],
      "variantes": [
        {
          "color": "Caramel",
          "muestra": "#b0814f",
          "sku": "KPRT-001191",
          "precio": 1299900,
          "existencias": 1,
          "fotos": ["fotos/kop/videos/chirripo-montaje.mp4", "fotos/kop/videos/chirripo-campamento.mp4"]
        }
      ]
    },

    // ---------- KOP Tienda de techo Irazú ----------
    {
      "id": "kop-irazu-tent",
      "marca": "kop",
      "categoria": "overland",
      "modelo": "KOP Tienda de techo Irazú",
      "subtitulo": "Para 3 a 4 personas",
      "detalles": [
        ["Capacidad", "3 a 4 personas"],
        ["Ancho", "1.65 m"],
        ["Estructura", "Aluminio"],
        ["Incluye", "Colchón, escalera telescópica y zapatera"]
      ],
      "variantes": [
        {
          "color": "Azul",
          "muestra": "#2f6f8f",
          "sku": "KPTN-00006",
          "precio": 849900,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Toldo lateral SS 2.0 x 2.5 m ----------
    {
      "id": "kop-awning-ss",
      "marca": "kop",
      "categoria": "overland",
      "modelo": "KOP Toldo lateral SS 2.0 x 2.5 m",
      "subtitulo": "Toldo para vehículo con luz LED",
      "detalles": [
        ["Medidas", "2.0 x 2.5 m"],
        ["Lona", "100 % impermeable, protección UV"],
        ["Incluye", "Luz LED y bolso de lona negro"]
      ],
      "variantes": [
        {
          "sku": "KPAW-000903",
          "precio": 145000,
          "existencias": 0,
          "fotos": []
        }
      ]
    },

    // ---------- KOP Water Tank Hydro-Go 36 L ----------
    {
      "id": "kop-hydro-go-36l",
      "marca": "kop",
      "categoria": "overland",
      "modelo": "KOP Water Tank Hydro-Go 36 L",
      "subtitulo": "Tanque de agua portátil con bomba 12 V",
      "detalles": [
        ["Capacidad", "36 L"],
        ["Bomba", "12 V"],
        ["Manguera", "5 m"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KPWT-002549",
          "precio": 239900,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Verde",
          "muestra": "#4f6b3a",
          "sku": "KPWT-002563",
          "precio": 239900,
          "existencias": 1,
          "fotos": []
        },
        {
          "color": "Arena",
          "muestra": "#c8b48f",
          "sku": "KPWT-002556",
          "precio": 239900,
          "existencias": 1,
          "fotos": ["fotos/kop/videos/hydro-go-ducha.mp4"]
        }
      ]
    },

    // ---------- KOP Cover Front Seat ----------
    {
      "id": "kop-cover-front-seat",
      "marca": "kop",
      "categoria": "overland",
      "modelo": "KOP Cover Front Seat",
      "subtitulo": "Cobertores para asientos delanteros (par)",
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "KCOF-0001",
          "precio": 97000,
          "existencias": 0,
          "fotos": []
        }
      ]
    }

    /* =====================  PIONEER · PARLANTES  =====================
       Audio para el carro. */
    ,{
      "id": "pioneer-ts-f1034r",
      "marca": "pioneer",
      "categoria": "parlantes",
      "modelo": "Pioneer TS-F1034R",
      "subtitulo": "Parlantes de 4\" (10 cm) de 2 vías para el carro",
      "detalles": [
        ["Tamaño", "4\" (10 cm)"],
        ["Tipo", "Coaxial de 2 vías"],
        ["Potencia máxima", "150 W"],
        ["Contenido", "Par de parlantes"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "TS-F1034R",
          "precio": 22500,
          "existencias": 20,
          "fotos": []
        }
      ]
    }

    /* =====================  FOCAL · PARLANTES  =====================
       Fotos oficiales de focal.com (fotos/focal/). */
    ,{
      "id": "focal-acx-100",
      "marca": "focal",
      "categoria": "parlantes",
      "modelo": "Focal Auditor ACX 100",
      "subtitulo": "Kit coaxial de 2 vías de 4\" (100 mm)",
      "detalles": [
        ["Diámetro del woofer", "100 mm (4\")"],
        ["Tipo", "Coaxial de 2 vías"],
        ["Potencia máxima", "60 W"],
        ["Tweeter", "Domo invertido"],
        ["Canasta", "Acero"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "ACX100",
          "precio": null,
          "existencias": 2,
          "fotos": ["fotos/focal/acx-100/acx-100-1.webp", "fotos/focal/acx-100/acx-100-2.webp", "fotos/focal/acx-100/acx-100-3.webp"]
        }
      ]
    }
    ,{
      "id": "focal-ase-130",
      "marca": "focal",
      "categoria": "parlantes",
      "modelo": "Focal Auditor ASE 130",
      "subtitulo": "Kit de componentes de 2 vías de 5.25\" (130 mm)",
      "detalles": [
        ["Diámetro del woofer", "130 mm (5.25\")"],
        ["Tipo", "Componentes separados de 2 vías (woofers, tweeters y crossover)"],
        ["Potencia máxima", "100 W"],
        ["Tweeter", "Domo invertido"],
        ["Canasta", "Acero"]
      ],
      "variantes": [
        {
          "color": "Negro",
          "muestra": "#1c1c1e",
          "sku": "FCL-ASE130",
          "precio": 75000,
          "existencias": 3,
          "fotos": ["fotos/focal/ase-130/ase-130-1.webp", "fotos/focal/ase-130/ase-130-2.webp", "fotos/focal/ase-130/ase-130-3.webp"]
        }
      ]
    }
  ]
};
