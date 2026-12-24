/**
 * Textos em espanhol. O tipo {@link Dicionario} vem do português: o `tsc`
 * acusa qualquer chave faltando ou sobrando.
 */
import type { Dicionario } from './pt-BR.js';

export const es: Dicionario = {
  // ---------- <head> ----------
  'meta.descricao':
    'Portafolio de Juliane Wahl, desarrolladora full stack: sistemas web con React, TypeScript, Node.js y PostgreSQL, automatizaciones e infraestructura con Docker y Kubernetes.',
  'meta.locale': 'es_ES',
  'meta.ogTitulo': 'Juliane Wahl — Desarrolladora Full Stack',
  'meta.ogDescricao': 'Proyectos, habilidades y contacto de Juliane Wahl, desarrolladora full stack.',
  'meta.ogImagemAlt': 'Juliane Wahl, desarrolladora full stack, sobre la cuadrícula de números del portafolio.',

  // ---------- Geral ----------
  'geral.pularConteudo': 'Saltar al contenido',
  'geral.voltarTopo': 'volver arriba',
  'geral.inicio': 'Juliane Wahl, inicio',
  'idioma.mudar': 'Cambiar idioma',

  // ---------- Hero ----------
  'hero.concluido': 'completado',
  'hero.refinar': 'Refinar un grupo',
  'hero.refinarDica': '← → elige · Enter refina',
  'hero.refinarAjuda':
    'Juego opcional. Las flechas eligen un grupo de números en la cuadrícula; Enter o Espacio lo refina y llena una de las carpetas de sección.',
  'hero.fotoAlt': 'Retrato en blanco y negro de Juliane Wahl, de cabello largo, mirando a la cámara.',
  'hero.cargo': 'desarrolladora full stack',
  'hero.verProjetos': 'ver proyectos',
  'hero.fimKicker': 'archivo completado · 100%',
  'hero.fimTitulo': 'Gracias por refinar.',
  'hero.deNovo': 'de nuevo',
  'hero.secoes': 'Secciones',

  // ---------- Seções ----------
  'secao.sobre': 'Sobre mí',
  'secao.projetos': 'Proyectos',
  'secao.habilidades': 'Habilidades',
  'secao.experiencia': 'Experiencia',
  'secao.contato': 'Contacto',
  'pasta.sobre': 'Sobre mí: refinado',
  'pasta.projetos': 'Proyectos: refinado',
  'pasta.habilidades': 'Habilidades: refinado',
  'pasta.experiencia': 'Experiencia: refinado',
  'pasta.contato': 'Contacto: refinado',

  // ---------- 01 Sobre ----------
  'sobre.ola': 'Hola, soy',
  'sobre.nome': 'Nombre',
  'sobre.funcao': 'Rol',
  'sobre.funcaoValor': 'Desarrolladora full stack',
  'sobre.formacao': 'Formación',
  'sobre.formacaoValor': 'Ingeniería de Software (recta final)',
  'sobre.busca': 'Busco',
  'sobre.buscaValor': 'Puesto junior · freelance',
  'sobre.p1':
    'Soy desarrolladora full stack y estoy en la recta final de Ingeniería de Software. Empecé con lógica de programación en C y terminé en la web, donde descubrí que me gustan los dos extremos: la parte que nadie ve y la que todos ven.',
  'sobre.p2':
    'Aprendo mucho por mi cuenta. Además de la universidad, hice cursos y obtuve certificaciones en Alura, Santander y la USP.',
  'sobre.p3':
    'Ahora busco una oportunidad como desarrolladora junior para crecer junto a un equipo, y también estoy abierta a trabajos freelance de sitios web y sistemas para pequeñas empresas.',

  // ---------- 02 Projetos ----------
  'projetos.arquivo': 'Archivo {n}',
  'projetos.tecnologias': 'Tecnologías',
  'projetos.codigo': 'código',
  'projetos.codigoDe': ' de {nome} en GitHub (se abre en una pestaña nueva)',
  'projetos.verOnline': 'ver en línea',
  'projetos.verOnlineDe': ': {nome} (se abre en una pestaña nueva)',
  'projetos.parque':
    'Sistema web de gestión para un parque acuático de Canoinhas (Brasil): punto de venta de entradas y de cafetería, pantalla de cocina, control de inventario, personal e informes.',
  'projetos.devflow':
    'Landing page de producto para desarrolladores, con secciones de funciones, planes y testimonios, y ejemplos de código animados.',
  'projetos.anjos':
    'Sitio web para una ONG de protección animal: galería de animales en adopción y panel de administración con inicio de sesión, carga de fotos y registro de animales. En desarrollo, en pareja.',
  'projetos.radar':
    'Sistema que reúne vacantes junior de desarrollo, calcula la compatibilidad de cada una, prepara las respuestas de la postulación y guarda el historial. Nada se envía sin autorización.',
  'projetos.cofrinho':
    'Control de finanzas personales en reales y euros: registros mediante un bot de Telegram, importación de extractos (OFX y Open Finance) y panel web con tarjetas, cuotas y suscripciones.',
  'projetos.zapi':
    'Automatización que lee contactos guardados en Supabase y envía mensajes personalizados por WhatsApp con Z-API.',

  // ---------- 03 Habilidades ----------
  'habilidades.nivel': ': nivel {n} de 100',

  // ---------- 04 Experiência ----------
  'exp.out': 'oct {ano}',
  'exp.dez': 'dic {ano}',
  'exp.bonistar.cargo': 'Desarrolladora Full Stack',
  'exp.bonistar.onde': 'Bonistar, agencia de viajes',
  'exp.bonistar.1': 'Desarrollo de nuevas funciones y mantenimiento de StarCore, el ERP de la empresa',
  'exp.bonistar.2': 'Creación de Star Live, un panel de ventas en tiempo real que se muestra en la TV del equipo',
  'exp.bonistar.3': 'React, TypeScript y Vite en el front-end, con PostgreSQL en Supabase',
  'exp.bonistar.4': 'Pruebas automatizadas con Vitest',
  'exp.bonistar.5': 'Control de versiones con Git y GitHub',
  'exp.jan': 'ene {ano}',
  'exp.jul': 'jul {ano}',
  'exp.parque.cargo': 'Desarrolladora Full Stack (proyecto independiente)',
  'exp.parque.1':
    'Creación del sistema de gestión del parque, que reemplazó el control en papel y sigue en uso',
  'exp.parque.2': 'Taquilla, cafetería, inventario y pantalla de cocina integrados en un solo sistema',
  'exp.parque.3':
    'React, TypeScript y Tailwind en el front-end, con Node.js, Express y Prisma en el back-end',
  'exp.parque.4': 'Base de datos PostgreSQL, con inicio de sesión JWT y acceso separado por sector',
  'exp.parque.5': 'Impresión de pedidos en una impresora térmica Bluetooth directamente desde el navegador',
  'exp.aulas.cargo': 'Profesora de Informática y Robótica (temporal)',
  'exp.aulas.onde': 'Alcaldía de Bela Vista do Toldo',
  'exp.aulas.texto':
    'Di clases de informática y robótica: lógica de programación, uso de la computadora y montaje y programación de robots de forma práctica.',
  'exp.ugv.curso': 'Ingeniería de Software',
  'exp.ugv.texto': 'Carrera concluida, a la espera de la ceremonia de graduación.',

  // ---------- 05 Contato ----------
  'contato.barra': '05 · CONTACTO',
  'contato.seguro': 'conexión segura',
  'contato.titulo': '¿Hablamos?',
  'contato.linha': '> abriendo canales de comunicación…',
  'contato.perfilDe': ' de Juliane Wahl (se abre en una pestaña nueva)',
  'contato.email': 'Correo',

  // ---------- Jogo ----------
  'jogo.pastaCheia': 'carpeta {pasta} llena',
  'jogo.pastaEm': 'carpeta {pasta} al {valor}%',
  'jogo.refinado': 'Grupo refinado: {pasta}. Archivo {total}% completado.',
  'jogo.concluido': 'Archivo completado: 100%. Gracias por refinar.',
  'jogo.zerado': 'Progreso reiniciado. Las carpetas están vacías otra vez.',
  'jogo.semGrupo': 'No hay ningún grupo disponible ahora. Espera a que aparezca uno nuevo.',
};
