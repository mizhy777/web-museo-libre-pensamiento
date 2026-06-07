import { HistoricalDocument, TreasureItem, CulturalEvent } from './types';

export const HISTORICAL_DOCUMENTS: HistoricalDocument[] = [
  {
    id: 'constitucion-1821',
    title: 'Actas de la Constitución de Cúcuta de 1821',
    date: '30 de Agosto de 1821',
    shortDescription: 'Manuscritos originales que declaran la unificación federal y las bases de la Gran Colombia en el templo de Villa del Rosario.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-_rwyJ8C8rDGkENb-ydUB6vT4PqPQqxTQ4yf-iic3mM9xigmEq_cTaY1U-7s6jJUe6eDD77r-sR15Mdo5JqdSRzSWGpol0my6UfQkzKf6l_3ck-qVA3O_zHbIgUedFvLPp4W8yLH8tXevAlkHu7-VSxDuRSV8Czj3TvY1XGqFw8qP_PIcqBBFCNQJJxF8VBSo_uwwZydR0M_bu757WKxIZl3tEjl9Bw15PKYJ2n3kZg9Ror4CTEsF83_Yucsb4R08_QCS15-bb-4',
    transcriptSpanish: `En el nombre de Dios, Creador y Regulador del Universo... Nosotros los Representantes de los pueblos de la Nueva Granada y Venezuela, reunidos en Congreso General, con el fin de asegurar la independencia nacional y consagrar para siempre el imperio de la libertad, de la igualdad y de la fraternidad concordamos en dictar la Constitución Política de la República de Colombia en esta histórica villa de El Rosario...`,
    analysisPrompt: 'Analiza el sesgo teológico contrastado con las ideas ilustradas en el preámbulo de la Constitución de 1821 en Villa del Rosario.',
    context: 'Este documento selló la unión de Colombia, Panamá, Venezuela y Ecuador, instituyendo por primera vez la abolición del tributo indígena y las bases de la libertad de partos.'
  },
  {
    id: 'correo-orinoco-1820',
    title: 'Edición Especial del "Correo del Orinoco"',
    date: '12 de Septiembre de 1820',
    shortDescription: 'Gaceta revolucionaria impresa bajo el mandato de Bolívar que proclama el libre pensamiento científico y político.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZXCM9ngLPU0ZR-b2-yHy8FTi58vSl3dLvSLSNz91a05KChRH5n6jzAKzHeVN4ikar2rWzPAnMhtlxkavQ8E2YG7ZNelEL9rMeaa1Jwd6p0O-Ii2C06Sszt9Kd0IDAszS-XYcCFNjH55l2sDPbc_v5cf0X2PcWzD_RH3vsuihx0pIyJWmyKoIpIuXMwB4UV6WNd-Zj6yjUNDN-yj45Wcl2_ABJ_N6loBww5rExyY9-6evLt5hEGKYZca5sk9CeARp4XvAEDgGL36Y',
    transcriptSpanish: `Somos libres en la medida en que ejercitamos la imprenta con rectitud. Las mentes ignorantes culpan al libre arbitrio, mas los sabios entienden que las luces y la educación pública son los pilares invencibles contra los déspotas europeos. En Villa del Rosario se fragua la asamblea que extinguirá las cadenas opresoras...`,
    analysisPrompt: 'Estudia el rol de la prensa revolucionaria americana y cómo el "Correo del Orinoco" construyó la retórica republicana clásica en la frontera tachirense.',
    context: 'Periódico fundado por Simón Bolívar para contrarrestar la propaganda realista de "La Gaceta de Caracas". Representa la culminación de la diplomacia mediática revolucionaria.'
  },
  {
    id: 'manifiesto-libertad',
    title: 'Borrador sobre la Libertad de Imprenta',
    date: '04 de Julio de 1821',
    shortDescription: 'Carta académica enviada por diputados ilustrados debatiendo las limitaciones morales del pensamiento crítico público.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-_rwyJ8C8rDGkENb-ydUB6vT4PqPQqxTQ4yf-iic3mM9xigmEq_cTaY1U-7s6jJUe6eDD77r-sR15Mdo5JqdSRzSWGpol0my6UfQkzKf6l_3ck-qVA3O_zHbIgUedFvLPp4W8yLH8tXevAlkHu7-VSxDuRSV8Czj3TvY1XGqFw8qP_PIcqBBFCNQJJxF8VBSo_uwwZydR0M_bu757WKxIZl3tEjl9Bw15PKYJ2n3kZg9Ror4CTEsF83_Yucsb4R08_QCS15-bb-4',
    transcriptSpanish: `¿Podremos los colombianos gozar de una crítica pura si reservamos a los eclesiásticos el arbitrio del censor? Propone el ciudadano diputado que todo escrito de índole no dogmático sea dispensado de examen previo. La razón humana madura únicamente tropezando y corrigiéndose en la plaza del debate libre...`,
    analysisPrompt: 'Discute el conflicto de poder entre la Iglesia Católica colonial y los legisladores laicos ilustrados colombianos presentes en el Congreso de Cúcuta.',
    context: 'Este borrador muestra las disputas internas reales que se sostuvieron en las sesiones nocturnas del Templo Histórico previo al decreto oficial sobre libertad de imprenta.'
  }
];

export const TREASURES: TreasureItem[] = [
  {
    id: 'astrolabio-bronce',
    title: 'Esfera Armilar y Astrolabio de Bronce',
    category: 'Instrumentos Científicos',
    century: 'Siglo XVIII',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0uDRmHge9pGLtYAKwKVKYqbSEpkjSXFX-ch3FNSrT7ihn6wOPIh25zqKp6xwxPWqwpaHMCDKbC4JkAdO5_OJxn2Ln1tsbHa8e5YLt1AuwmyPFRbUg97_mgNixtHvi9DnX-tmQw9dsJDMrkSDYi-YIkYwW66Kgk0z8lrcpSKJHg7DauDWsVmrls7bsZrR0F92JSEmhcNU6Tg3-aWR56b_Zd4TjqGQYLzH4BuqigoeyTWstpFfxW1NFATJnY200vTT0oyyqRpl2Ws0',
    shortDesc: 'Instrumento astronómico francés utilizado por naturalistas criollos para cartografiar el cielo de la Nueva Granada.',
    description: 'Este magnífico astrolabio y esfera armilar de bronce tallado a mano encarna el espíritu de la Ilustración hispánica en el Nuevo Reino. Perteneció al gabinete de geografía experimental e indica el tránsito hacia un pensamiento secular fundado en la observación empírica del cosmos.',
    provenance: 'Donado por los descendientes de la Expedición Botánica de Francisco José de Caldas.'
  },
  {
    id: 'primeras-ediciones',
    title: 'Compendio de Enciclopedistas Prohibidos',
    category: 'Libros Antiguos',
    century: 'Siglos XVII - XVIII',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZXCM9ngLPU0ZR-b2-yHy8FTi58vSl3dLvSLSNz91a05KChRH5n6jzAKzHeVN4ikar2rWzPAnMhtlxkavQ8E2YG7ZNelEL9rMeaa1Jwd6p0O-Ii2C06Sszt9Kd0IDAszS-XYcCFNjH55l2sDPbc_v5cf0X2PcWzD_RH3vsuihx0pIyJWmyKoIpIuXMwB4UV6WNd-Zj6yjUNDN-yj45Wcl2_ABJ_N6loBww5rExyY9-6evLt5hEGKYZca5sk9CeARp4XvAEDgGL36Y',
    shortDesc: 'Colección encuadernada en cuero de textos de Diderot, Rousseau y Voltaire introducidos clandestinamente.',
    description: 'Libros que desafiaron el Index Librorum Prohibitorum de la Inquisición española. Fueron leídos por próceres colombianos como Antonio Nariño y Francisco de Paula Santander para formular sus principios de constitucionalismo e independencia racional.',
    provenance: 'Recuperado de la biblioteca clandestina histórica incautada en Pamplona, de donde fue trasladado a Villa del Rosario.'
  },
  {
    id: 'cronometro-bolsillo',
    title: 'Mecanismo de Relojería y Cronógrafo de Bolsillo',
    category: 'Relojes de Época',
    century: 'Siglo XIX',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKn2M-TqOI7dFnrYmmme4zC9xAEZ2UNdX1pA8Z7QxZePhkDMEQ0SRlgaqLnzqZUVMS0nrhVVHF_zsBh9vq-HbZU40qjAiLTCfUktNDQu1_gj9Bjnggn-hLbmbCQKcyiuOR1mLyUKb3W5xj7wVyBfq3SIoM2M8YiiMecrOXZXB1TThctvGz9CJjiK5_qXgs0SNwL6ix2mOzMrjAh4giBtR3MvoURDiZap-N99SZBC31xNOLzPE__envH1yDw3YaBh0MxB5ktEN7lCE',
    shortDesc: 'Cronógrafo astronómico de oro expuesto que simboliza la medida racional del tiempo contra la providencia medieval.',
    description: 'Este finísimo artefacto relojero muestra los engranajes expuestos de un escape suizo del siglo XIX, reflejo de la Revolución Industrial y la mecanización exacta de la escala del tiempo. Es un tributo al pensamiento positivista y a los avances científicos del asambleísmo.',
    provenance: 'Perteneciente al militar e intelectual Francisco de Paula Santander, custodio de las leyes colombianas.'
  },
  {
    id: 'araña-cristal',
    title: 'Lámpara de la Gran Convención de Ocaña',
    category: 'Reliquias Institucionales',
    century: 'Siglo XIX',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFEWVaXVOp2esmG26WJl8JA-autmNJeBUQlnzvpN5xwfGWM6dhcVKC8plHue1SPp3beKAAONdQIwHwlnJjiQFH1DLm0iBxlpURMSYqsyIJVcR1VZi0HUHU1HlfJNjSp8AZnLIo8olyAYW07lqcELBzq2LhvP7g9GdPJo0ioZleW7L3wIKLlxtaSXN0n9m2dy2PBJQ3r54Ubil6RIWlb861bj2k0qSEz_WNFLjfnnGLqSQQmsvvGGKE7rcy0se89zKz7P9KH8bLE4E',
    shortDesc: 'Magna obra de cristal de plomo que iluminó los acalorados debates sobre el centralismo santanderista y la dictadura bolivariana.',
    description: 'Un candelabro monumental que presidió los recintos institucionales más solemnes de la frontera binacional. Custodio mudo de discursos apasionados que decidieron el destino de tres repúblicas unidas.',
    provenance: 'Rescatado del palacio de gobierno constituyente republicano y restaurado localmente por maestros artesanos.'
  }
];

export const CULTURAL_SERVICES: CulturalEvent[] = [
  {
    id: 'exposiciones',
    title: 'Exposiciones de Época',
    subtitle: 'Recorridos Curados',
    description: 'Instalaciones que narran de manera vívida y cronológica el nacimiento y consagración de los dogmas de libre pensamiento en Suramérica.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASmdkZ1f0Rst_qvLF_59SF7JsXxhQGl1uc4MHEYgiqTSKjdZAaZj136Q9hPAverBMl4V6fePy83c40aoYHDbftlf1Uv8DCUuYl-HUcSgkDYc4lclpWe1bV4GdxLHsEcrkB-YWNVeXziAw7WnfvI0_gf3Ul3cm3R0MbIF_vRrR5-l7AkPHsqn6_lpGE--03NmESnyOj0wzmtGs1A7CnV0agLm20v94wOMZck_SWpnURxA1GNzQOAlfwbklzzaapZPICwWttofmGex0',
    details: 'Nuestras galerías cuentan con un diseño de iluminación focalizada de nivel museístico, vitrinas climatizadas inertes de seguridad alemana para papiros y cartas de los libertadores, y paneles de interpretación académica que vinculan artefactos arqueológicos reales.'
  },
  {
    id: 'debates',
    title: 'Asambleas y Talleres',
    subtitle: 'Intersticio Filosófico',
    description: 'Talleres tradicionales de caligrafía dieciochesca, foros de constitucionalismo comparado, y simposios de filosofía libre.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN7h-1W5V4Bq2FtPHhnbmufnhPeYlJvNFmfC435uOnwEDWc5LSGZQukXCrPuPQ8wVQBKUrRlqtwQmN3eVZiRz7eAPk7rJSyqI4A9SBwM58P_4jV2egyjUPTA_D-K8AEGQ2orwofiG6ZOjE1ldXE5Z9RixqbyvfFnh9UHOovhEJM4CmSy6zGCsD8XdjjoVuRZ8MrGYqRQ_BtqGxQYQtu7G_xbXeJEe3feYjFSkWpiri8y9UaBu6ZJsBOIo6gf7HRBF6rYYhI4StfkI',
    details: 'Un laboratorio activo de oratoria e intercambio. El museo promueve la reconciliación comunitaria de la frontera a través de la argumentación metódica y racional, alejando el sectarismo ideológico.'
  },
  {
    id: 'cultural-gala',
    title: 'Recitales y Galas Especiales',
    subtitle: 'Noches Históricas de Época',
    description: 'Conciertos de cámara tocados con instrumentos de época barrocos, cenas de debate ilustrado y galas académicas en el jardín.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwAK5Cwupj6o73m72H2XzANwDgrcm9PKtv7WYoKXtnWPovjjwtK8c5bGfXkJiatpz8VVRmU6Z3MEYyFLM8Z-ak_L7vNzvr75grLeCcjAVUtbOQIetfpw8sTvzuFW9-SUJuexblTuo0xZIJp2KzXaCr4RDjeSId0YS_w7dE4KgdMCh-wUurN_nz_MQ3O5yimJBneqqVTIimwvHw2k4ytxa2rdLoJKoRQc6ccBHux0QYzOzx_PNr0P64pL7lb_ZSnOpnee6GORwhVck',
    details: 'Las noches bajo las estrellas de Villa del Rosario recrean las tertulias ilustradas del siglo XIX en Pamplona y Cúcuta. Una fusión de música clásica criolla, poesía revolucionaria y vino patrimonial de uvas locales.'
  }
];

export const DEBATE_TOPICS = [
  {
    id: 'federalismo-centralismo',
    title: 'Federalismo vs Centralismo (1821)',
    description: '¿Debía la naciente Gran Colombia fragmentarse en estados soberanos libres o centralizar su poder legislativo en Bogotá para ganar cohesión militar?',
    quote: '"La unión centralista nos protege de la anarquía; las provincias soberanas nos aproximan a la tiranía local."',
    starterPrompt: 'Propón defender la soberanía regional de Venezuela o la Nueva Granada frente al centralismo militar de Bolívar, basándote en que el libre pensamiento exige de autonomías federativas.'
  },
  {
    id: 'sufragio-censitario',
    title: 'Sufragio Universal vs Censitario Ilustrado',
    description: '¿Es el derecho al voto un rasgo inalienable de la razón humana, o requería la Colombia originaria que los votantes supieran leer e imprimir para ejercer un voto ilustrado libre?',
    quote: '"El voto del ignorante nos arrastra a las pasiones de la demagogia colonial; el criterio educado salva la legalidad republicana."',
    starterPrompt: 'Aboga por la implantación de un sufragio inclusivo inmediato para afrocolombianos e indígenas argumentando que la igualdad republicana antecede al saber académico.'
  },
  {
    id: 'iglesia-estado',
    title: 'Secularización del Estado Ilustrado',
    description: 'Las disputas sobre el patronato eclesiástico republicano y si los decretos episcopales debían someterse a la soberanía constitucional laica.',
    quote: '"Un Estado libre soberano no puede tolerar a un pontífice extranjero rigiendo las leyes de sus ciudadanos."',
    starterPrompt: 'Defiende la total laicidad escolar y jurídica ante el Congreso de Cúcuta argumentando que los dogmas devoran el germen del pensamiento libre y la investigación natural.'
  }
];
