export const tools = [
  {
    icon: 'book',
    title: 'Generador de catálogos',
    desc: 'Convierte tus productos en catálogos profesionales listos para compartir con clientes y canales de venta.',
    tag: 'Disponible',
    size: 'lg',
  },
  {
    icon: 'label',
    title: 'Generador de etiquetas',
    desc: 'Etiquetas con código de barras, precio y datos clave, listas para imprimir en el formato que necesites.',
    tag: 'Disponible',
    size: 'md',
  },
  {
    icon: 'barcode',
    title: 'Generador de SKU',
    desc: 'Crea códigos únicos y consistentes con reglas propias. Adiós a los duplicados y al caos de inventario.',
    tag: 'Disponible',
    size: 'md',
  },
  {
    icon: 'layers',
    title: 'Y más herramientas',
    desc: 'Estamos construyendo un set completo para sellers: plantillas, exportaciones masivas y utilidades del día a día.',
    tag: 'En camino',
    size: 'sm',
  },
  {
    title: 'Compras',
    desc: 'Registra lo que compras a tus proveedores y mantén tu stock al día.',
    icon: 'cart',
    tag: 'Disponible',
    size: 'wide',
  },
  {
    title: 'Ventas',
    desc: 'Anota cada venta y mira cuánto ganas, sin hojas de cálculo.',
    icon: 'chart',
    tag: 'Disponible',
    size: 'wide',
  },
] as const

export const steps = [
  {
    n: '01',
    title: 'Carga tus productos',
    desc: 'Sube un Excel/CSV o agrégalos a mano. Sin configuraciones largas.',
  },
  {
    n: '02',
    title: 'Elige la herramienta',
    desc: 'Catálogo, etiquetas o SKU. Cada una con plantillas listas para usar.',
  },
  {
    n: '03',
    title: 'Descarga y vende',
    desc: 'Obtén tus archivos en segundos y úsalos en cualquier marketplace.',
  },
] as const

export const benefits = [
  {
    icon: 'clock',
    title: 'Ahorra tiempo',
    desc: 'Automatiza tareas repetitivas',
  },
  { icon: 'shield', title: 'Reduce errores', desc: 'Precisión y exactitud' },
  { icon: 'rocket', title: 'Escala sin límites', desc: 'Crece sin fricción' },
  { icon: 'gauge', title: 'Control total', desc: 'Todo ordenado en un lugar' },
  {
    icon: 'coin',
    title: 'Más rentabilidad',
    desc: 'Enfócate en lo que importa',
  },
] as const

export const faqs = [
  {
    q: '¿Qué es FazSeller?',
    a: 'Herramientas para vendedores de e-commerce: generas catálogos, etiquetas y SKU en minutos, y pronto podrás actualizar stock y precio.',
  },
  {
    q: '¿Tiene costo?',
    a: 'Puedes empezar gratis. Todos los planes incluyen todas las funcionalidades; solo cambia la cantidad de productos que gestionas.',
  },
  {
    q: '¿Qué pasa si mi catálogo crece?',
    a: 'Puedes subir de plan en cualquier momento. Tus datos y configuraciones se conservan.',
  },
  {
    q: '¿Necesito experiencia previa?',
    a: 'No. Las plantillas te guían paso a paso. Si ya vendes a escala, puedes personalizar formatos y trabajar en lote.',
  },
  {
    q: '¿Cómo subo mis productos?',
    a: 'Puedes importar un archivo Excel o CSV, o registrarlos manualmente, como prefieras.',
  },
  {
    q: '¿Sirve si vendo en marketplaces o tiendas online?',
    a: 'Sí, vendas donde vendas. FazSeller es tu base de control: ordenas productos, precios y SKU en un solo lugar, imprimes etiquetas para tu almacén y compartes catálogos con tus clientes. No necesitas conectar ningún canal para usarlo.',
  },
] as const

export const currency = 'S/'

export const plans = [
  {
    name: 'Free',
    products: '50',
    desc: 'Descubre FazSeller y empieza a organizar tu negocio sin costos.',
    monthly: 0,
    yearly: 0,
    cta: 'Empezar gratis',
    featured: false,
    features: [
      'Herramientas esenciales',
      '3 catálogos PDF al mes',
      'Plantillas básicas',
      'Gestión de productos',
    ],
  },
  {
    name: 'Starter',
    products: '500',
    desc: 'Organiza tus productos y simplifica las tareas de tu negocio.',
    monthly: 79,
    yearly: 63,
    cta: 'Elegir Starter',
    featured: false,
    features: [
      'Todas las herramientas esenciales',
      '20 catálogos PDF al mes',
      'Plantillas estándar',
      'Importación básica de Excel',
      'Personalización básica',
    ],
  },
  {
    name: 'Pro',
    products: '5,000',
    desc: 'Optimiza tu operación con herramientas avanzadas y mayor capacidad.',
    monthly: 149,
    yearly: 119,
    cta: 'Elegir Pro',
    featured: true,
    features: [
      'Todo lo de Starter',
      '100 catálogos PDF al mes',
      'Generación masiva',
      'Importación masiva de Excel',
      'Plantillas avanzadas',
      'Hasta 3 trabajadores',
    ],
  },
  {
    name: 'Business',
    products: '12,000',
    desc: 'Escala tu negocio con mayor capacidad y gestión de equipo.',
    monthly: 249,
    yearly: 199,
    cta: 'Elegir Business',
    featured: false,
    features: [
      'Todo lo de Pro',
      '300 catálogos PDF al mes',
      'Hasta 5 trabajadores',
      'Personalización avanzada',
      'Mayor capacidad de procesamiento',
      'Soporte prioritario',
    ],
  },
] as const

export const allPlansInclude = [
  'Generador de catálogos',
  'Generador de etiquetas',
  'Generador de SKU',
  'Exportaciones sin marca de agua',
  'Futuras herramientas incluidas',
  'Actualización de stock y precio (cuando se lance)',
] as const

export const planFaq = {
  q: '¿Cómo funcionan los planes?',
  a: 'Todos los planes incluyen todas las funcionalidades. Lo único que cambia es la cantidad de productos que puedes gestionar. Puedes cambiar de plan cuando tu catálogo crezca.',
}
