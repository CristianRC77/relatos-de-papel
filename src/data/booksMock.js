/**
 * Mock de libros para pruebas y desarrollo
 * Cada libro tiene: id, título, autor, precio, imagen y descripción
 */
const libros = [
  {
    id: 1,
    titulo: "El susurro del viento",
    autor: "María López",
    precio: 12.99,
    imagen: "https://m.media-amazon.com/images/I/6148AekSPnL._AC_UF1000,1000_QL80_.jpg",
    descripcion: "Una historia sobre los secretos que el viento lleva entre montañas."
  },
  {
    id: 2,
    titulo: "Sombras del pasado",
    autor: "Carlos Méndez",
    precio: 14.50,
    imagen: "https://m.media-amazon.com/images/M/MV5BOWIyMTViNjEtMTAxNy00YzQ1LWFjOGEtZWZjMDNlMDdlNGMzXkEyXkFqcGc@._V1_.jpg",
    descripcion: "Un thriller que revela misterios enterrados hace décadas."
  },
  {
    id: 3,
    titulo: "Luz en la tormenta",
    autor: "Ana Torres",
    precio: 11.75,
    imagen: "https://m.media-amazon.com/images/I/618ly39Na0L._AC_UF1000,1000_QL80_.jpg",
    descripcion: "Una novela inspiradora sobre superar los momentos difíciles."
  },
  {
    id: 4,
    titulo: "El jardín secreto",
    autor: "Lucía Herrera",
    precio: 13.20,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcYLWPRhj1268pZhBXuoeuFfNSgK2AItxHpA&s",
    descripcion: "Un lugar mágico donde los sueños florecen."
  },
  {
    id: 5,
    titulo: "Caminos cruzados",
    autor: "Jorge Ramírez",
    precio: 15.00,
    imagen: "https://m.media-amazon.com/images/S/pv-target-images/aa03e91e18440fc8c5ca8c04a190f9444d2b783078b792408044e5d3b4637db8.jpg",
    descripcion: "Historias de vidas que se entrelazan inesperadamente."
  },
  {
    id: 6,
    titulo: "Ecos del alma",
    autor: "Sofía Vargas",
    precio: 10.99,
    imagen: "https://assets.lulu.com/cover_thumbs/n/p/npydmj-front-shortedge-384.jpg",
    descripcion: "Reflexiones profundas sobre la vida y el amor."
  },
  {
    id: 7,
    titulo: "La ciudad dormida",
    autor: "Pedro Castillo",
    precio: 16.30,
    imagen: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1583250598i/36012708.jpg",
    descripcion: "Una ciudad llena de secretos que despiertan al anochecer."
  },
  {
    id: 8,
    titulo: "Entre estrellas",
    autor: "Valeria Cruz",
    precio: 18.00,
    imagen: "https://m.media-amazon.com/images/M/MV5BMDI5MzEyMzctNzYwMS00NmEwLTg2NTktODUzNWM2YjdhYzhlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    descripcion: "Una aventura espacial llena de descubrimientos."
  },
  {
    id: 9,
    titulo: "El último viaje",
    autor: "Diego Morales",
    precio: 12.40,
    imagen: "https://images.cdn1.buscalibre.com/fit-in/360x360/42/b7/42b7c10b1be48305fcf2caeaaa1b7fbe.jpg",
    descripcion: "Un recorrido emocionante hacia lo desconocido."
  },
  {
    id: 10,
    titulo: "Memorias olvidadas",
    autor: "Camila Ríos",
    precio: 14.99,
    imagen: "https://assets.lulu.com/cover_thumbs/1/5/156mmpw-front-shortedge-384.jpg",
    descripcion: "Recuerdos que resurgen para cambiar el presente."
  },
  {
    id: 11,
    titulo: "El guardián del tiempo",
    autor: "Fernando León",
    precio: 17.25,
    imagen: "https://images.cdn3.buscalibre.com/fit-in/360x360/18/45/184567f6b17aabf149aca28e91e5486c.jpg",
    descripcion: "Una historia fantástica sobre el control del tiempo."
  },
  {
    id: 12,
    titulo: "Voces en la niebla",
    autor: "Elena Paredes",
    precio: 13.80,
    imagen: "https://m.media-amazon.com/images/I/61JidC8nUoL._AC_UF1000,1000_QL80_.jpg",
    descripcion: "Un misterio envuelto en una espesa niebla."
  },
  {
    id: 13,
    titulo: "Corazones de papel",
    autor: "Andrés Silva",
    precio: 11.60,
    imagen: "https://images.cdn1.buscalibre.com/fit-in/360x360/f8/07/f807a462fa520f4fe4ea302ce4b560a9.jpg",
    descripcion: "Relatos románticos que nacen entre letras."
  },
  {
    id: 14,
    titulo: "La senda perdida",
    autor: "Natalia Gómez",
    precio: 15.75,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTDt3vyrLAMj_A3LjUPQMbr1BmJujElkYB1g&s",
    descripcion: "Una búsqueda que cambia el destino de quien la recorre."
  },
  {
    id: 15,
    titulo: "Horizontes lejanos",
    autor: "Ricardo Núñez",
    precio: 19.99,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_666226-MLA49599243887_042022-O.webp",
    descripcion: "Una aventura épica hacia tierras desconocidas."
  },
  {
    id: 16,
    titulo: "El taller de las ideas torcidas",
    autor: "Tomás Aguilar",
    precio: 28.90,
    imagen: "https://picsum.photos/seed/libro-16/1000/1000",
    descripcion: "Un inventor excéntrico enseña que los errores también pueden ser milagros."
  },
  {
    id: 17,
    titulo: "La melodía de las calles largas",
    autor: "Beatriz León",
    precio: 15.10,
    imagen: "https://picsum.photos/seed/libro-17/1000/1000",
    descripcion: "Una músico callejera encuentra armonía donde otros solo ven ruido."
  },
  {
    id: 18,
    titulo: "El espejo del pasillo estrecho",
    autor: "Guillermo Torres",
    precio: 12.40,
    imagen: "https://picsum.photos/seed/libro-18/1000/1000",
    descripcion: "Un espejo revela versiones de uno mismo que nadie se atreve a mirar."
  },
  {
    id: 19,
    titulo: "Las linternas de la plaza vieja",
    autor: "Raquel Méndez",
    precio: 26.35,
    imagen: "https://picsum.photos/seed/libro-19/1000/1000",
    descripcion: "La luz de unas linternas guía a un grupo de amigos hacia una promesa perdida."
  },
  {
    id: 20,
    titulo: "El idioma de las nubes",
    autor: "Fernando Ibáñez",
    precio: 9.99,
    imagen: "https://picsum.photos/seed/libro-20/1000/1000",
    descripcion: "Un meteorólogo aprende a leer el cielo como si fuera un diario personal."
  },
  {
    id: 21,
    titulo: "El susurro del viento",
    autor: "María López",
    precio: 12.99,
    imagen: "https://m.media-amazon.com/images/I/6148AekSPnL._AC_UF1000,1000_QL80_.jpg",
    descripcion: "Una historia sobre los secretos que el viento lleva entre montañas."
  },
  {
    id: 22,
    titulo: "La brújula de los días tranquilos",
    autor: "Javier Martín",
    precio: 18.45,
    imagen: "https://picsum.photos/seed/libro-22/1000/1000",
    descripcion: "Un cuaderno perdido guía a una maestra hacia verdades que evitó durante años."
  },
  {
    id: 23,
    titulo: "Sombras en la estación del norte",
    autor: "Lucía Fernández",
    precio: 9.75,
    imagen: "https://picsum.photos/seed/libro-23/1000/1000",
    descripcion: "En un andén vacío, un desconocido entrega una llave que abre memorias enterradas."
  },
  {
    id: 24,
    titulo: "Café antes de la tormenta",
    autor: "Diego Ramírez",
    precio: 14.20,
    imagen: "https://picsum.photos/seed/libro-24/1000/1000",
    descripcion: "Dos amigos se reconcilian mientras la ciudad contiene la respiración bajo nubes negras."
  },
  {
    id: 25,
    titulo: "El mapa de las ausencias",
    autor: "Sofía Herrera",
    precio: 22.10,
    imagen: "https://picsum.photos/seed/libro-25/1000/1000",
    descripcion: "Un álbum familiar revela rutas secretas y un apellido que nadie se atrevía a pronunciar."
  },
  {
    id: 26,
    titulo: "Bajo la luz de un farol",
    autor: "Álvaro Sánchez",
    precio: 11.30,
    imagen: "https://picsum.photos/seed/libro-26/1000/1000",
    descripcion: "En una esquina antigua, una carta sin sello cambia el destino de un barrio entero."
  },
  {
    id: 27,
    titulo: "Crónicas del patio escondido",
    autor: "Paula Navarro",
    precio: 16.80,
    imagen: "https://picsum.photos/seed/libro-27/1000/1000",
    descripcion: "Un patio de vecindad guarda historias mínimas que terminan por hacerse gigantes."
  },
  {
    id: 28,
    titulo: "Entre olas y promesas",
    autor: "Andrés Molina",
    precio: 27.55,
    imagen: "https://picsum.photos/seed/libro-28/1000/1000",
    descripcion: "Una botella hallada en la arena reúne a dos desconocidos con el mismo temor."
  },
  {
    id: 29,
    titulo: "Los pasillos del invierno",
    autor: "Clara Vidal",
    precio: 8.40,
    imagen: "https://picsum.photos/seed/libro-29/1000/1000",
    descripcion: "En una casa fría, cada puerta conduce a un recuerdo que pide ser perdonado."
  },
  {
    id: 30,
    titulo: "El reloj que no se rendía",
    autor: "Héctor Campos",
    precio: 19.99,
    imagen: "https://picsum.photos/seed/libro-30/1000/1000",
    descripcion: "Un relojero aprende que la paciencia también se construye pieza por pieza, sin ruido."
  },
  {
    id: 31,
    titulo: "La calle donde canta el agua",
    autor: "Elena Ortega",
    precio: 13.65,
    imagen: "https://picsum.photos/seed/libro-31/1000/1000",
    descripcion: "Un río urbano susurra nombres olvidados y empuja a una periodista a investigar."
  },
  {
    id: 32,
    titulo: "La ciudad de los papeles rotos",
    autor: "Roberto Castillo",
    precio: 24.35,
    imagen: "https://picsum.photos/seed/libro-32/1000/1000",
    descripcion: "Planos antiguos desvelan un barrio desaparecido y la culpa de quien lo diseñó."
  },
  {
    id: 33,
    titulo: "Caminos de ceniza y miel",
    autor: "Natalia Rojas",
    precio: 10.50,
    imagen: "https://picsum.photos/seed/libro-33/1000/1000",
    descripcion: "Una panadera recorre pueblos buscando una receta que su abuela nunca escribió."
  },
  {
    id: 34,
    titulo: "Bajo el techo de cobre",
    autor: "Sergio Pardo",
    precio: 17.25,
    imagen: "https://picsum.photos/seed/libro-34/1000/1000",
    descripcion: "La lluvia golpea un tejado viejo y despierta una conversación guardada por décadas."
  },
  {
    id: 35,
    titulo: "Entre el humo de la feria",
    autor: "Irene Gil",
    precio: 21.70,
    imagen: "https://picsum.photos/seed/libro-35/1000/1000",
    descripcion: "Una fotógrafa captura una mirada y descubre una historia que nadie quiso contar."
  },
  {
    id: 36,
    titulo: "La melodía de las ventanas abiertas",
    autor: "Tomás Aguilar",
    precio: 28.90,
    imagen: "https://picsum.photos/seed/libro-36/1000/1000",
    descripcion: "Un violinista callejero persigue una canción que solo aparece cuando alguien recuerda."
  },
  {
    id: 37,
    titulo: "El espejo del pasillo largo",
    autor: "Beatriz León",
    precio: 15.10,
    imagen: "https://picsum.photos/seed/libro-37/1000/1000",
    descripcion: "Un espejo antiguo refleja decisiones no tomadas y empuja a una enfermera a cambiar."
  },
  {
    id: 38,
    titulo: "Las linternas del barrio viejo",
    autor: "Guillermo Torres",
    precio: 12.40,
    imagen: "https://picsum.photos/seed/libro-38/1000/1000",
    descripcion: "Tres linternas encendidas marcan un recorrido nocturno hacia una verdad compartida."
  },
  {
    id: 39,
    titulo: "El idioma secreto de las nubes",
    autor: "Raquel Méndez",
    precio: 26.35,
    imagen: "https://picsum.photos/seed/libro-39/1000/1000",
    descripcion: "Un meteorólogo interpreta el cielo y descubre un mensaje escondido en las tormentas."
  },
  {
    id: 40,
    titulo: "Los diarios del puerto gris",
    autor: "Fernando Ibáñez",
    precio: 9.99,
    imagen: "https://picsum.photos/seed/libro-40/1000/1000",
    descripcion: "Un estibador encuentra diarios mojados que revelan el amor perdido de su padre."
  },
  {
    id: 41,
    titulo: "La casa de las llaves distintas",
    autor: "Carolina Salas",
    precio: 20.10,
    imagen: "https://picsum.photos/seed/libro-41/1000/1000",
    descripcion: "Una caja con llaves sin etiqueta conduce a habitaciones que cambian según el ánimo."
  },
  {
    id: 42,
    titulo: "Bajo el sol de la plaza cerrada",
    autor: "Mauricio Peña",
    precio: 12.10,
    imagen: "https://picsum.photos/seed/libro-42/1000/1000",
    descripcion: "La reapertura de una plaza despierta rivalidades y una amistad que parecía imposible."
  },
  {
    id: 43,
    titulo: "Crónicas del tranvía azul",
    autor: "Valeria Acosta",
    precio: 16.30,
    imagen: "https://picsum.photos/seed/libro-43/1000/1000",
    descripcion: "En cada parada, una confesión distinta transforma a un conductor cansado en testigo."
  },
  {
    id: 44,
    titulo: "Entre la sal y la distancia",
    autor: "Ricardo Figueroa",
    precio: 23.60,
    imagen: "https://picsum.photos/seed/libro-44/1000/1000",
    descripcion: "Una mujer regresa al mar para cerrar una despedida que nunca fue completa."
  },
  {
    id: 45,
    titulo: "El cuaderno de las despedidas lentas",
    autor: "Mónica Cabrera",
    precio: 8.95,
    imagen: "https://picsum.photos/seed/libro-45/1000/1000",
    descripcion: "Un cuaderno con notas breves enseña a un estudiante a soltar sin romperse."
  },
  {
    id: 46,
    titulo: "La ruta de los árboles torcidos",
    autor: "Esteban Ríos",
    precio: 29.40,
    imagen: "https://picsum.photos/seed/libro-46/1000/1000",
    descripcion: "Un guardabosques sigue marcas en la corteza y halla una historia de resistencia."
  },
  {
    id: 47,
    titulo: "Los nombres del callejón rojo",
    autor: "Adriana Ponce",
    precio: 14.75,
    imagen: "https://picsum.photos/seed/libro-47/1000/1000",
    descripcion: "Un mural nuevo revela nombres borrados y obliga a un alcalde a pedir perdón."
  },
  {
    id: 48,
    titulo: "La última lámpara del taller",
    autor: "Óscar Miranda",
    precio: 18.80,
    imagen: "https://picsum.photos/seed/libro-48/1000/1000",
    descripcion: "Un artesano apaga su taller, pero una lámpara insiste en iluminar un secreto."
  },
  {
    id: 49,
    titulo: "Bajo el balcón de las cartas",
    autor: "Isabel Cordero",
    precio: 11.90,
    imagen: "https://picsum.photos/seed/libro-49/1000/1000",
    descripcion: "Cartas escondidas en una maceta reconstruyen un romance que la familia negó."
  },
  {
    id: 50,
    titulo: "Entre la tinta y el pan",
    autor: "Pablo Cuevas",
    precio: 25.15,
    imagen: "https://picsum.photos/seed/libro-50/1000/1000",
    descripcion: "Un tipógrafo y una panadera unen oficios para salvar una imprenta a punto de cerrar."
  },
  {
    id: 51,
    titulo: "El puente de los domingos largos",
    autor: "Daniela Arce",
    precio: 9.40,
    imagen: "https://picsum.photos/seed/libro-51/1000/1000",
    descripcion: "Cada domingo, un puente reúne historias pequeñas que terminan cambiando a todos."
  },
  {
    id: 52,
    titulo: "La voz detrás de la persiana",
    autor: "Bruno Valencia",
    precio: 19.20,
    imagen: "https://picsum.photos/seed/libro-52/1000/1000",
    descripcion: "Una vecina invisible canta y empuja a un niño tímido a enfrentar su miedo."
  },
  {
    id: 53,
    titulo: "Crónicas del mercado de lluvia",
    autor: "Mariana Ledesma",
    precio: 13.80,
    imagen: "https://picsum.photos/seed/libro-53/1000/1000",
    descripcion: "En un mercado mojado, un vendedor de flores descubre pistas sobre su origen."
  },
  {
    id: 54,
    titulo: "La montaña que guardaba ecos",
    autor: "Ignacio Pineda",
    precio: 31.10,
    imagen: "https://picsum.photos/seed/libro-54/1000/1000",
    descripcion: "Un guía escucha ecos imposibles y encuentra el camino hacia una promesa antigua."
  },
  {
    id: 55,
    titulo: "Entre campanas y ceniza",
    autor: "Camila Barrios",
    precio: 22.45,
    imagen: "https://picsum.photos/seed/libro-55/1000/1000",
    descripcion: "Las campanas del pueblo repican distinto cuando alguien regresa para reparar daños."
  },
  {
    id: 56,
    titulo: "El faro de las voces cansadas",
    autor: "Federico Sosa",
    precio: 17.05,
    imagen: "https://picsum.photos/seed/libro-56/1000/1000",
    descripcion: "Un farero escucha historias en la niebla y aprende a vivir con su propia culpa."
  },
  {
    id: 57,
    titulo: "Los retratos del pasaje verde",
    autor: "Aitana Delgado",
    precio: 12.60,
    imagen: "https://picsum.photos/seed/libro-57/1000/1000",
    descripcion: "Retratos colgados en un pasaje revelan conexiones secretas entre vecinos distantes."
  },
  {
    id: 58,
    titulo: "La receta del mediodía lento",
    autor: "Gonzalo Peralta",
    precio: 9.85,
    imagen: "https://picsum.photos/seed/libro-58/1000/1000",
    descripcion: "Una receta incompleta obliga a dos hermanos a hablar por primera vez sin máscaras."
  },
  {
    id: 59,
    titulo: "Bajo la lluvia de abril",
    autor: "Nerea Campos",
    precio: 14.95,
    imagen: "https://picsum.photos/seed/libro-59/1000/1000",
    descripcion: "Una excursión escolar bajo lluvia une a una profesora y un alumno en duelo."
  },
  {
    id: 60,
    titulo: "La estación de las maletas mudas",
    autor: "Simón Carrasco",
    precio: 27.20,
    imagen: "https://picsum.photos/seed/libro-60/1000/1000",
    descripcion: "Maletas olvidadas guardan pistas y un inspector descubre su propia historia familiar."
  },
  {
    id: 61,
    titulo: "Entre los azulejos del patio",
    autor: "Noelia Fuentes",
    precio: 11.55,
    imagen: "https://picsum.photos/seed/libro-61/1000/1000",
    descripcion: "Un mosaico roto revela un mensaje que cambia la herencia de una familia."
  },
  {
    id: 62,
    titulo: "El viento en la escalera de caracol",
    autor: "Emilio Zamora",
    precio: 20.75,
    imagen: "https://picsum.photos/seed/libro-62/1000/1000",
    descripcion: "Una escalera antigua cruje y lleva a una azotea donde se decide un futuro."
  },
  {
    id: 63,
    titulo: "Crónicas de la librería sin reloj",
    autor: "Lorena Espinoza",
    precio: 24.90,
    imagen: "https://picsum.photos/seed/libro-63/1000/1000",
    descripcion: "En una librería detenida en el tiempo, un cliente aprende a perdonarse en silencio."
  },
  {
    id: 64,
    titulo: "La plaza de los paraguas rotos",
    autor: "Sebastián Quiroga",
    precio: 8.25,
    imagen: "https://picsum.photos/seed/libro-64/1000/1000",
    descripcion: "Paraguas rotos en una plaza cuentan la historia de una tormenta que nunca terminó."
  },
  {
    id: 65,
    titulo: "Los sueños del tranvía tardío",
    autor: "Alicia Montoya",
    precio: 16.95,
    imagen: "https://picsum.photos/seed/libro-65/1000/1000",
    descripcion: "Un tranvía atrasado reúne a desconocidos que comparten el mismo sueño recurrente."
  },
  {
    id: 66,
    titulo: "Bajo la sombra del nogal",
    autor: "Víctor Landa",
    precio: 32.00,
    imagen: "https://picsum.photos/seed/libro-66/1000/1000",
    descripcion: "Un nogal viejo marca el lugar donde un juramento infantil sigue vigente."
  },
  {
    id: 67,
    titulo: "Entre mapas y mareas",
    autor: "Patricia Soler",
    precio: 21.35,
    imagen: "https://picsum.photos/seed/libro-67/1000/1000",
    descripcion: "Una cartógrafa costera descubre que el mar borra caminos, pero no las promesas."
  },
  {
    id: 68,
    titulo: "El taller de los silencios útiles",
    autor: "Rafael Becerra",
    precio: 12.05,
    imagen: "https://picsum.photos/seed/libro-68/1000/1000",
    descripcion: "Un mecánico escucha más de lo que habla y por eso entiende lo que nadie ve."
  },
  {
    id: 69,
    titulo: "La ventana que daba a ninguna parte",
    autor: "Inés Olivares",
    precio: 18.60,
    imagen: "https://picsum.photos/seed/libro-69/1000/1000",
    descripcion: "Una ventana tapiada se abre sola y muestra un pasado que insiste en regresar."
  },
  {
    id: 70,
    titulo: "Crónicas del río sin nombre",
    autor: "Hugo Santillán",
    precio: 10.15,
    imagen: "https://picsum.photos/seed/libro-70/1000/1000",
    descripcion: "Un río sin nombre guarda leyendas y un poeta encuentra allí su voz verdadera."
  },
  {
    id: 71,
    titulo: "Los muros que aprendieron a hablar",
    autor: "Rebeca Nájera",
    precio: 23.05,
    imagen: "https://picsum.photos/seed/libro-71/1000/1000",
    descripcion: "Grafitis en un muro revelan un código y una arquitecta descifra su propia infancia."
  },
  {
    id: 72,
    titulo: "Bajo el techo de hojalata",
    autor: "Mateo Aldana",
    precio: 15.85,
    imagen: "https://picsum.photos/seed/libro-72/1000/1000",
    descripcion: "En una casa humilde, la lluvia golpea y obliga a contar verdades largamente guardadas."
  },
  {
    id: 73,
    titulo: "Entre el trigo y la niebla",
    autor: "Sara Quintana",
    precio: 29.95,
    imagen: "https://picsum.photos/seed/libro-73/1000/1000",
    descripcion: "Un agricultor persigue señales en la niebla para salvar la cosecha y su matrimonio."
  },
  {
    id: 74,
    titulo: "La canción del muelle vacío",
    autor: "Lautaro Castañeda",
    precio: 12.70,
    imagen: "https://picsum.photos/seed/libro-74/1000/1000",
    descripcion: "Un muelle vacío escucha una canción lejana y un marinero decide volver a casa."
  },
  {
    id: 75,
    titulo: "El cuervo de la azotea blanca",
    autor: "Cecilia Benítez",
    precio: 19.35,
    imagen: "https://picsum.photos/seed/libro-75/1000/1000",
    descripcion: "Un cuervo trae objetos perdidos y una niña entiende el valor de devolverlos."
  },
  {
    id: 76,
    titulo: "Crónicas de la panadería nocturna",
    autor: "Leandro Moya",
    precio: 8.90,
    imagen: "https://picsum.photos/seed/libro-76/1000/1000",
    descripcion: "Entre hornos encendidos, un panadero escucha confesiones y aprende a soltar el rencor."
  },
  {
    id: 77,
    titulo: "Bajo el puente del tranvía",
    autor: "Silvia Cardona",
    precio: 16.10,
    imagen: "https://picsum.photos/seed/libro-77/1000/1000",
    descripcion: "Un puente vibra con el tranvía y con una decisión que cambia dos familias."
  },
  {
    id: 78,
    titulo: "Entre cuerdas y estaciones",
    autor: "Martín Urrutia",
    precio: 24.10,
    imagen: "https://picsum.photos/seed/libro-78/1000/1000",
    descripcion: "Un guitarrista viaja por estaciones y recoge melodías que curan heridas antiguas."
  },
  {
    id: 79,
    titulo: "La tinta que no se secaba",
    autor: "Jimena Saavedra",
    precio: 11.25,
    imagen: "https://picsum.photos/seed/libro-79/1000/1000",
    descripcion: "Una tinta rebelde revela cartas falsas y una abogada descubre un fraude sentimental."
  },
  {
    id: 80,
    titulo: "Los pasos de la calle estrecha",
    autor: "Cristóbal Aranda",
    precio: 20.40,
    imagen: "https://picsum.photos/seed/libro-80/1000/1000",
    descripcion: "En una calle estrecha, cada paso suena distinto cuando alguien decide confesarse."
  },
  {
    id: 81,
    titulo: "Crónicas del cine sin butacas",
    autor: "Milagros Treviño",
    precio: 13.20,
    imagen: "https://picsum.photos/seed/libro-81/1000/1000",
    descripcion: "Un cine abandonado proyecta recuerdos y un proyeccionista recupera la esperanza."
  },
  {
    id: 82,
    titulo: "Bajo la luna de diciembre",
    autor: "Renato Pacheco",
    precio: 28.35,
    imagen: "https://picsum.photos/seed/libro-82/1000/1000",
    descripcion: "La luna de diciembre ilumina un pacto antiguo y una pareja aprende a escucharse."
  },
  {
    id: 83,
    titulo: "Entre el humo del café",
    autor: "Violeta Llorente",
    precio: 9.55,
    imagen: "https://picsum.photos/seed/libro-83/1000/1000",
    descripcion: "En un café pequeño, el humo dibuja figuras y despierta una reconciliación pendiente."
  },
  {
    id: 84,
    titulo: "El barco de los mensajes cortos",
    autor: "Gaspar Salcedo",
    precio: 17.90,
    imagen: "https://picsum.photos/seed/libro-84/1000/1000",
    descripcion: "Un barquito de papel lleva mensajes y une a dos adolescentes en ciudades distintas."
  },
  {
    id: 85,
    titulo: "La huella del zapato mojado",
    autor: "Bárbara Coronel",
    precio: 22.80,
    imagen: "https://picsum.photos/seed/libro-85/1000/1000",
    descripcion: "Una huella en el suelo conduce a un misterio doméstico y a una verdad incómoda."
  },
  {
    id: 86,
    titulo: "Crónicas del balcón sin flores",
    autor: "Arturo Ceballos",
    precio: 12.35,
    imagen: "https://picsum.photos/seed/libro-86/1000/1000",
    descripcion: "Un balcón sin flores aprende a florecer cuando una anciana vuelve a cantar."
  },
  {
    id: 87,
    titulo: "Entre campanarios y secretos",
    autor: "Daniela Baeza",
    precio: 30.50,
    imagen: "https://picsum.photos/seed/libro-87/1000/1000",
    descripcion: "Un campanario esconde una caja y un sacristán decide romper el silencio del pueblo."
  },
  {
    id: 88,
    titulo: "La piedra que guardaba calor",
    autor: "Nicolás Beltrán",
    precio: 10.80,
    imagen: "https://picsum.photos/seed/libro-88/1000/1000",
    descripcion: "Una piedra caliente en invierno desata una leyenda y una amistad improbable."
  },
  {
    id: 89,
    titulo: "Bajo el cartel del hostal",
    autor: "Lidia Santamaría",
    precio: 18.15,
    imagen: "https://picsum.photos/seed/libro-89/1000/1000",
    descripcion: "En un hostal de carretera, una huésped descubre pistas sobre su madre desaparecida."
  },
  {
    id: 90,
    titulo: "Entre la arena y el reloj",
    autor: "Eugenio Pareja",
    precio: 25.60,
    imagen: "https://picsum.photos/seed/libro-90/1000/1000",
    descripcion: "Un reloj de arena se rompe y obliga a un corredor a replantearse su vida."
  },
  {
    id: 91,
    titulo: "El cuaderno de la esquina sur",
    autor: "Florencia Salvatierra",
    precio: 9.10,
    imagen: "https://picsum.photos/seed/libro-91/1000/1000",
    descripcion: "Un cuaderno olvidado en la esquina sur revela sueños que nadie se animó a vivir."
  },
  {
    id: 92,
    titulo: "Crónicas del huerto compartido",
    autor: "Agustín Villalba",
    precio: 14.65,
    imagen: "https://picsum.photos/seed/libro-92/1000/1000",
    descripcion: "En un huerto comunitario, semillas y discusiones terminan convirtiéndose en perdón."
  },
  {
    id: 93,
    titulo: "Bajo la escalera de madera",
    autor: "Rosario Perdomo",
    precio: 21.95,
    imagen: "https://picsum.photos/seed/libro-93/1000/1000",
    descripcion: "Bajo una escalera, una caja de fotos revela una paternidad que nadie imaginaba."
  },
  {
    id: 94,
    titulo: "Entre la miel y el barro",
    autor: "Fabián Velasco",
    precio: 33.25,
    imagen: "https://picsum.photos/seed/libro-94/1000/1000",
    descripcion: "Un apicultor y una alfarera unen fuerzas para salvar su valle de la sequía."
  },
  {
    id: 95,
    titulo: "La carta que llegó sin sobre",
    autor: "Marisol Sarmiento",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-95/1000/1000",
    descripcion: "Una carta sin sobre aparece en la mesa y obliga a decir lo que dolía."
  },
  {
    id: 96,
    titulo: "Crónicas de la plaza encendida",
    autor: "Horacio Luján",
    precio: 17.65,
    imagen: "https://picsum.photos/seed/libro-96/1000/1000",
    descripcion: "La plaza se enciende de fiesta y un músico descubre que aún puede empezar de nuevo."
  },
  {
    id: 97,
    titulo: "Bajo el sonido del ascensor",
    autor: "Teresa Rangel",
    precio: 8.35,
    imagen: "https://picsum.photos/seed/libro-97/1000/1000",
    descripcion: "Un ascensor viejo se detiene y dos vecinos se ven obligados a hablar con honestidad."
  },
  {
    id: 98,
    titulo: "Entre tejados y golondrinas",
    autor: "Camilo Santoro",
    precio: 20.95,
    imagen: "https://picsum.photos/seed/libro-98/1000/1000",
    descripcion: "Golondrinas en los tejados anuncian cambios y un pintor enfrenta su miedo al fracaso."
  },
  {
    id: 99,
    titulo: "El reloj de la cocina azul",
    autor: "Amalia Briceño",
    precio: 26.90,
    imagen: "https://picsum.photos/seed/libro-99/1000/1000",
    descripcion: "En una cocina azul, un reloj marca horas distintas y revela un secreto familiar."
  },
  {
    id: 100,
    titulo: "Crónicas del muelle de madera",
    autor: "Ramiro Zúñiga",
    precio: 11.65,
    imagen: "https://picsum.photos/seed/libro-100/1000/1000",
    descripcion: "Un muelle de madera cruje con cada ola y con una decisión que nadie quiere tomar."
  },
  {
    id: 101,
    titulo: "Bajo el paraguas amarillo",
    autor: "Pilar Montalvo",
    precio: 15.35,
    imagen: "https://picsum.photos/seed/libro-101/1000/1000",
    descripcion: "Un paraguas amarillo se comparte en plena tormenta y nace una amistad inesperada."
  },
  {
    id: 102,
    titulo: "Entre cuadernos y luciérnagas",
    autor: "Iván De la Cruz",
    precio: 29.10,
    imagen: "https://picsum.photos/seed/libro-102/1000/1000",
    descripcion: "Luciérnagas en el campo inspiran a un profesor a escribir la verdad sobre su pasado."
  },
  {
    id: 103,
    titulo: "La tienda de los recuerdos pequeños",
    autor: "Verónica Aguirre",
    precio: 18.25,
    imagen: "https://picsum.photos/seed/libro-103/1000/1000",
    descripcion: "En una tienda minúscula, cada objeto tiene historia y una clienta aprende a soltar."
  },
  {
    id: 104,
    titulo: "Crónicas del camino de piedra",
    autor: "Benjamín Ocampo",
    precio: 12.15,
    imagen: "https://picsum.photos/seed/libro-104/1000/1000",
    descripcion: "Un camino de piedra conduce a un pueblo escondido y a una promesa incumplida."
  },
  {
    id: 105,
    titulo: "Bajo el perfume del romero",
    autor: "Gabriela Montero",
    precio: 9.80,
    imagen: "https://picsum.photos/seed/libro-105/1000/1000",
    descripcion: "El romero del patio despierta recuerdos y una madre decide hablar con su hijo."
  },
  {
    id: 106,
    titulo: "Entre el hierro y la luna",
    autor: "Saúl Montemayor",
    precio: 24.80,
    imagen: "https://picsum.photos/seed/libro-106/1000/1000",
    descripcion: "Un herrero forja una pieza imposible y con ella reconstruye la historia de su familia."
  },
  {
    id: 107,
    titulo: "La radio de las noches quietas",
    autor: "Helena Arriaga",
    precio: 16.55,
    imagen: "https://picsum.photos/seed/libro-107/1000/1000",
    descripcion: "Una radio antigua transmite mensajes y una locutora descubre a quién iban dirigidos."
  },
  {
    id: 108,
    titulo: "Crónicas del piso sin vecinos",
    autor: "Efraín Cornejo",
    precio: 21.15,
    imagen: "https://picsum.photos/seed/libro-108/1000/1000",
    descripcion: "En un edificio casi vacío, un inquilino escucha pasos y enfrenta su soledad."
  },
  {
    id: 109,
    titulo: "Bajo la mirada del gato negro",
    autor: "Ariadna Rivas",
    precio: 12.95,
    imagen: "https://picsum.photos/seed/libro-109/1000/1000",
    descripcion: "Un gato negro guía a una niña por callejones y la ayuda a encontrar a su abuelo."
  },
  {
    id: 110,
    titulo: "Entre la seda y el trueno",
    autor: "Darío Salinas",
    precio: 30.25,
    imagen: "https://picsum.photos/seed/libro-110/1000/1000",
    descripcion: "Una costurera cose en silencio mientras el trueno anuncia cambios inevitables en su vida."
  },
  {
    id: 111,
    titulo: "El tren de los lunes eternos",
    autor: "Luna Calderón",
    precio: 10.25,
    imagen: "https://picsum.photos/seed/libro-111/1000/1000",
    descripcion: "En un tren de lunes, un oficinista descubre que puede elegir otro destino."
  },
  {
    id: 112,
    titulo: "Crónicas del estadio vacío",
    autor: "Marcos Llerena",
    precio: 17.35,
    imagen: "https://picsum.photos/seed/libro-112/1000/1000",
    descripcion: "Un cuidador del estadio escucha ecos de victorias y enfrenta una derrota personal."
  },
  {
    id: 113,
    titulo: "Bajo el toldo del mercado",
    autor: "Selene Guardado",
    precio: 22.55,
    imagen: "https://picsum.photos/seed/libro-113/1000/1000",
    descripcion: "Bajo un toldo, un intercambio de frutas destapa un parentesco que nadie esperaba."
  },
  {
    id: 114,
    titulo: "Entre lámparas y calendarios",
    autor: "Camilo Ferreira",
    precio: 14.05,
    imagen: "https://picsum.photos/seed/libro-114/1000/1000",
    descripcion: "Un coleccionista de calendarios aprende a vivir el presente al perder su fecha favorita."
  },
  {
    id: 115,
    titulo: "La plaza donde duerme el eco",
    autor: "Olivia Castaño",
    precio: 9.95,
    imagen: "https://picsum.photos/seed/libro-115/1000/1000",
    descripcion: "En una plaza silenciosa, el eco despierta y guía a un actor a su verdad."
  },
  {
    id: 116,
    titulo: "Crónicas del comedor de invierno",
    autor: "Hernán Azuara",
    precio: 28.70,
    imagen: "https://picsum.photos/seed/libro-116/1000/1000",
    descripcion: "Un comedor comunitario alimenta cuerpos y anima a una voluntaria a sanar su pena."
  },
  {
    id: 117,
    titulo: "Bajo el techo del museo",
    autor: "Regina Lobo",
    precio: 18.95,
    imagen: "https://picsum.photos/seed/libro-117/1000/1000",
    descripcion: "Una guía de museo descubre una pintura falsa y con ella una traición familiar."
  },
  {
    id: 118,
    titulo: "Entre el humo del asado",
    autor: "Néstor Palacios",
    precio: 12.55,
    imagen: "https://picsum.photos/seed/libro-118/1000/1000",
    descripcion: "Una reunión familiar se tensa y un secreto sale a la luz entre risas y humo."
  },
  {
    id: 119,
    titulo: "El faro de las mareas lentas",
    autor: "Catalina Paredes",
    precio: 24.55,
    imagen: "https://picsum.photos/seed/libro-119/1000/1000",
    descripcion: "Mareas lentas traen objetos y un farero descubre que no estaba tan solo."
  },
  {
    id: 120,
    titulo: "Crónicas del puente de hierro",
    autor: "Bautista Aguado",
    precio: 11.85,
    imagen: "https://picsum.photos/seed/libro-120/1000/1000",
    descripcion: "En un puente de hierro, una ciclista encuentra una nota que cambia su ruta."
  },
  {
    id: 121,
    titulo: "Bajo el frescor del aljibe",
    autor: "Amparo Funes",
    precio: 19.10,
    imagen: "https://picsum.photos/seed/libro-121/1000/1000",
    descripcion: "Un aljibe escondido guarda un cofre y una joven decide protegerlo del olvido."
  },
  {
    id: 122,
    titulo: "Entre paraguas y estaciones",
    autor: "Samuel Valdés",
    precio: 26.10,
    imagen: "https://picsum.photos/seed/libro-122/1000/1000",
    descripcion: "En una estación lluviosa, dos paraguas se cruzan y nace una complicidad callada."
  },
  {
    id: 123,
    titulo: "La calle de las persianas verdes",
    autor: "Maite Cifuentes",
    precio: 8.15,
    imagen: "https://picsum.photos/seed/libro-123/1000/1000",
    descripcion: "Persianas verdes esconden miradas y una niña descubre la historia real de su abuela."
  },
  {
    id: 124,
    titulo: "Crónicas del barrio de arriba",
    autor: "Ezequiel Paredón",
    precio: 15.95,
    imagen: "https://picsum.photos/seed/libro-124/1000/1000",
    descripcion: "El barrio de arriba se divide y un mediador aprende que escuchar es un acto valiente."
  },
  {
    id: 125,
    titulo: "Bajo el sonido de la lluvia fina",
    autor: "Nadia Peñalosa",
    precio: 23.30,
    imagen: "https://picsum.photos/seed/libro-125/1000/1000",
    descripcion: "La lluvia fina cae constante y un músico encuentra la melodía que buscaba desde niño."
  },
  {
    id: 126,
    titulo: "Entre salones y escalones",
    autor: "Rodrigo Ledesma",
    precio: 12.20,
    imagen: "https://picsum.photos/seed/libro-126/1000/1000",
    descripcion: "Un edificio antiguo cruje y un portero descubre una herencia escondida en su rutina."
  },
  {
    id: 127,
    titulo: "El cuaderno de la estación pequeña",
    autor: "Aurelia Portillo",
    precio: 18.35,
    imagen: "https://picsum.photos/seed/libro-127/1000/1000",
    descripcion: "En una estación pequeña, un cuaderno revela un romance que cambió un linaje."
  },
  {
    id: 128,
    titulo: "Crónicas del sendero de pinos",
    autor: "Ulises Carranza",
    precio: 31.75,
    imagen: "https://picsum.photos/seed/libro-128/1000/1000",
    descripcion: "Un sendero de pinos lleva a un refugio y a una conversación que lo cura todo."
  },
  {
    id: 129,
    titulo: "Bajo la cuerda del tendedero",
    autor: "Gloria Aparicio",
    precio: 10.95,
    imagen: "https://picsum.photos/seed/libro-129/1000/1000",
    descripcion: "Entre ropa tendida, aparecen cartas ocultas y un matrimonio aprende a empezar otra vez."
  },
  {
    id: 130,
    titulo: "Entre el barro y las luciérnagas",
    autor: "Felipe Sainz",
    precio: 20.30,
    imagen: "https://picsum.photos/seed/libro-130/1000/1000",
    descripcion: "En el camino embarrado, luciérnagas guían a un ciclista hacia una decisión valiente."
  },
  {
    id: 131,
    titulo: "La biblioteca de los pasos leves",
    autor: "Miriam Quezada",
    precio: 27.95,
    imagen: "https://picsum.photos/seed/libro-131/1000/1000",
    descripcion: "Una bibliotecaria sigue pasos leves y halla un escondite con cartas de otra época."
  },
  {
    id: 132,
    titulo: "Crónicas del reloj municipal",
    autor: "Anselmo Villar",
    precio: 12.35,
    imagen: "https://picsum.photos/seed/libro-132/1000/1000",
    descripcion: "El reloj municipal se detiene y el pueblo aprende a escucharse sin prisa."
  },
  {
    id: 133,
    titulo: "Bajo el aroma del pan tostado",
    autor: "Sonia Alcázar",
    precio: 9.65,
    imagen: "https://picsum.photos/seed/libro-133/1000/1000",
    descripcion: "El pan tostado de la mañana trae recuerdos y una hija decide reconciliarse."
  },
  {
    id: 134,
    titulo: "Entre vitrinas y mareas",
    autor: "Leónidas Tovar",
    precio: 24.95,
    imagen: "https://picsum.photos/seed/libro-134/1000/1000",
    descripcion: "Un anticuario costero vende un reloj y descubre que pertenecía a su abuelo."
  },
  {
    id: 135,
    titulo: "El pasaje de las risas guardadas",
    autor: "Carmen Varela",
    precio: 16.75,
    imagen: "https://picsum.photos/seed/libro-135/1000/1000",
    descripcion: "Risas grabadas en cintas viejas devuelven vida a un pasaje que estaba muriendo."
  },
  {
    id: 136,
    titulo: "Crónicas del café de la esquina",
    autor: "Ariel Mena",
    precio: 11.15,
    imagen: "https://picsum.photos/seed/libro-136/1000/1000",
    descripcion: "En el café de la esquina, un camarero aprende a escuchar y cambia su destino."
  },
  {
    id: 137,
    titulo: "Bajo el cristal empañado",
    autor: "Lara Sepúlveda",
    precio: 19.55,
    imagen: "https://picsum.photos/seed/libro-137/1000/1000",
    descripcion: "Un cristal empañado dibuja pistas y una científica descubre un error que la persigue."
  },
  {
    id: 138,
    titulo: "Entre bicicletas y campanas",
    autor: "César Valdivia",
    precio: 29.35,
    imagen: "https://picsum.photos/seed/libro-138/1000/1000",
    descripcion: "Una bicicleta antigua lleva a un campanario y a una promesa que aún late."
  },
  {
    id: 139,
    titulo: "La azotea de los globos perdidos",
    autor: "Josefina Luján",
    precio: 12.90,
    imagen: "https://picsum.photos/seed/libro-139/1000/1000",
    descripcion: "En una azotea, globos perdidos vuelven y una niña aprende a despedirse sin miedo."
  },
  {
    id: 140,
    titulo: "Crónicas del taller de bicicletas",
    autor: "Matías Corral",
    precio: 17.25,
    imagen: "https://picsum.photos/seed/libro-140/1000/1000",
    descripcion: "Un taller de bicicletas une a vecinos y revela un secreto de juventud del mecánico."
  },
  {
    id: 141,
    titulo: "Bajo el cielo de madera",
    autor: "Ainhoa Patiño",
    precio: 21.10,
    imagen: "https://picsum.photos/seed/libro-141/1000/1000",
    descripcion: "Un techo de madera cruje y obliga a una familia a rehacer sus acuerdos."
  },
  {
    id: 142,
    titulo: "Entre sombras y girasoles",
    autor: "Edmundo Santoro",
    precio: 8.55,
    imagen: "https://picsum.photos/seed/libro-142/1000/1000",
    descripcion: "Girasoles en un patio sombreado enseñan a un viudo a volver a sonreír."
  },
  {
    id: 143,
    titulo: "La ruta de las estaciones pequeñas",
    autor: "Paloma Ríos",
    precio: 24.20,
    imagen: "https://picsum.photos/seed/libro-143/1000/1000",
    descripcion: "Un viaje por estaciones pequeñas revela un secreto familiar guardado en billetes viejos."
  },
  {
    id: 144,
    titulo: "Crónicas de la esquina mojada",
    autor: "Tomás Larralde",
    precio: 13.90,
    imagen: "https://picsum.photos/seed/libro-144/1000/1000",
    descripcion: "Una esquina mojada guarda huellas y un policía cansado encuentra una verdad simple."
  },
  {
    id: 145,
    titulo: "Bajo el abrigo prestado",
    autor: "Claudia Manrique",
    precio: 18.05,
    imagen: "https://picsum.photos/seed/libro-145/1000/1000",
    descripcion: "Un abrigo prestado contiene un bolsillo oculto y una estudiante descubre una carta."
  },
  {
    id: 146,
    titulo: "Entre hornos y madrugada",
    autor: "Eloy Ibarra",
    precio: 30.10,
    imagen: "https://picsum.photos/seed/libro-146/1000/1000",
    descripcion: "En la madrugada, el pan se hornea y un secreto se confiesa sin testigos."
  },
  {
    id: 147,
    titulo: "El muelle de las promesas rotas",
    autor: "Rocío Casanova",
    precio: 12.15,
    imagen: "https://picsum.photos/seed/libro-147/1000/1000",
    descripcion: "Un muelle guarda promesas rotas y una marinera decide regresar para cumplir la suya."
  },
  {
    id: 148,
    titulo: "Crónicas del barrio de sal",
    autor: "Leopoldo Montalbán",
    precio: 20.60,
    imagen: "https://picsum.photos/seed/libro-148/1000/1000",
    descripcion: "En un barrio salino, una maestra descubre por qué el mar se llevó tantos nombres."
  },
  {
    id: 149,
    titulo: "Bajo la lámpara del pasillo",
    autor: "Rita Alvarado",
    precio: 9.35,
    imagen: "https://picsum.photos/seed/libro-149/1000/1000",
    descripcion: "Una lámpara parpadea y un vecino introvertido encuentra valor para pedir ayuda."
  },
  {
    id: 150,
    titulo: "Entre cuerdas de tender",
    autor: "Gael Santacruz",
    precio: 26.55,
    imagen: "https://picsum.photos/seed/libro-150/1000/1000",
    descripcion: "Cuerdas de tender sostienen cartas escondidas y un edificio aprende a convivir."
  },
  {
    id: 151,
    titulo: "La montaña de los silbidos",
    autor: "Ariadna Maturana",
    precio: 14.95,
    imagen: "https://picsum.photos/seed/libro-151/1000/1000",
    descripcion: "Silbidos en la montaña guían a un excursionista hacia un refugio que nadie conocía."
  },
  {
    id: 152,
    titulo: "Crónicas del reloj de arena",
    autor: "Humberto Zavala",
    precio: 19.85,
    imagen: "https://picsum.photos/seed/libro-152/1000/1000",
    descripcion: "Un reloj de arena se quiebra y un entrenador aprende a no correr siempre."
  },
  {
    id: 153,
    titulo: "Bajo el alféizar de piedra",
    autor: "Berta Lozano",
    precio: 23.95,
    imagen: "https://picsum.photos/seed/libro-153/1000/1000",
    descripcion: "Bajo un alféizar de piedra, una carta antigua revela una adopción silenciada."
  },
  {
    id: 154,
    titulo: "Entre murales y suspiros",
    autor: "Ciro Mendieta",
    precio: 12.70,
    imagen: "https://picsum.photos/seed/libro-154/1000/1000",
    descripcion: "Un mural nuevo provoca suspiros y una artista decide enfrentar a su antiguo mentor."
  },
  {
    id: 155,
    titulo: "La barca de los cuentos breves",
    autor: "Marina Armenta",
    precio: 28.20,
    imagen: "https://picsum.photos/seed/libro-155/1000/1000",
    descripcion: "Una barca recorre un lago y cada cuento breve cura a quien lo escucha."
  },
  {
    id: 156,
    titulo: "Crónicas del patio de limoneros",
    autor: "Norberto Saénz",
    precio: 10.75,
    imagen: "https://picsum.photos/seed/libro-156/1000/1000",
    descripcion: "Limoneros en flor despiertan recuerdos y un hermano mayor decide pedir perdón."
  },
  {
    id: 157,
    titulo: "Bajo la sombra del campanario",
    autor: "Elsa Cañete",
    precio: 16.25,
    imagen: "https://picsum.photos/seed/libro-157/1000/1000",
    descripcion: "La sombra del campanario cubre una plaza y una joven descubre un secreto del cura."
  },
  {
    id: 158,
    titulo: "Entre avenidas y cometas",
    autor: "Teodoro Almagro",
    precio: 32.15,
    imagen: "https://picsum.photos/seed/libro-158/1000/1000",
    descripcion: "Cometas sobre la avenida inspiran a un publicista a renunciar y buscar su calma."
  },
  {
    id: 159,
    titulo: "El umbral de las habitaciones cerradas",
    autor: "María José Peralta",
    precio: 12.05,
    imagen: "https://picsum.photos/seed/libro-159/1000/1000",
    descripcion: "Un umbral prohibido se abre y una familia enfrenta lo que escondía por vergüenza."
  },
  {
    id: 160,
    titulo: "Crónicas del tranvía de verano",
    autor: "Brenda Iriarte",
    precio: 18.90,
    imagen: "https://picsum.photos/seed/libro-160/1000/1000",
    descripcion: "En un tranvía de verano, un anciano comparte un consejo que salva una amistad."
  },
  {
    id: 161,
    titulo: "Bajo el rumor del molino",
    autor: "Cayetano Lobo",
    precio: 24.35,
    imagen: "https://picsum.photos/seed/libro-161/1000/1000",
    descripcion: "El molino suena de noche y una historiadora descubre una estafa antigua del pueblo."
  },
  {
    id: 162,
    titulo: "Entre el vidrio y la lluvia",
    autor: "Noemí Santander",
    precio: 9.25,
    imagen: "https://picsum.photos/seed/libro-162/1000/1000",
    descripcion: "La lluvia golpea el vidrio y una pareja aprende a hablar sin herirse."
  },
  {
    id: 163,
    titulo: "La senda de las hojas rojas",
    autor: "Baltasar Viana",
    precio: 21.85,
    imagen: "https://picsum.photos/seed/libro-163/1000/1000",
    descripcion: "Hojas rojas marcan una senda y un niño encuentra el valor de despedirse."
  },
  {
    id: 164,
    titulo: "Crónicas del teatro apagado",
    autor: "Alicia Urdaneta",
    precio: 14.55,
    imagen: "https://picsum.photos/seed/libro-164/1000/1000",
    descripcion: "Un teatro apagado vuelve a encenderse y una actriz recupera la fe en sí misma."
  },
  {
    id: 165,
    titulo: "Bajo el rumor de la fuente",
    autor: "Ismael Andrada",
    precio: 27.35,
    imagen: "https://picsum.photos/seed/libro-165/1000/1000",
    descripcion: "Una fuente murmura nombres y un viajero comprende por qué huyó de su ciudad."
  },
  {
    id: 166,
    titulo: "Entre alfileres y terciopelo",
    autor: "Rina Castelli",
    precio: 12.80,
    imagen: "https://picsum.photos/seed/libro-166/1000/1000",
    descripcion: "Una modista cose terciopelo y descubre una nota escondida en un vestido antiguo."
  },
  {
    id: 167,
    titulo: "El piso de las puertas azules",
    autor: "Santiago Lince",
    precio: 19.40,
    imagen: "https://picsum.photos/seed/libro-167/1000/1000",
    descripcion: "Puertas azules esconden vecinos extraños y un joven aprende a pedir perdón a tiempo."
  },
  {
    id: 168,
    titulo: "Crónicas del sendero nocturno",
    autor: "Amanda Bermejo",
    precio: 33.80,
    imagen: "https://picsum.photos/seed/libro-168/1000/1000",
    descripcion: "Un sendero nocturno revela luciérnagas y un guardia forestal enfrenta su propio miedo."
  },
  {
    id: 169,
    titulo: "Bajo el mantel de cuadros",
    autor: "Rodolfo Arrieta",
    precio: 10.45,
    imagen: "https://picsum.photos/seed/libro-169/1000/1000",
    descripcion: "Un mantel de cuadros oculta fotografías y una familia decide hablar con la verdad."
  },
  {
    id: 170,
    titulo: "Entre el puerto y la memoria",
    autor: "Eugenia Cárdenas",
    precio: 22.30,
    imagen: "https://picsum.photos/seed/libro-170/1000/1000",
    descripcion: "En el puerto, una carta mojada devuelve memoria a un hombre que la había perdido."
  },
  {
    id: 171,
    titulo: "La plaza de las sillas vacías",
    autor: "Damián Gallego",
    precio: 15.20,
    imagen: "https://picsum.photos/seed/libro-171/1000/1000",
    descripcion: "Sillas vacías en la plaza guardan historias y un jubilado aprende a empezar de nuevo."
  },
  {
    id: 172,
    titulo: "Crónicas del bosque de niebla",
    autor: "Lourdes Castrillo",
    precio: 29.05,
    imagen: "https://picsum.photos/seed/libro-172/1000/1000",
    descripcion: "En un bosque de niebla, una exploradora encuentra señales de una expedición perdida."
  },
  {
    id: 173,
    titulo: "Bajo el brillo de la herrería",
    autor: "Manuel Utrera",
    precio: 12.20,
    imagen: "https://picsum.photos/seed/libro-173/1000/1000",
    descripcion: "Chispas en la herrería iluminan una confesión y un aprendiz decide no huir."
  },
  {
    id: 174,
    titulo: "Entre el humo del tren",
    autor: "Celia Vicuña",
    precio: 18.75,
    imagen: "https://picsum.photos/seed/libro-174/1000/1000",
    descripcion: "El humo del tren borra despedidas y una viajera promete volver para cerrar heridas."
  },
  {
    id: 175,
    titulo: "El farol de las noches claras",
    autor: "Pascual Arcos",
    precio: 24.65,
    imagen: "https://picsum.photos/seed/libro-175/1000/1000",
    descripcion: "Un farol guía a caminantes y un vigilante descubre quién dejaba flores cada madrugada."
  },
  {
    id: 176,
    titulo: "Crónicas del canal silencioso",
    autor: "Micaela Gorostiaga",
    precio: 9.75,
    imagen: "https://picsum.photos/seed/libro-176/1000/1000",
    descripcion: "Un canal silencioso refleja cartas y una remera comprende que debe volver a casa."
  },
  {
    id: 177,
    titulo: "Bajo la sombra del mercado viejo",
    autor: "Ramón Lafuente",
    precio: 16.35,
    imagen: "https://picsum.photos/seed/libro-177/1000/1000",
    descripcion: "El mercado viejo cierra y un frutero revela por fin su sueño de juventud."
  },
  {
    id: 178,
    titulo: "Entre el trigo y la canción",
    autor: "Cándida Reinoso",
    precio: 31.40,
    imagen: "https://picsum.photos/seed/libro-178/1000/1000",
    descripcion: "Una canción de cosecha une a vecinos y una viuda aprende a aceptar compañía."
  },
  {
    id: 179,
    titulo: "La calle del olor a lluvia",
    autor: "Benito Alarcón",
    precio: 12.55,
    imagen: "https://picsum.photos/seed/libro-179/1000/1000",
    descripcion: "En una calle con olor a lluvia, un niño encuentra una carta y cambia su historia."
  },
  {
    id: 180,
    titulo: "Crónicas del balcón encalado",
    autor: "Elsa Mayorga",
    precio: 20.90,
    imagen: "https://picsum.photos/seed/libro-180/1000/1000",
    descripcion: "Un balcón encalado guarda una caja y una joven descubre el oficio secreto de su madre."
  },
  {
    id: 181,
    titulo: "Bajo las cuerdas del violín",
    autor: "Ángel Rentería",
    precio: 11.15,
    imagen: "https://picsum.photos/seed/libro-181/1000/1000",
    descripcion: "Un violín desafina y su dueño comprende que debe perdonarse para volver a tocar."
  },
  {
    id: 182,
    titulo: "Entre escaleras y retratos",
    autor: "Natalia Orozco",
    precio: 27.85,
    imagen: "https://picsum.photos/seed/libro-182/1000/1000",
    descripcion: "Retratos en una escalera revelan ausencias y un heredero decide compartir lo que tiene."
  },
  {
    id: 183,
    titulo: "La casa del patio redondo",
    autor: "Lorenzo Palau",
    precio: 14.10,
    imagen: "https://picsum.photos/seed/libro-183/1000/1000",
    descripcion: "Un patio redondo reúne voces y una arquitecta entiende por qué siempre evitó volver."
  },
  {
    id: 184,
    titulo: "Crónicas del kiosco de revistas",
    autor: "Marina Peiró",
    precio: 9.05,
    imagen: "https://picsum.photos/seed/libro-184/1000/1000",
    descripcion: "En un kiosco, revistas viejas traen pistas y un vendedor recupera su autoestima."
  },
  {
    id: 185,
    titulo: "Bajo el cielo de los cables",
    autor: "Germán Somoza",
    precio: 18.35,
    imagen: "https://picsum.photos/seed/libro-185/1000/1000",
    descripcion: "Cables enredados arriba recuerdan la ciudad y un electricista aprende a soltar el miedo."
  },
  {
    id: 186,
    titulo: "Entre fogones y relatos",
    autor: "Celia Ardanaz",
    precio: 22.15,
    imagen: "https://picsum.photos/seed/libro-186/1000/1000",
    descripcion: "Un fogón encendido reúne relatos y una cocinera descubre su verdadero origen."
  },
  {
    id: 187,
    titulo: "El sendero de las piedras tibias",
    autor: "Julián Echeverría",
    precio: 30.00,
    imagen: "https://picsum.photos/seed/libro-187/1000/1000",
    descripcion: "Piedras tibias marcan el sendero y un caminante aprende a no huir de su casa."
  },
  {
    id: 188,
    titulo: "Crónicas del lago sin reflejo",
    autor: "Zulema Porras",
    precio: 12.95,
    imagen: "https://picsum.photos/seed/libro-188/1000/1000",
    descripcion: "Un lago sin reflejo guarda un misterio y una bióloga decide romper un pacto."
  },
  {
    id: 189,
    titulo: "Bajo la mirada del retrato",
    autor: "Héctor Villaseñor",
    precio: 16.85,
    imagen: "https://picsum.photos/seed/libro-189/1000/1000",
    descripcion: "Un retrato cambia de expresión y un restaurador descubre una carta detrás del marco."
  },
  {
    id: 190,
    titulo: "Entre el puerto y la neblina",
    autor: "Ágata Roldán",
    precio: 25.35,
    imagen: "https://picsum.photos/seed/libro-190/1000/1000",
    descripcion: "La neblina del puerto oculta señales y una capitana decide confiar en su tripulación."
  },
  {
    id: 191,
    titulo: "La escalera de los pasos lentos",
    autor: "Ciro Aramayo",
    precio: 10.55,
    imagen: "https://picsum.photos/seed/libro-191/1000/1000",
    descripcion: "Una escalera obliga a ir despacio y un joven aprende a escuchar a su padre."
  },
  {
    id: 192,
    titulo: "Crónicas del barrio de los geranios",
    autor: "Ingrid Sosa",
    precio: 19.10,
    imagen: "https://picsum.photos/seed/libro-192/1000/1000",
    descripcion: "Geranios en balcones anuncian cambios y una vecina decide perdonar una traición."
  },
  {
    id: 193,
    titulo: "Bajo el rumor del autobús",
    autor: "Hernando Lince",
    precio: 13.35,
    imagen: "https://picsum.photos/seed/libro-193/1000/1000",
    descripcion: "En el autobús de la mañana, un mensaje equivocado cambia dos vidas de lugar."
  },
  {
    id: 194,
    titulo: "Entre naranjos y tejas",
    autor: "Lea Santibáñez",
    precio: 28.15,
    imagen: "https://picsum.photos/seed/libro-194/1000/1000",
    descripcion: "Naranjos junto a tejas viejas guardan secretos y una nieta decide restaurar la casa."
  },
  {
    id: 195,
    titulo: "El buzón de las cartas tardías",
    autor: "Sergio Patiño",
    precio: 11.90,
    imagen: "https://picsum.photos/seed/libro-195/1000/1000",
    descripcion: "Un buzón recibe cartas tardías y una cartera descubre por qué siempre regresaban."
  },
  {
    id: 196,
    titulo: "Crónicas del parque de otoño",
    autor: "Ariana Montalbán",
    precio: 16.30,
    imagen: "https://picsum.photos/seed/libro-196/1000/1000",
    descripcion: "En el parque otoñal, hojas caen y un maestro aprende a despedirse de su clase."
  },
  {
    id: 197,
    titulo: "Bajo el techo del vagón",
    autor: "Roque Vidal",
    precio: 23.70,
    imagen: "https://picsum.photos/seed/libro-197/1000/1000",
    descripcion: "En un vagón, un desconocido cuenta su historia y una médica aprende a soltar control."
  },
  {
    id: 198,
    titulo: "Entre la cal y el mar",
    autor: "Yolanda Beristain",
    precio: 9.55,
    imagen: "https://picsum.photos/seed/libro-198/1000/1000",
    descripcion: "Una casa encalada frente al mar guarda un diario y una nieta descubre un amor prohibido."
  },
  {
    id: 199,
    titulo: "La esquina de los saludos cortos",
    autor: "César Monteverde",
    precio: 18.80,
    imagen: "https://picsum.photos/seed/libro-199/1000/1000",
    descripcion: "Saludos cortos en una esquina esconden cariño y un taxista aprende a pedir disculpas."
  },
  {
    id: 200,
    titulo: "Crónicas del ático con lluvia",
    autor: "Lidia Etxeberria",
    precio: 26.45,
    imagen: "https://picsum.photos/seed/libro-200/1000/1000",
    descripcion: "Un ático se moja y una escritora encuentra un manuscrito que cambia su novela."
  },
  {
    id: 201,
    titulo: "Bajo el puente de ladrillo",
    autor: "Ramiro Salvat",
    precio: 12.10,
    imagen: "https://picsum.photos/seed/libro-201/1000/1000",
    descripcion: "Bajo un puente de ladrillo, un niño halla una caja y entiende el valor de compartir."
  },
  {
    id: 202,
    titulo: "Entre cuerdas y luceros",
    autor: "Carmen Castañeda",
    precio: 20.25,
    imagen: "https://picsum.photos/seed/libro-202/1000/1000",
    descripcion: "Un festival de barrio une luceros y canciones, y una cantante encuentra su hogar."
  },
  {
    id: 203,
    titulo: "La ruta de los trenes dormidos",
    autor: "Baltasar Monzón",
    precio: 29.50,
    imagen: "https://picsum.photos/seed/libro-203/1000/1000",
    descripcion: "Trenes dormidos en un taller revelan un sabotaje y un ingeniero decide hablar."
  },
  {
    id: 204,
    titulo: "Crónicas de la panera vacía",
    autor: "Nora Salcedo",
    precio: 9.20,
    imagen: "https://picsum.photos/seed/libro-204/1000/1000",
    descripcion: "Una panera vacía enciende sospechas y una familia descubre quién estaba pasando hambre."
  },
  {
    id: 205,
    titulo: "Bajo el rumor de la lluvia azul",
    autor: "Fausto Cárdenas",
    precio: 17.60,
    imagen: "https://picsum.photos/seed/libro-205/1000/1000",
    descripcion: "La lluvia azul de un atardecer inspira a un pintor a confesar un engaño."
  },
  {
    id: 206,
    titulo: "Entre bodegas y marejadas",
    autor: "Leticia Falcón",
    precio: 24.75,
    imagen: "https://picsum.photos/seed/libro-206/1000/1000",
    descripcion: "En bodegas del puerto, una marejada descubre un cargamento y una deuda antigua."
  },
  {
    id: 207,
    titulo: "El pasillo de los cuadros torcidos",
    autor: "Dionisio Paredes",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-207/1000/1000",
    descripcion: "Cuadros torcidos señalan una habitación oculta y un niño descubre el secreto de su tío."
  },
  {
    id: 208,
    titulo: "Crónicas del patio de los jazmines",
    autor: "María Fernanda Lugo",
    precio: 19.95,
    imagen: "https://picsum.photos/seed/libro-208/1000/1000",
    descripcion: "Jazmines en la noche devuelven calma y una vecina decide ayudar sin ser vista."
  },
  {
    id: 209,
    titulo: "Bajo el sol de los tejados viejos",
    autor: "Estela Pantoja",
    precio: 28.95,
    imagen: "https://picsum.photos/seed/libro-209/1000/1000",
    descripcion: "Tejados viejos crujen al sol y un albañil descubre una carta entre tejas."
  },
  {
    id: 210,
    titulo: "Entre el río y la ventana",
    autor: "Salvador Ugarte",
    precio: 10.35,
    imagen: "https://picsum.photos/seed/libro-210/1000/1000",
    descripcion: "Un río bajo la ventana trae objetos y una costurera reconoce uno como suyo."
  },
  {
    id: 211,
    titulo: "La azotea del viento tibio",
    autor: "Berenice Olmos",
    precio: 22.65,
    imagen: "https://picsum.photos/seed/libro-211/1000/1000",
    descripcion: "El viento tibio en la azotea trae confesiones y una pareja decide empezar de cero."
  },
  {
    id: 212,
    titulo: "Crónicas del espejo empañado",
    autor: "Gustavo Perales",
    precio: 14.25,
    imagen: "https://picsum.photos/seed/libro-212/1000/1000",
    descripcion: "Un espejo empañado dibuja nombres y un terapeuta descubre un secreto de su infancia."
  },
  {
    id: 213,
    titulo: "Bajo el eco del túnel",
    autor: "Alma Cebreros",
    precio: 18.05,
    imagen: "https://picsum.photos/seed/libro-213/1000/1000",
    descripcion: "En un túnel, el eco repite una frase y un joven entiende a quién pertenecía."
  },
  {
    id: 214,
    titulo: "Entre campanas del mediodía",
    autor: "Rafaelina Otero",
    precio: 31.25,
    imagen: "https://picsum.photos/seed/libro-214/1000/1000",
    descripcion: "Campanas del mediodía anuncian un cambio y una alcaldesa decide revelar la verdad."
  },
  {
    id: 215,
    titulo: "El muelle de los nombres pequeños",
    autor: "Tadeo Pimentel",
    precio: 12.75,
    imagen: "https://picsum.photos/seed/libro-215/1000/1000",
    descripcion: "En el muelle, nombres pequeños tallados en madera devuelven una amistad olvidada."
  },
  {
    id: 216,
    titulo: "Crónicas del huerto de invierno",
    autor: "Claudina Gaitán",
    precio: 20.55,
    imagen: "https://picsum.photos/seed/libro-216/1000/1000",
    descripcion: "Un huerto de invierno resiste y una familia aprende a sostenerse con paciencia."
  },
  {
    id: 217,
    titulo: "Bajo la nieve del callejón",
    autor: "Octavio Baeza",
    precio: 9.80,
    imagen: "https://picsum.photos/seed/libro-217/1000/1000",
    descripcion: "Nieve en el callejón borra huellas y un cartero descubre una carta nunca entregada."
  },
  {
    id: 218,
    titulo: "Entre el rumor y la quietud",
    autor: "Adela Soria",
    precio: 17.95,
    imagen: "https://picsum.photos/seed/libro-218/1000/1000",
    descripcion: "Entre rumor y quietud, una cantante aprende a callar para escuchar su propio corazón."
  },
  {
    id: 219,
    titulo: "La lámpara del cuarto de arriba",
    autor: "Félix Salvatierra",
    precio: 25.10,
    imagen: "https://picsum.photos/seed/libro-219/1000/1000",
    descripcion: "Una lámpara del cuarto de arriba revela sombras y un niño descubre la verdad familiar."
  },
  {
    id: 220,
    titulo: "Crónicas del amanecer en silencio",
    autor: "Josefa Cañadas",
    precio: 13.45,
    imagen: "https://picsum.photos/seed/libro-220/1000/1000",
    descripcion: "Un amanecer en silencio reúne a vecinos y una despedida se vuelve un nuevo comienzo."
  },
  {
    id: 221,
    titulo: "Bajo el puente de la mañana",
    autor: "Mariana Figueroa",
    precio: 12.30,
    imagen: "https://picsum.photos/seed/libro-221/1000/1000",
    descripcion: "Al amanecer, un puente reúne a extraños y revela un secreto guardado por años."
  },
  {
    id: 222,
    titulo: "Crónicas del barrio del viento",
    autor: "Joaquín Ledesma",
    precio: 19.85,
    imagen: "https://picsum.photos/seed/libro-222/1000/1000",
    descripcion: "En calles ventosas, un cartero descubre cartas perdidas que cambian varias vidas."
  },
  {
    id: 223,
    titulo: "Entre faroles y llovizna",
    autor: "Catalina Montemayor",
    precio: 9.40,
    imagen: "https://picsum.photos/seed/libro-223/1000/1000",
    descripcion: "La llovizna cae suave y un farol encendido guía una decisión difícil pero necesaria."
  },
  {
    id: 224,
    titulo: "La ruta de las ventanas abiertas",
    autor: "Héctor Arriaga",
    precio: 24.10,
    imagen: "https://picsum.photos/seed/libro-224/1000/1000",
    descripcion: "Un caminante sigue ventanas abiertas y encuentra una comunidad que lo esperaba sin saberlo."
  },
  {
    id: 225,
    titulo: "El cuaderno de la lluvia lenta",
    autor: "Sofía Montalvo",
    precio: 13.75,
    imagen: "https://picsum.photos/seed/libro-225/1000/1000",
    descripcion: "Un cuaderno mojado guarda poemas y una hija comprende por fin a su madre."
  },
  {
    id: 226,
    titulo: "Bajo el techo del café antiguo",
    autor: "Ramiro Quiroga",
    precio: 18.20,
    imagen: "https://picsum.photos/seed/libro-226/1000/1000",
    descripcion: "En un café antiguo, un reloj se detiene y dos amigos se dicen la verdad."
  },
  {
    id: 227,
    titulo: "Crónicas del tranvía silencioso",
    autor: "Luciana Perales",
    precio: 27.60,
    imagen: "https://picsum.photos/seed/libro-227/1000/1000",
    descripcion: "Un tranvía silencioso recorre la ciudad y une destinos que parecían incompatibles."
  },
  {
    id: 228,
    titulo: "Entre la sal y el muelle",
    autor: "Bruno Santillán",
    precio: 10.95,
    imagen: "https://picsum.photos/seed/libro-228/1000/1000",
    descripcion: "Un muelle salado devuelve una caja y un pescador decide enfrentar su pasado."
  },
  {
    id: 229,
    titulo: "La casa de las sombras tibias",
    autor: "Elena Castaño",
    precio: 22.45,
    imagen: "https://picsum.photos/seed/libro-229/1000/1000",
    descripcion: "Sombras tibias recorren la casa y una familia descubre lo que nunca se dijo."
  },
  {
    id: 230,
    titulo: "Bajo la luna del barrio alto",
    autor: "Esteban Valdivia",
    precio: 15.50,
    imagen: "https://picsum.photos/seed/libro-230/1000/1000",
    descripcion: "La luna ilumina el barrio alto y un joven halla valor para pedir perdón."
  },
  {
    id: 231,
    titulo: "Crónicas del canal de piedra",
    autor: "Aitana Luján",
    precio: 11.80,
    imagen: "https://picsum.photos/seed/libro-231/1000/1000",
    descripcion: "Un canal de piedra arrastra recuerdos y una bióloga descubre una verdad familiar."
  },
  {
    id: 232,
    titulo: "Entre mapas y estaciones",
    autor: "Guillermo Soria",
    precio: 29.90,
    imagen: "https://picsum.photos/seed/libro-232/1000/1000",
    descripcion: "Mapas viejos señalan estaciones y un viajero decide cambiar el rumbo de su vida."
  },
  {
    id: 233,
    titulo: "El faro de los pasos perdidos",
    autor: "Nerea Montoya",
    precio: 12.05,
    imagen: "https://picsum.photos/seed/libro-233/1000/1000",
    descripcion: "Un faro escucha pasos perdidos y un guardián aprende a vivir con su memoria."
  },
  {
    id: 234,
    titulo: "Bajo el perfume del jazmín",
    autor: "Pablo Cebreros",
    precio: 20.35,
    imagen: "https://picsum.photos/seed/libro-234/1000/1000",
    descripcion: "El jazmín florece y una vecina encuentra una carta escondida en una maceta."
  },
  {
    id: 235,
    titulo: "Crónicas del patio con mosaicos",
    autor: "Teresa Alarcón",
    precio: 9.95,
    imagen: "https://picsum.photos/seed/libro-235/1000/1000",
    descripcion: "Un mosaico roto revela un mensaje y dos hermanos se reconcilian con paciencia."
  },
  {
    id: 236,
    titulo: "Entre la niebla y la campana",
    autor: "Rafaelina Ochoa",
    precio: 26.70,
    imagen: "https://picsum.photos/seed/libro-236/1000/1000",
    descripcion: "En la niebla, una campana suena y un guía encuentra un camino olvidado."
  },
  {
    id: 237,
    titulo: "La ventana del cuarto cerrado",
    autor: "Santiago Bermejo",
    precio: 14.60,
    imagen: "https://picsum.photos/seed/libro-237/1000/1000",
    descripcion: "Una ventana del cuarto cerrado se abre y revela un secreto guardado por generaciones."
  },
  {
    id: 238,
    titulo: "Bajo el brillo del taller",
    autor: "Cecilia Aranda",
    precio: 18.95,
    imagen: "https://picsum.photos/seed/libro-238/1000/1000",
    descripcion: "Chispas en el taller iluminan un hallazgo y un aprendiz decide no rendirse."
  },
  {
    id: 239,
    titulo: "Crónicas del parque de otoño tardío",
    autor: "Matías Reinoso",
    precio: 31.15,
    imagen: "https://picsum.photos/seed/libro-239/1000/1000",
    descripcion: "Hojas tardías caen en el parque y una maestra aprende a despedirse sin dolor."
  },
  {
    id: 240,
    titulo: "Entre tejados y golondrinas nuevas",
    autor: "Amalia Pacheco",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-240/1000/1000",
    descripcion: "Golondrinas nuevas llegan y un pintor descubre que aún puede empezar otra vez."
  },
  {
    id: 241,
    titulo: "El sendero de las piedras claras",
    autor: "Leandro Casanova",
    precio: 23.40,
    imagen: "https://picsum.photos/seed/libro-241/1000/1000",
    descripcion: "Un sendero claro guía a una excursionista hacia un refugio lleno de historias."
  },
  {
    id: 242,
    titulo: "Bajo la sombra del campanario viejo",
    autor: "Rosario Treviño",
    precio: 10.20,
    imagen: "https://picsum.photos/seed/libro-242/1000/1000",
    descripcion: "La sombra del campanario cubre la plaza y despierta una confesión inesperada."
  },
  {
    id: 243,
    titulo: "Crónicas del hostal de carretera",
    autor: "Óscar Villalba",
    precio: 19.10,
    imagen: "https://picsum.photos/seed/libro-243/1000/1000",
    descripcion: "En un hostal de carretera, una huésped encuentra pistas sobre su origen."
  },
  {
    id: 244,
    titulo: "Entre el río y los azulejos",
    autor: "Lidia Santacruz",
    precio: 27.05,
    imagen: "https://picsum.photos/seed/libro-244/1000/1000",
    descripcion: "Azulejos junto al río esconden nombres y una arquitecta decide restaurar el puente."
  },
  {
    id: 245,
    titulo: "El buzón de la esquina azul",
    autor: "Renato Sarmiento",
    precio: 8.55,
    imagen: "https://picsum.photos/seed/libro-245/1000/1000",
    descripcion: "Un buzón azul guarda cartas tardías y un cartero descubre por qué regresaban siempre."
  },
  {
    id: 246,
    titulo: "Bajo el rumor del mercado nocturno",
    autor: "Verónica Gorostiaga",
    precio: 16.95,
    imagen: "https://picsum.photos/seed/libro-246/1000/1000",
    descripcion: "En el mercado nocturno, una vendedora de flores descubre una pista sobre su padre."
  },
  {
    id: 247,
    titulo: "Crónicas del cine abandonado",
    autor: "Eugenio Valdés",
    precio: 24.30,
    imagen: "https://picsum.photos/seed/libro-247/1000/1000",
    descripcion: "Un cine abandonado proyecta recuerdos y un proyeccionista recupera su esperanza."
  },
  {
    id: 248,
    titulo: "Entre cometas y avenidas",
    autor: "Pilar Saavedra",
    precio: 13.25,
    imagen: "https://picsum.photos/seed/libro-248/1000/1000",
    descripcion: "Cometas sobre avenidas inspiran a un publicista a buscar una vida más sencilla."
  },
  {
    id: 249,
    titulo: "La escalera de los pasos honestos",
    autor: "Fabián Sepúlveda",
    precio: 21.65,
    imagen: "https://picsum.photos/seed/libro-249/1000/1000",
    descripcion: "Una escalera empinada obliga a detenerse y un hijo decide hablar con sinceridad."
  },
  {
    id: 250,
    titulo: "Bajo el cielo de los geranios",
    autor: "Josefina Lafuente",
    precio: 29.25,
    imagen: "https://picsum.photos/seed/libro-250/1000/1000",
    descripcion: "Geranios en balcones anuncian cambios y una vecina decide perdonar una traición."
  },
  {
    id: 251,
    titulo: "El susurro del viento",
    autor: "María López",
    precio: 12.99,
    imagen: "https://m.media-amazon.com/images/I/6148AekSPnL._AC_UF1000,1000_QL80_.jpg",
    descripcion: "Una historia sobre los secretos que el viento lleva entre montañas."
  },
  {
    id: 252,
    titulo: "La brújula de los días serenos",
    autor: "Javier Martín",
    precio: 18.45,
    imagen: "https://picsum.photos/seed/libro-252/1000/1000",
    descripcion: "Un cuaderno extraviado conduce a una maestra hacia verdades que evitó durante años."
  },
  {
    id: 253,
    titulo: "Sombras en la estación del norte",
    autor: "Lucía Fernández",
    precio: 9.75,
    imagen: "https://picsum.photos/seed/libro-253/1000/1000",
    descripcion: "En un andén vacío, una llave inesperada abre recuerdos enterrados con cuidado."
  },
  {
    id: 254,
    titulo: "Café antes de la tormenta",
    autor: "Diego Ramírez",
    precio: 14.20,
    imagen: "https://picsum.photos/seed/libro-254/1000/1000",
    descripcion: "Dos amigos se reconcilian mientras la ciudad contiene la respiración bajo nubes densas."
  },
  {
    id: 255,
    titulo: "El mapa de las ausencias",
    autor: "Sofía Herrera",
    precio: 22.10,
    imagen: "https://picsum.photos/seed/libro-255/1000/1000",
    descripcion: "Un álbum familiar revela rutas secretas y un apellido que nadie pronunciaba."
  },
  {
    id: 256,
    titulo: "Bajo la luz de un farol",
    autor: "Álvaro Sánchez",
    precio: 11.30,
    imagen: "https://picsum.photos/seed/libro-256/1000/1000",
    descripcion: "En una esquina antigua, una carta sin sello cambia el destino de un barrio."
  },
  {
    id: 257,
    titulo: "Crónicas del patio escondido",
    autor: "Paula Navarro",
    precio: 16.80,
    imagen: "https://picsum.photos/seed/libro-257/1000/1000",
    descripcion: "Un patio de vecindad guarda historias mínimas que terminan volviéndose enormes."
  },
  {
    id: 258,
    titulo: "Entre olas y promesas",
    autor: "Andrés Molina",
    precio: 27.55,
    imagen: "https://picsum.photos/seed/libro-258/1000/1000",
    descripcion: "Una botella en la arena reúne a dos desconocidos con el mismo temor."
  },
  {
    id: 259,
    titulo: "Los pasillos del invierno",
    autor: "Clara Vidal",
    precio: 8.40,
    imagen: "https://picsum.photos/seed/libro-259/1000/1000",
    descripcion: "En una casa fría, cada puerta conduce a un recuerdo que pide ser perdonado."
  },
  {
    id: 260,
    titulo: "El reloj que no se rendía",
    autor: "Héctor Campos",
    precio: 19.99,
    imagen: "https://picsum.photos/seed/libro-260/1000/1000",
    descripcion: "Un relojero descubre que la paciencia se construye pieza por pieza, sin ruido."
  },
  {
    id: 261,
    titulo: "La calle donde canta el agua",
    autor: "Elena Ortega",
    precio: 13.65,
    imagen: "https://picsum.photos/seed/libro-261/1000/1000",
    descripcion: "Un río urbano susurra nombres olvidados y empuja a una periodista a investigar."
  },
  {
    id: 262,
    titulo: "La ciudad de los papeles rotos",
    autor: "Roberto Castillo",
    precio: 24.35,
    imagen: "https://picsum.photos/seed/libro-262/1000/1000",
    descripcion: "Planos antiguos desvelan un barrio desaparecido y la culpa de quien lo diseñó."
  },
  {
    id: 263,
    titulo: "Caminos de ceniza y miel",
    autor: "Natalia Rojas",
    precio: 10.50,
    imagen: "https://picsum.photos/seed/libro-263/1000/1000",
    descripcion: "Una panadera recorre pueblos buscando una receta que su abuela nunca escribió."
  },
  {
    id: 264,
    titulo: "Bajo el techo de cobre",
    autor: "Sergio Pardo",
    precio: 17.25,
    imagen: "https://picsum.photos/seed/libro-264/1000/1000",
    descripcion: "La lluvia golpea un tejado viejo y despierta una conversación guardada por décadas."
  },
  {
    id: 265,
    titulo: "Entre el humo de la feria",
    autor: "Irene Gil",
    precio: 21.70,
    imagen: "https://picsum.photos/seed/libro-265/1000/1000",
    descripcion: "Una fotógrafa captura una mirada y descubre una historia que nadie quiso contar."
  },
  {
    id: 266,
    titulo: "La melodía de las ventanas abiertas",
    autor: "Tomás Aguilar",
    precio: 28.90,
    imagen: "https://picsum.photos/seed/libro-266/1000/1000",
    descripcion: "Un violinista callejero persigue una canción que aparece cuando alguien recuerda."
  },
  {
    id: 267,
    titulo: "El espejo del pasillo largo",
    autor: "Beatriz León",
    precio: 15.10,
    imagen: "https://picsum.photos/seed/libro-267/1000/1000",
    descripcion: "Un espejo antiguo refleja decisiones no tomadas y empuja a una enfermera a cambiar."
  },
  {
    id: 268,
    titulo: "Las linternas del barrio viejo",
    autor: "Guillermo Torres",
    precio: 12.40,
    imagen: "https://picsum.photos/seed/libro-268/1000/1000",
    descripcion: "Tres linternas encendidas marcan un recorrido nocturno hacia una verdad compartida."
  },
  {
    id: 269,
    titulo: "El idioma secreto de las nubes",
    autor: "Raquel Méndez",
    precio: 26.35,
    imagen: "https://picsum.photos/seed/libro-269/1000/1000",
    descripcion: "Un meteorólogo interpreta el cielo y descubre un mensaje escondido en las tormentas."
  },
  {
    id: 270,
    titulo: "Los diarios del puerto gris",
    autor: "Fernando Ibáñez",
    precio: 9.99,
    imagen: "https://picsum.photos/seed/libro-270/1000/1000",
    descripcion: "Un estibador encuentra diarios mojados que revelan el amor perdido de su padre."
  },
  {
    id: 271,
    titulo: "La casa de las llaves distintas",
    autor: "Carolina Salas",
    precio: 20.10,
    imagen: "https://picsum.photos/seed/libro-271/1000/1000",
    descripcion: "Una caja con llaves sin etiqueta conduce a habitaciones que cambian según el ánimo."
  },
  {
    id: 272,
    titulo: "Bajo el sol de la plaza cerrada",
    autor: "Mauricio Peña",
    precio: 12.10,
    imagen: "https://picsum.photos/seed/libro-272/1000/1000",
    descripcion: "La reapertura de una plaza despierta rivalidades y una amistad que parecía imposible."
  },
  {
    id: 273,
    titulo: "Crónicas del tranvía azul",
    autor: "Valeria Acosta",
    precio: 16.30,
    imagen: "https://picsum.photos/seed/libro-273/1000/1000",
    descripcion: "En cada parada, una confesión transforma a un conductor cansado en testigo."
  },
  {
    id: 274,
    titulo: "Entre la sal y la distancia",
    autor: "Ricardo Figueroa",
    precio: 23.60,
    imagen: "https://picsum.photos/seed/libro-274/1000/1000",
    descripcion: "Una mujer regresa al mar para cerrar una despedida que nunca fue completa."
  },
  {
    id: 275,
    titulo: "El cuaderno de las despedidas lentas",
    autor: "Mónica Cabrera",
    precio: 8.95,
    imagen: "https://picsum.photos/seed/libro-275/1000/1000",
    descripcion: "Un cuaderno con notas breves enseña a un estudiante a soltar sin romperse."
  },
  {
    id: 276,
    titulo: "La ruta de los árboles torcidos",
    autor: "Esteban Ríos",
    precio: 29.40,
    imagen: "https://picsum.photos/seed/libro-276/1000/1000",
    descripcion: "Un guardabosques sigue marcas en la corteza y halla una historia de resistencia."
  },
  {
    id: 277,
    titulo: "Los nombres del callejón rojo",
    autor: "Adriana Ponce",
    precio: 14.75,
    imagen: "https://picsum.photos/seed/libro-277/1000/1000",
    descripcion: "Un mural nuevo revela nombres borrados y obliga a un alcalde a pedir perdón."
  },
  {
    id: 278,
    titulo: "La última lámpara del taller",
    autor: "Óscar Miranda",
    precio: 18.80,
    imagen: "https://picsum.photos/seed/libro-278/1000/1000",
    descripcion: "Un artesano apaga su taller, pero una lámpara insiste en iluminar un secreto."
  },
  {
    id: 279,
    titulo: "Bajo el balcón de las cartas",
    autor: "Isabel Cordero",
    precio: 11.90,
    imagen: "https://picsum.photos/seed/libro-279/1000/1000",
    descripcion: "Cartas escondidas en una maceta reconstruyen un romance que la familia negó."
  },
  {
    id: 280,
    titulo: "Entre la tinta y el pan",
    autor: "Pablo Cuevas",
    precio: 25.15,
    imagen: "https://picsum.photos/seed/libro-280/1000/1000",
    descripcion: "Un tipógrafo y una panadera unen oficios para salvar una imprenta a punto de cerrar."
  },
  {
    id: 281,
    titulo: "El puente de los domingos largos",
    autor: "Daniela Arce",
    precio: 9.40,
    imagen: "https://picsum.photos/seed/libro-281/1000/1000",
    descripcion: "Cada domingo, un puente reúne historias pequeñas que terminan cambiando a todos."
  },
  {
    id: 282,
    titulo: "La voz detrás de la persiana",
    autor: "Bruno Valencia",
    precio: 19.20,
    imagen: "https://picsum.photos/seed/libro-282/1000/1000",
    descripcion: "Una vecina invisible canta y empuja a un niño tímido a enfrentar su miedo."
  },
  {
    id: 283,
    titulo: "Crónicas del mercado de lluvia",
    autor: "Mariana Ledesma",
    precio: 13.80,
    imagen: "https://picsum.photos/seed/libro-283/1000/1000",
    descripcion: "En un mercado mojado, un vendedor de flores descubre pistas sobre su origen."
  },
  {
    id: 284,
    titulo: "La montaña que guardaba ecos",
    autor: "Ignacio Pineda",
    precio: 31.10,
    imagen: "https://picsum.photos/seed/libro-284/1000/1000",
    descripcion: "Un guía escucha ecos imposibles y encuentra el camino hacia una promesa antigua."
  },
  {
    id: 285,
    titulo: "Entre campanas y ceniza",
    autor: "Camila Barrios",
    precio: 22.45,
    imagen: "https://picsum.photos/seed/libro-285/1000/1000",
    descripcion: "Las campanas del pueblo repican distinto cuando alguien regresa para reparar daños."
  },
  {
    id: 286,
    titulo: "El faro de las voces cansadas",
    autor: "Federico Sosa",
    precio: 17.05,
    imagen: "https://picsum.photos/seed/libro-286/1000/1000",
    descripcion: "Un farero escucha historias en la niebla y aprende a vivir con su propia culpa."
  },
  {
    id: 287,
    titulo: "Los retratos del pasaje verde",
    autor: "Aitana Delgado",
    precio: 12.60,
    imagen: "https://picsum.photos/seed/libro-287/1000/1000",
    descripcion: "Retratos colgados en un pasaje revelan conexiones secretas entre vecinos distantes."
  },
  {
    id: 288,
    titulo: "La receta del mediodía lento",
    autor: "Gonzalo Peralta",
    precio: 9.85,
    imagen: "https://picsum.photos/seed/libro-288/1000/1000",
    descripcion: "Una receta incompleta obliga a dos hermanos a hablar por primera vez sin máscaras."
  },
  {
    id: 289,
    titulo: "Bajo la lluvia de abril",
    autor: "Nerea Campos",
    precio: 14.95,
    imagen: "https://picsum.photos/seed/libro-289/1000/1000",
    descripcion: "Una excursión escolar bajo lluvia une a una profesora y un alumno en duelo."
  },
  {
    id: 290,
    titulo: "La estación de las maletas mudas",
    autor: "Simón Carrasco",
    precio: 27.20,
    imagen: "https://picsum.photos/seed/libro-290/1000/1000",
    descripcion: "Maletas olvidadas guardan pistas y un inspector descubre su propia historia familiar."
  },
  {
    id: 291,
    titulo: "Entre los azulejos del patio",
    autor: "Noelia Fuentes",
    precio: 11.55,
    imagen: "https://picsum.photos/seed/libro-291/1000/1000",
    descripcion: "Un mosaico roto revela un mensaje que cambia la herencia de una familia."
  },
  {
    id: 292,
    titulo: "El viento en la escalera de caracol",
    autor: "Emilio Zamora",
    precio: 20.75,
    imagen: "https://picsum.photos/seed/libro-292/1000/1000",
    descripcion: "Una escalera antigua cruje y lleva a una azotea donde se decide un futuro."
  },
  {
    id: 293,
    titulo: "Crónicas de la librería sin reloj",
    autor: "Lorena Espinoza",
    precio: 24.90,
    imagen: "https://picsum.photos/seed/libro-293/1000/1000",
    descripcion: "En una librería detenida en el tiempo, un cliente aprende a perdonarse en silencio."
  },
  {
    id: 294,
    titulo: "La plaza de los paraguas rotos",
    autor: "Sebastián Quiroga",
    precio: 8.25,
    imagen: "https://picsum.photos/seed/libro-294/1000/1000",
    descripcion: "Paraguas rotos en una plaza cuentan la historia de una tormenta que nunca terminó."
  },
  {
    id: 295,
    titulo: "Los sueños del tranvía tardío",
    autor: "Alicia Montoya",
    precio: 16.95,
    imagen: "https://picsum.photos/seed/libro-295/1000/1000",
    descripcion: "Un tranvía atrasado reúne a desconocidos que comparten el mismo sueño recurrente."
  },
  {
    id: 296,
    titulo: "Bajo la sombra del nogal",
    autor: "Víctor Landa",
    precio: 32.00,
    imagen: "https://picsum.photos/seed/libro-296/1000/1000",
    descripcion: "Un nogal viejo marca el lugar donde un juramento infantil sigue vigente."
  },
  {
    id: 297,
    titulo: "Entre mapas y mareas",
    autor: "Patricia Soler",
    precio: 21.35,
    imagen: "https://picsum.photos/seed/libro-297/1000/1000",
    descripcion: "Una cartógrafa costera descubre que el mar borra caminos, pero no las promesas."
  },
  {
    id: 298,
    titulo: "El taller de los silencios útiles",
    autor: "Rafael Becerra",
    precio: 12.05,
    imagen: "https://picsum.photos/seed/libro-298/1000/1000",
    descripcion: "Un mecánico escucha más de lo que habla y por eso entiende lo que nadie ve."
  },
  {
    id: 299,
    titulo: "La ventana que daba a ninguna parte",
    autor: "Inés Olivares",
    precio: 18.60,
    imagen: "https://picsum.photos/seed/libro-299/1000/1000",
    descripcion: "Una ventana tapiada se abre sola y muestra un pasado que insiste en regresar."
  },
  {
    id: 300,
    titulo: "Crónicas del río sin nombre",
    autor: "Hugo Santillán",
    precio: 10.15,
    imagen: "https://picsum.photos/seed/libro-300/1000/1000",
    descripcion: "Un río sin nombre guarda leyendas y un poeta encuentra allí su voz verdadera."
  },
  {
    id: 301,
    titulo: "Los muros que aprendieron a hablar",
    autor: "Rebeca Nájera",
    precio: 23.05,
    imagen: "https://picsum.photos/seed/libro-301/1000/1000",
    descripcion: "Grafitis en un muro revelan un código y una arquitecta descifra su propia infancia."
  },
  {
    id: 302,
    titulo: "Bajo el techo de hojalata",
    autor: "Mateo Aldana",
    precio: 15.85,
    imagen: "https://picsum.photos/seed/libro-302/1000/1000",
    descripcion: "En una casa humilde, la lluvia golpea y obliga a contar verdades guardadas."
  },
  {
    id: 303,
    titulo: "Entre el trigo y la niebla",
    autor: "Sara Quintana",
    precio: 29.95,
    imagen: "https://picsum.photos/seed/libro-303/1000/1000",
    descripcion: "Un agricultor persigue señales en la niebla para salvar la cosecha y su matrimonio."
  },
  {
    id: 304,
    titulo: "La canción del muelle vacío",
    autor: "Lautaro Castañeda",
    precio: 12.70,
    imagen: "https://picsum.photos/seed/libro-304/1000/1000",
    descripcion: "Un muelle vacío escucha una canción lejana y un marinero decide volver a casa."
  },
  {
    id: 305,
    titulo: "El cuervo de la azotea blanca",
    autor: "Cecilia Benítez",
    precio: 19.35,
    imagen: "https://picsum.photos/seed/libro-305/1000/1000",
    descripcion: "Un cuervo trae objetos perdidos y una niña entiende el valor de devolverlos."
  },
  {
    id: 306,
    titulo: "Crónicas de la panadería nocturna",
    autor: "Leandro Moya",
    precio: 8.90,
    imagen: "https://picsum.photos/seed/libro-306/1000/1000",
    descripcion: "Entre hornos encendidos, un panadero escucha confesiones y aprende a soltar el rencor."
  },
  {
    id: 307,
    titulo: "Bajo el puente del tranvía",
    autor: "Silvia Cardona",
    precio: 16.10,
    imagen: "https://picsum.photos/seed/libro-307/1000/1000",
    descripcion: "Un puente vibra con el tranvía y con una decisión que cambia dos familias."
  },
  {
    id: 308,
    titulo: "Entre cuerdas y estaciones",
    autor: "Martín Urrutia",
    precio: 24.10,
    imagen: "https://picsum.photos/seed/libro-308/1000/1000",
    descripcion: "Un guitarrista viaja por estaciones y recoge melodías que curan heridas antiguas."
  },
  {
    id: 309,
    titulo: "La tinta que no se secaba",
    autor: "Jimena Saavedra",
    precio: 11.25,
    imagen: "https://picsum.photos/seed/libro-309/1000/1000",
    descripcion: "Una tinta rebelde revela cartas falsas y una abogada descubre un fraude sentimental."
  },
  {
    id: 310,
    titulo: "Los pasos de la calle estrecha",
    autor: "Cristóbal Aranda",
    precio: 20.40,
    imagen: "https://picsum.photos/seed/libro-310/1000/1000",
    descripcion: "En una calle estrecha, cada paso suena distinto cuando alguien decide confesarse."
  },
  {
    id: 311,
    titulo: "Crónicas del cine sin butacas",
    autor: "Milagros Treviño",
    precio: 13.20,
    imagen: "https://picsum.photos/seed/libro-311/1000/1000",
    descripcion: "Un cine abandonado proyecta recuerdos y un proyeccionista recupera la esperanza."
  },
  {
    id: 312,
    titulo: "Bajo la luna de diciembre",
    autor: "Renato Pacheco",
    precio: 28.35,
    imagen: "https://picsum.photos/seed/libro-312/1000/1000",
    descripcion: "La luna de diciembre ilumina un pacto antiguo y una pareja aprende a escucharse."
  },
  {
    id: 313,
    titulo: "Entre el humo del café",
    autor: "Violeta Llorente",
    precio: 9.55,
    imagen: "https://picsum.photos/seed/libro-313/1000/1000",
    descripcion: "En un café pequeño, el humo dibuja figuras y despierta una reconciliación pendiente."
  },
  {
    id: 314,
    titulo: "El barco de los mensajes cortos",
    autor: "Gaspar Salcedo",
    precio: 17.90,
    imagen: "https://picsum.photos/seed/libro-314/1000/1000",
    descripcion: "Un barquito de papel lleva mensajes y une a dos adolescentes en ciudades distintas."
  },
  {
    id: 315,
    titulo: "La huella del zapato mojado",
    autor: "Bárbara Coronel",
    precio: 22.80,
    imagen: "https://picsum.photos/seed/libro-315/1000/1000",
    descripcion: "Una huella en el suelo conduce a un misterio doméstico y a una verdad incómoda."
  },
  {
    id: 316,
    titulo: "Crónicas del balcón sin flores",
    autor: "Arturo Ceballos",
    precio: 12.35,
    imagen: "https://picsum.photos/seed/libro-316/1000/1000",
    descripcion: "Un balcón sin flores aprende a florecer cuando una anciana vuelve a cantar."
  },
  {
    id: 317,
    titulo: "Entre campanarios y secretos",
    autor: "Daniela Baeza",
    precio: 30.50,
    imagen: "https://picsum.photos/seed/libro-317/1000/1000",
    descripcion: "Un campanario esconde una caja y un sacristán decide romper el silencio del pueblo."
  },
  {
    id: 318,
    titulo: "La piedra que guardaba calor",
    autor: "Nicolás Beltrán",
    precio: 10.80,
    imagen: "https://picsum.photos/seed/libro-318/1000/1000",
    descripcion: "Una piedra caliente en invierno desata una leyenda y una amistad improbable."
  },
  {
    id: 319,
    titulo: "Bajo el cartel del hostal",
    autor: "Lidia Santamaría",
    precio: 18.15,
    imagen: "https://picsum.photos/seed/libro-319/1000/1000",
    descripcion: "En un hostal de carretera, una huésped descubre pistas sobre su madre desaparecida."
  },
  {
    id: 320,
    titulo: "Entre la arena y el reloj",
    autor: "Eugenio Pareja",
    precio: 25.60,
    imagen: "https://picsum.photos/seed/libro-320/1000/1000",
    descripcion: "Un reloj de arena se rompe y obliga a un corredor a replantearse su vida."
  },
  {
    id: 321,
    titulo: "Bajo el rumor del puente viejo",
    autor: "Marina Gutiérrez",
    precio: 12.15,
    imagen: "https://picsum.photos/seed/libro-321/1000/1000",
    descripcion: "Un rumor bajo el puente revela una promesa antigua y un regreso esperado."
  },
  {
    id: 322,
    titulo: "Crónicas de la calle de sal",
    autor: "Julián Ortega",
    precio: 19.80,
    imagen: "https://picsum.photos/seed/libro-322/1000/1000",
    descripcion: "En una calle salina, una carta mojada cambia la herencia de una familia."
  },
  {
    id: 323,
    titulo: "Entre naranjos y sombras",
    autor: "Claudia Fernández",
    precio: 9.55,
    imagen: "https://picsum.photos/seed/libro-323/1000/1000",
    descripcion: "Bajo naranjos viejos, una hija descubre verdades suaves que nadie quiso decir."
  },
  {
    id: 324,
    titulo: "La ruta de los faroles apagados",
    autor: "Héctor Salinas",
    precio: 24.35,
    imagen: "https://picsum.photos/seed/libro-324/1000/1000",
    descripcion: "Faroles apagados señalan un camino y un guardia nocturno aprende a escuchar."
  },
  {
    id: 325,
    titulo: "El cuaderno del mediodía quieto",
    autor: "Sofía Cabrera",
    precio: 13.70,
    imagen: "https://picsum.photos/seed/libro-325/1000/1000",
    descripcion: "Un cuaderno olvidado guarda recetas y un nieto entiende por fin a su abuela."
  },
  {
    id: 326,
    titulo: "Bajo la luz del kiosco",
    autor: "Ramiro Vargas",
    precio: 18.05,
    imagen: "https://picsum.photos/seed/libro-326/1000/1000",
    descripcion: "En un kiosco, revistas viejas revelan un secreto y nace una reconciliación."
  },
  {
    id: 327,
    titulo: "Crónicas del tranvía de lluvia",
    autor: "Luciana Ríos",
    precio: 27.40,
    imagen: "https://picsum.photos/seed/libro-327/1000/1000",
    descripcion: "Un tranvía bajo lluvia une a desconocidos y deja una verdad flotando en silencio."
  },
  {
    id: 328,
    titulo: "Entre el puerto y la bruma",
    autor: "Bruno Paredes",
    precio: 10.95,
    imagen: "https://picsum.photos/seed/libro-328/1000/1000",
    descripcion: "La bruma del puerto oculta señales y un marinero decide volver a casa."
  },
  {
    id: 329,
    titulo: "La casa de las puertas verdes",
    autor: "Elena Montoya",
    precio: 22.35,
    imagen: "https://picsum.photos/seed/libro-329/1000/1000",
    descripcion: "Puertas verdes se abren solas y una familia enfrenta lo que evitó por años."
  },
  {
    id: 330,
    titulo: "Bajo la luna del andén",
    autor: "Esteban Cordero",
    precio: 15.45,
    imagen: "https://picsum.photos/seed/libro-330/1000/1000",
    descripcion: "En el andén nocturno, una despedida cambia el rumbo de dos vidas."
  },
  {
    id: 331,
    titulo: "Crónicas del canal silencioso",
    autor: "Aitana Luján",
    precio: 11.75,
    imagen: "https://picsum.photos/seed/libro-331/1000/1000",
    descripcion: "Un canal refleja cartas y una remera descubre por qué siempre quiso huir."
  },
  {
    id: 332,
    titulo: "Entre mapas y estaciones pequeñas",
    autor: "Guillermo Soria",
    precio: 29.60,
    imagen: "https://picsum.photos/seed/libro-332/1000/1000",
    descripcion: "Mapas mínimos señalan estaciones y un viajero aprende a elegir su destino."
  },
  {
    id: 333,
    titulo: "El faro de las mareas lentas",
    autor: "Nerea Peralta",
    precio: 12.10,
    imagen: "https://picsum.photos/seed/libro-333/1000/1000",
    descripcion: "Mareas lentas traen objetos y un farero descubre que no está tan solo."
  },
  {
    id: 334,
    titulo: "Bajo el perfume del romero",
    autor: "Pablo Cuevas",
    precio: 20.25,
    imagen: "https://picsum.photos/seed/libro-334/1000/1000",
    descripcion: "El romero del patio despierta recuerdos y una madre decide hablar con calma."
  },
  {
    id: 335,
    titulo: "Crónicas del patio con limoneros",
    autor: "Teresa Alvarado",
    precio: 9.95,
    imagen: "https://picsum.photos/seed/libro-335/1000/1000",
    descripcion: "Limoneros en flor devuelven paz y un hermano mayor pide perdón sin excusas."
  },
  {
    id: 336,
    titulo: "Entre la niebla y el campanario",
    autor: "Rafaelina Ochoa",
    precio: 26.55,
    imagen: "https://picsum.photos/seed/libro-336/1000/1000",
    descripcion: "En la niebla, suena una campana y un guía encuentra un sendero olvidado."
  },
  {
    id: 337,
    titulo: "La ventana del cuarto cerrado",
    autor: "Santiago Bermejo",
    precio: 14.55,
    imagen: "https://picsum.photos/seed/libro-337/1000/1000",
    descripcion: "Una ventana cerrada se abre y revela un secreto guardado por generaciones."
  },
  {
    id: 338,
    titulo: "Bajo el brillo de la herrería",
    autor: "Cecilia Aranda",
    precio: 18.85,
    imagen: "https://picsum.photos/seed/libro-338/1000/1000",
    descripcion: "Chispas en la herrería iluminan una confesión y un aprendiz decide quedarse."
  },
  {
    id: 339,
    titulo: "Crónicas del parque de otoño",
    autor: "Matías Reinoso",
    precio: 31.05,
    imagen: "https://picsum.photos/seed/libro-339/1000/1000",
    descripcion: "Hojas de otoño caen despacio y una maestra aprende a despedirse con gratitud."
  },
  {
    id: 340,
    titulo: "Entre tejados y golondrinas",
    autor: "Amalia Pacheco",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-340/1000/1000",
    descripcion: "Golondrinas vuelan bajo los tejados y un pintor recupera la fe en sí mismo."
  },
  {
    id: 341,
    titulo: "El sendero de las piedras claras",
    autor: "Leandro Casanova",
    precio: 23.35,
    imagen: "https://picsum.photos/seed/libro-341/1000/1000",
    descripcion: "Piedras claras marcan el camino y una excursionista encuentra un refugio inesperado."
  },
  {
    id: 342,
    titulo: "Bajo la sombra del nogal viejo",
    autor: "Rosario Treviño",
    precio: 10.20,
    imagen: "https://picsum.photos/seed/libro-342/1000/1000",
    descripcion: "Bajo el nogal, una carta aparece y dos primos arreglan un malentendido antiguo."
  },
  {
    id: 343,
    titulo: "Crónicas del hostal de carretera",
    autor: "Óscar Villalba",
    precio: 19.05,
    imagen: "https://picsum.photos/seed/libro-343/1000/1000",
    descripcion: "En un hostal, una huésped escucha una historia y decide volver a su ciudad."
  },
  {
    id: 344,
    titulo: "Entre el río y los azulejos",
    autor: "Lidia Santacruz",
    precio: 27.00,
    imagen: "https://picsum.photos/seed/libro-344/1000/1000",
    descripcion: "Azulejos junto al río esconden nombres y una arquitecta restaura el puente viejo."
  },
  {
    id: 345,
    titulo: "El buzón de la esquina azul",
    autor: "Renato Sarmiento",
    precio: 8.55,
    imagen: "https://picsum.photos/seed/libro-345/1000/1000",
    descripcion: "Un buzón azul guarda cartas tardías y un cartero descubre por qué regresaban."
  },
  {
    id: 346,
    titulo: "Bajo el rumor del mercado nocturno",
    autor: "Verónica Gorostiaga",
    precio: 16.85,
    imagen: "https://picsum.photos/seed/libro-346/1000/1000",
    descripcion: "En el mercado nocturno, una florista halla una pista sobre su padre ausente."
  },
  {
    id: 347,
    titulo: "Crónicas del cine abandonado",
    autor: "Eugenio Valdés",
    precio: 24.20,
    imagen: "https://picsum.photos/seed/libro-347/1000/1000",
    descripcion: "Un cine abandonado proyecta recuerdos y un proyeccionista recupera su esperanza."
  },
  {
    id: 348,
    titulo: "Entre cometas y avenidas",
    autor: "Pilar Saavedra",
    precio: 13.25,
    imagen: "https://picsum.photos/seed/libro-348/1000/1000",
    descripcion: "Cometas sobre avenidas inspiran a un publicista a buscar una vida más sencilla."
  },
  {
    id: 349,
    titulo: "La escalera de los pasos honestos",
    autor: "Fabián Sepúlveda",
    precio: 21.55,
    imagen: "https://picsum.photos/seed/libro-349/1000/1000",
    descripcion: "Una escalera empinada obliga a parar y un hijo decide hablar con sinceridad."
  },
  {
    id: 350,
    titulo: "Bajo el cielo de los geranios",
    autor: "Josefina Lafuente",
    precio: 29.10,
    imagen: "https://picsum.photos/seed/libro-350/1000/1000",
    descripcion: "Geranios en balcones anuncian cambios y una vecina perdona una vieja traición."
  },
  {
    id: 351,
    titulo: "El cuaderno de la esquina sur",
    autor: "Florencia Salvatierra",
    precio: 9.10,
    imagen: "https://picsum.photos/seed/libro-351/1000/1000",
    descripcion: "Un cuaderno olvidado revela sueños y una estudiante decide arriesgarse por fin."
  },
  {
    id: 352,
    titulo: "Crónicas del huerto compartido",
    autor: "Agustín Villalba",
    precio: 14.65,
    imagen: "https://picsum.photos/seed/libro-352/1000/1000",
    descripcion: "En un huerto comunitario, semillas y discusiones terminan convirtiéndose en perdón."
  },
  {
    id: 353,
    titulo: "Bajo la escalera de madera",
    autor: "Rosario Perdomo",
    precio: 21.95,
    imagen: "https://picsum.photos/seed/libro-353/1000/1000",
    descripcion: "Bajo una escalera, una caja de fotos revela una paternidad que nadie imaginaba."
  },
  {
    id: 354,
    titulo: "Entre la miel y el barro",
    autor: "Fabián Velasco",
    precio: 33.25,
    imagen: "https://picsum.photos/seed/libro-354/1000/1000",
    descripcion: "Un apicultor y una alfarera unen fuerzas para salvar su valle de la sequía."
  },
  {
    id: 355,
    titulo: "La carta que llegó sin sobre",
    autor: "Marisol Sarmiento",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-355/1000/1000",
    descripcion: "Una carta sin sobre aparece en la mesa y obliga a decir lo que dolía."
  },
  {
    id: 356,
    titulo: "Crónicas de la plaza encendida",
    autor: "Horacio Luján",
    precio: 17.65,
    imagen: "https://picsum.photos/seed/libro-356/1000/1000",
    descripcion: "La plaza se enciende de fiesta y un músico descubre que aún puede empezar de nuevo."
  },
  {
    id: 357,
    titulo: "Bajo el sonido del ascensor",
    autor: "Teresa Rangel",
    precio: 8.35,
    imagen: "https://picsum.photos/seed/libro-357/1000/1000",
    descripcion: "Un ascensor viejo se detiene y dos vecinos se ven obligados a hablar con honestidad."
  },
  {
    id: 358,
    titulo: "Entre tejados y golondrinas nuevas",
    autor: "Camilo Santoro",
    precio: 20.95,
    imagen: "https://picsum.photos/seed/libro-358/1000/1000",
    descripcion: "Golondrinas llegan temprano y un pintor enfrenta su miedo al fracaso con calma."
  },
  {
    id: 359,
    titulo: "El reloj de la cocina azul",
    autor: "Amalia Briceño",
    precio: 26.90,
    imagen: "https://picsum.photos/seed/libro-359/1000/1000",
    descripcion: "En una cocina azul, un reloj marca horas distintas y revela un secreto familiar."
  },
  {
    id: 360,
    titulo: "Crónicas del muelle de madera",
    autor: "Ramiro Zúñiga",
    precio: 11.65,
    imagen: "https://picsum.photos/seed/libro-360/1000/1000",
    descripcion: "Un muelle cruje con cada ola y con una decisión que nadie quiere tomar."
  },
  {
    id: 361,
    titulo: "Bajo el paraguas amarillo",
    autor: "Pilar Montalvo",
    precio: 15.35,
    imagen: "https://picsum.photos/seed/libro-361/1000/1000",
    descripcion: "Un paraguas amarillo se comparte en tormenta y nace una amistad inesperada."
  },
  {
    id: 362,
    titulo: "Entre cuadernos y luciérnagas",
    autor: "Iván De la Cruz",
    precio: 29.10,
    imagen: "https://picsum.photos/seed/libro-362/1000/1000",
    descripcion: "Luciérnagas en el campo inspiran a un profesor a escribir la verdad de su pasado."
  },
  {
    id: 363,
    titulo: "La tienda de los recuerdos pequeños",
    autor: "Verónica Aguirre",
    precio: 18.25,
    imagen: "https://picsum.photos/seed/libro-363/1000/1000",
    descripcion: "En una tienda minúscula, cada objeto tiene historia y una clienta aprende a soltar."
  },
  {
    id: 364,
    titulo: "Crónicas del camino de piedra",
    autor: "Benjamín Ocampo",
    precio: 12.15,
    imagen: "https://picsum.photos/seed/libro-364/1000/1000",
    descripcion: "Un camino de piedra conduce a un pueblo escondido y a una promesa incumplida."
  },
  {
    id: 365,
    titulo: "Bajo el aroma del pan tostado",
    autor: "Sonia Alcázar",
    precio: 9.65,
    imagen: "https://picsum.photos/seed/libro-365/1000/1000",
    descripcion: "El pan tostado de la mañana trae recuerdos y una hija decide reconciliarse."
  },
  {
    id: 366,
    titulo: "Entre vitrinas y mareas",
    autor: "Leónidas Tovar",
    precio: 24.95,
    imagen: "https://picsum.photos/seed/libro-366/1000/1000",
    descripcion: "Un anticuario costero vende un reloj y descubre que pertenecía a su abuelo."
  },
  {
    id: 367,
    titulo: "El pasaje de las risas guardadas",
    autor: "Carmen Varela",
    precio: 16.75,
    imagen: "https://picsum.photos/seed/libro-367/1000/1000",
    descripcion: "Risas en cintas viejas devuelven vida a un pasaje que estaba muriendo."
  },
  {
    id: 368,
    titulo: "Crónicas del café de la esquina",
    autor: "Ariel Mena",
    precio: 11.15,
    imagen: "https://picsum.photos/seed/libro-368/1000/1000",
    descripcion: "En el café de la esquina, un camarero aprende a escuchar y cambia su destino."
  },
  {
    id: 369,
    titulo: "Bajo el cristal empañado",
    autor: "Lara Sepúlveda",
    precio: 19.55,
    imagen: "https://picsum.photos/seed/libro-369/1000/1000",
    descripcion: "Un cristal empañado dibuja pistas y una científica descubre un error que la persigue."
  },
  {
    id: 370,
    titulo: "Entre bicicletas y campanas",
    autor: "César Valdivia",
    precio: 29.35,
    imagen: "https://picsum.photos/seed/libro-370/1000/1000",
    descripcion: "Una bicicleta antigua lleva a un campanario y a una promesa que aún late."
  },
  {
    id: 321,
    titulo: "Bajo el rumor del puente viejo",
    autor: "Marina Gutiérrez",
    precio: 12.15,
    imagen: "https://picsum.photos/seed/libro-321/1000/1000",
    descripcion: "Un rumor bajo el puente revela una promesa antigua y un regreso esperado."
  },
  {
    id: 322,
    titulo: "Crónicas de la calle de sal",
    autor: "Julián Ortega",
    precio: 19.80,
    imagen: "https://picsum.photos/seed/libro-322/1000/1000",
    descripcion: "En una calle salina, una carta mojada cambia la herencia de una familia."
  },
  {
    id: 323,
    titulo: "Entre naranjos y sombras",
    autor: "Claudia Fernández",
    precio: 9.55,
    imagen: "https://picsum.photos/seed/libro-323/1000/1000",
    descripcion: "Bajo naranjos viejos, una hija descubre verdades suaves que nadie quiso decir."
  },
  {
    id: 324,
    titulo: "La ruta de los faroles apagados",
    autor: "Héctor Salinas",
    precio: 24.35,
    imagen: "https://picsum.photos/seed/libro-324/1000/1000",
    descripcion: "Faroles apagados señalan un camino y un guardia nocturno aprende a escuchar."
  },
  {
    id: 325,
    titulo: "El cuaderno del mediodía quieto",
    autor: "Sofía Cabrera",
    precio: 13.70,
    imagen: "https://picsum.photos/seed/libro-325/1000/1000",
    descripcion: "Un cuaderno olvidado guarda recetas y un nieto entiende por fin a su abuela."
  },
  {
    id: 326,
    titulo: "Bajo la luz del kiosco",
    autor: "Ramiro Vargas",
    precio: 18.05,
    imagen: "https://picsum.photos/seed/libro-326/1000/1000",
    descripcion: "En un kiosco, revistas viejas revelan un secreto y nace una reconciliación."
  },
  {
    id: 327,
    titulo: "Crónicas del tranvía de lluvia",
    autor: "Luciana Ríos",
    precio: 27.40,
    imagen: "https://picsum.photos/seed/libro-327/1000/1000",
    descripcion: "Un tranvía bajo lluvia une a desconocidos y deja una verdad flotando en silencio."
  },
  {
    id: 328,
    titulo: "Entre el puerto y la bruma",
    autor: "Bruno Paredes",
    precio: 10.95,
    imagen: "https://picsum.photos/seed/libro-328/1000/1000",
    descripcion: "La bruma del puerto oculta señales y un marinero decide volver a casa."
  },
  {
    id: 329,
    titulo: "La casa de las puertas verdes",
    autor: "Elena Montoya",
    precio: 22.35,
    imagen: "https://picsum.photos/seed/libro-329/1000/1000",
    descripcion: "Puertas verdes se abren solas y una familia enfrenta lo que evitó por años."
  },
  {
    id: 330,
    titulo: "Bajo la luna del andén",
    autor: "Esteban Cordero",
    precio: 15.45,
    imagen: "https://picsum.photos/seed/libro-330/1000/1000",
    descripcion: "En el andén nocturno, una despedida cambia el rumbo de dos vidas."
  },
  {
    id: 331,
    titulo: "Crónicas del canal silencioso",
    autor: "Aitana Luján",
    precio: 11.75,
    imagen: "https://picsum.photos/seed/libro-331/1000/1000",
    descripcion: "Un canal refleja cartas y una remera descubre por qué siempre quiso huir."
  },
  {
    id: 332,
    titulo: "Entre mapas y estaciones pequeñas",
    autor: "Guillermo Soria",
    precio: 29.60,
    imagen: "https://picsum.photos/seed/libro-332/1000/1000",
    descripcion: "Mapas mínimos señalan estaciones y un viajero aprende a elegir su destino."
  },
  {
    id: 333,
    titulo: "El faro de las mareas lentas",
    autor: "Nerea Peralta",
    precio: 12.10,
    imagen: "https://picsum.photos/seed/libro-333/1000/1000",
    descripcion: "Mareas lentas traen objetos y un farero descubre que no está tan solo."
  },
  {
    id: 334,
    titulo: "Bajo el perfume del romero",
    autor: "Pablo Cuevas",
    precio: 20.25,
    imagen: "https://picsum.photos/seed/libro-334/1000/1000",
    descripcion: "El romero del patio despierta recuerdos y una madre decide hablar con calma."
  },
  {
    id: 335,
    titulo: "Crónicas del patio con limoneros",
    autor: "Teresa Alvarado",
    precio: 9.95,
    imagen: "https://picsum.photos/seed/libro-335/1000/1000",
    descripcion: "Limoneros en flor devuelven paz y un hermano mayor pide perdón sin excusas."
  },
  {
    id: 336,
    titulo: "Entre la niebla y el campanario",
    autor: "Rafaelina Ochoa",
    precio: 26.55,
    imagen: "https://picsum.photos/seed/libro-336/1000/1000",
    descripcion: "En la niebla, suena una campana y un guía encuentra un sendero olvidado."
  },
  {
    id: 337,
    titulo: "La ventana del cuarto cerrado",
    autor: "Santiago Bermejo",
    precio: 14.55,
    imagen: "https://picsum.photos/seed/libro-337/1000/1000",
    descripcion: "Una ventana cerrada se abre y revela un secreto guardado por generaciones."
  },
  {
    id: 338,
    titulo: "Bajo el brillo de la herrería",
    autor: "Cecilia Aranda",
    precio: 18.85,
    imagen: "https://picsum.photos/seed/libro-338/1000/1000",
    descripcion: "Chispas en la herrería iluminan una confesión y un aprendiz decide quedarse."
  },
  {
    id: 339,
    titulo: "Crónicas del parque de otoño",
    autor: "Matías Reinoso",
    precio: 31.05,
    imagen: "https://picsum.photos/seed/libro-339/1000/1000",
    descripcion: "Hojas de otoño caen despacio y una maestra aprende a despedirse con gratitud."
  },
  {
    id: 340,
    titulo: "Entre tejados y golondrinas",
    autor: "Amalia Pacheco",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-340/1000/1000",
    descripcion: "Golondrinas vuelan bajo los tejados y un pintor recupera la fe en sí mismo."
  },
  {
    id: 341,
    titulo: "El sendero de las piedras claras",
    autor: "Leandro Casanova",
    precio: 23.35,
    imagen: "https://picsum.photos/seed/libro-341/1000/1000",
    descripcion: "Piedras claras marcan el camino y una excursionista encuentra un refugio inesperado."
  },
  {
    id: 342,
    titulo: "Bajo la sombra del nogal viejo",
    autor: "Rosario Treviño",
    precio: 10.20,
    imagen: "https://picsum.photos/seed/libro-342/1000/1000",
    descripcion: "Bajo el nogal, una carta aparece y dos primos arreglan un malentendido antiguo."
  },
  {
    id: 343,
    titulo: "Crónicas del hostal de carretera",
    autor: "Óscar Villalba",
    precio: 19.05,
    imagen: "https://picsum.photos/seed/libro-343/1000/1000",
    descripcion: "En un hostal, una huésped escucha una historia y decide volver a su ciudad."
  },
  {
    id: 344,
    titulo: "Entre el río y los azulejos",
    autor: "Lidia Santacruz",
    precio: 27.00,
    imagen: "https://picsum.photos/seed/libro-344/1000/1000",
    descripcion: "Azulejos junto al río esconden nombres y una arquitecta restaura el puente viejo."
  },
  {
    id: 345,
    titulo: "El buzón de la esquina azul",
    autor: "Renato Sarmiento",
    precio: 8.55,
    imagen: "https://picsum.photos/seed/libro-345/1000/1000",
    descripcion: "Un buzón azul guarda cartas tardías y un cartero descubre por qué regresaban."
  },
  {
    id: 346,
    titulo: "Bajo el rumor del mercado nocturno",
    autor: "Verónica Gorostiaga",
    precio: 16.85,
    imagen: "https://picsum.photos/seed/libro-346/1000/1000",
    descripcion: "En el mercado nocturno, una florista halla una pista sobre su padre ausente."
  },
  {
    id: 347,
    titulo: "Crónicas del cine abandonado",
    autor: "Eugenio Valdés",
    precio: 24.20,
    imagen: "https://picsum.photos/seed/libro-347/1000/1000",
    descripcion: "Un cine abandonado proyecta recuerdos y un proyeccionista recupera su esperanza."
  },
  {
    id: 348,
    titulo: "Entre cometas y avenidas",
    autor: "Pilar Saavedra",
    precio: 13.25,
    imagen: "https://picsum.photos/seed/libro-348/1000/1000",
    descripcion: "Cometas sobre avenidas inspiran a un publicista a buscar una vida más sencilla."
  },
  {
    id: 349,
    titulo: "La escalera de los pasos honestos",
    autor: "Fabián Sepúlveda",
    precio: 21.55,
    imagen: "https://picsum.photos/seed/libro-349/1000/1000",
    descripcion: "Una escalera empinada obliga a parar y un hijo decide hablar con sinceridad."
  },
  {
    id: 350,
    titulo: "Bajo el cielo de los geranios",
    autor: "Josefina Lafuente",
    precio: 29.10,
    imagen: "https://picsum.photos/seed/libro-350/1000/1000",
    descripcion: "Geranios en balcones anuncian cambios y una vecina perdona una vieja traición."
  },
  {
    id: 351,
    titulo: "El cuaderno de la esquina sur",
    autor: "Florencia Salvatierra",
    precio: 9.10,
    imagen: "https://picsum.photos/seed/libro-351/1000/1000",
    descripcion: "Un cuaderno olvidado revela sueños y una estudiante decide arriesgarse por fin."
  },
  {
    id: 352,
    titulo: "Crónicas del huerto compartido",
    autor: "Agustín Villalba",
    precio: 14.65,
    imagen: "https://picsum.photos/seed/libro-352/1000/1000",
    descripcion: "En un huerto comunitario, semillas y discusiones terminan convirtiéndose en perdón."
  },
  {
    id: 353,
    titulo: "Bajo la escalera de madera",
    autor: "Rosario Perdomo",
    precio: 21.95,
    imagen: "https://picsum.photos/seed/libro-353/1000/1000",
    descripcion: "Bajo una escalera, una caja de fotos revela una paternidad que nadie imaginaba."
  },
  {
    id: 354,
    titulo: "Entre la miel y el barro",
    autor: "Fabián Velasco",
    precio: 33.25,
    imagen: "https://picsum.photos/seed/libro-354/1000/1000",
    descripcion: "Un apicultor y una alfarera unen fuerzas para salvar su valle de la sequía."
  },
  {
    id: 355,
    titulo: "La carta que llegó sin sobre",
    autor: "Marisol Sarmiento",
    precio: 12.85,
    imagen: "https://picsum.photos/seed/libro-355/1000/1000",
    descripcion: "Una carta sin sobre aparece en la mesa y obliga a decir lo que dolía."
  },
  {
    id: 356,
    titulo: "Crónicas de la plaza encendida",
    autor: "Horacio Luján",
    precio: 17.65,
    imagen: "https://picsum.photos/seed/libro-356/1000/1000",
    descripcion: "La plaza se enciende de fiesta y un músico descubre que aún puede empezar de nuevo."
  },
  {
    id: 357,
    titulo: "Bajo el sonido del ascensor",
    autor: "Teresa Rangel",
    precio: 8.35,
    imagen: "https://picsum.photos/seed/libro-357/1000/1000",
    descripcion: "Un ascensor viejo se detiene y dos vecinos se ven obligados a hablar con honestidad."
  },
  {
    id: 358,
    titulo: "Entre tejados y golondrinas nuevas",
    autor: "Camilo Santoro",
    precio: 20.95,
    imagen: "https://picsum.photos/seed/libro-358/1000/1000",
    descripcion: "Golondrinas llegan temprano y un pintor enfrenta su miedo al fracaso con calma."
  },
  {
    id: 359,
    titulo: "El reloj de la cocina azul",
    autor: "Amalia Briceño",
    precio: 26.90,
    imagen: "https://picsum.photos/seed/libro-359/1000/1000",
    descripcion: "En una cocina azul, un reloj marca horas distintas y revela un secreto familiar."
  },
  {
    id: 360,
    titulo: "Crónicas del muelle de madera",
    autor: "Ramiro Zúñiga",
    precio: 11.65,
    imagen: "https://picsum.photos/seed/libro-360/1000/1000",
    descripcion: "Un muelle cruje con cada ola y con una decisión que nadie quiere tomar."
  },
  {
    id: 361,
    titulo: "Bajo el paraguas amarillo",
    autor: "Pilar Montalvo",
    precio: 15.35,
    imagen: "https://picsum.photos/seed/libro-361/1000/1000",
    descripcion: "Un paraguas amarillo se comparte en tormenta y nace una amistad inesperada."
  },
  {
    id: 362,
    titulo: "Entre cuadernos y luciérnagas",
    autor: "Iván De la Cruz",
    precio: 29.10,
    imagen: "https://picsum.photos/seed/libro-362/1000/1000",
    descripcion: "Luciérnagas en el campo inspiran a un profesor a escribir la verdad de su pasado."
  },
  {
    id: 363,
    titulo: "La tienda de los recuerdos pequeños",
    autor: "Verónica Aguirre",
    precio: 18.25,
    imagen: "https://picsum.photos/seed/libro-363/1000/1000",
    descripcion: "En una tienda minúscula, cada objeto tiene historia y una clienta aprende a soltar."
  },
  {
    id: 364,
    titulo: "Crónicas del camino de piedra",
    autor: "Benjamín Ocampo",
    precio: 12.15,
    imagen: "https://picsum.photos/seed/libro-364/1000/1000",
    descripcion: "Un camino de piedra conduce a un pueblo escondido y a una promesa incumplida."
  },
  {
    id: 365,
    titulo: "Bajo el aroma del pan tostado",
    autor: "Sonia Alcázar",
    precio: 9.65,
    imagen: "https://picsum.photos/seed/libro-365/1000/1000",
    descripcion: "El pan tostado de la mañana trae recuerdos y una hija decide reconciliarse."
  },
  {
    id: 366,
    titulo: "Entre vitrinas y mareas",
    autor: "Leónidas Tovar",
    precio: 24.95,
    imagen: "https://picsum.photos/seed/libro-366/1000/1000",
    descripcion: "Un anticuario costero vende un reloj y descubre que pertenecía a su abuelo."
  },
  {
    id: 367,
    titulo: "El pasaje de las risas guardadas",
    autor: "Carmen Varela",
    precio: 16.75,
    imagen: "https://picsum.photos/seed/libro-367/1000/1000",
    descripcion: "Risas en cintas viejas devuelven vida a un pasaje que estaba muriendo."
  },
  {
    id: 368,
    titulo: "Crónicas del café de la esquina",
    autor: "Ariel Mena",
    precio: 11.15,
    imagen: "https://picsum.photos/seed/libro-368/1000/1000",
    descripcion: "En el café de la esquina, un camarero aprende a escuchar y cambia su destino."
  },
  {
    id: 369,
    titulo: "Bajo el cristal empañado",
    autor: "Lara Sepúlveda",
    precio: 19.55,
    imagen: "https://picsum.photos/seed/libro-369/1000/1000",
    descripcion: "Un cristal empañado dibuja pistas y una científica descubre un error que la persigue."
  },
  {
    id: 370,
    titulo: "Entre bicicletas y campanas",
    autor: "César Valdivia",
    precio: 29.35,
    imagen: "https://picsum.photos/seed/libro-370/1000/1000",
    descripcion: "Una bicicleta antigua lleva a un campanario y a una promesa que aún late."
  }

];

export default libros;