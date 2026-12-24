/**
 * Textos em inglês. O tipo {@link Dicionario} vem do português: o `tsc`
 * acusa qualquer chave faltando ou sobrando.
 */
import type { Dicionario } from './pt-BR.js';

export const en: Dicionario = {
  // ---------- <head> ----------
  'meta.descricao':
    'Portfolio of Juliane Wahl, full stack developer: web systems built with React, TypeScript, Node.js and PostgreSQL, automations, and infrastructure with Docker and Kubernetes.',
  'meta.locale': 'en_US',
  'meta.ogTitulo': 'Juliane Wahl — Full Stack Developer',
  'meta.ogDescricao': 'Projects, skills and contact details of Juliane Wahl, full stack developer.',
  'meta.ogImagemAlt': 'Juliane Wahl, full stack developer, over the number grid of her portfolio.',

  // ---------- Geral ----------
  'geral.pularConteudo': 'Skip to content',
  'geral.voltarTopo': 'back to top',
  'geral.inicio': 'Juliane Wahl, home',
  'idioma.mudar': 'Change language',

  // ---------- Hero ----------
  'hero.concluido': 'complete',
  'hero.refinar': 'Refine a group',
  'hero.refinarDica': '← → choose · Enter refines',
  'hero.refinarAjuda':
    'Optional game. The arrow keys choose a group of numbers on the grid; Enter or Space refines it, filling one of the section folders.',
  'hero.fotoAlt': 'Black-and-white portrait of Juliane Wahl, with long hair, looking at the camera.',
  'hero.cargo': 'full stack developer',
  'hero.verProjetos': 'view projects',
  'hero.fimKicker': 'file complete · 100%',
  'hero.fimTitulo': 'Thank you for refining.',
  'hero.deNovo': 'start over',
  'hero.secoes': 'Sections',

  // ---------- Seções ----------
  'secao.sobre': 'About',
  'secao.projetos': 'Projects',
  'secao.habilidades': 'Skills',
  'secao.experiencia': 'Experience',
  'secao.contato': 'Contact',
  'pasta.sobre': 'About: refined',
  'pasta.projetos': 'Projects: refined',
  'pasta.habilidades': 'Skills: refined',
  'pasta.experiencia': 'Experience: refined',
  'pasta.contato': 'Contact: refined',

  // ---------- 01 Sobre ----------
  'sobre.ola': 'Hi, I’m',
  'sobre.nome': 'Name',
  'sobre.funcao': 'Role',
  'sobre.funcaoValor': 'Full stack developer',
  'sobre.formacao': 'Education',
  'sobre.formacaoValor': 'Software Engineering (final stretch)',
  'sobre.busca': 'Looking for',
  'sobre.buscaValor': 'Junior role · freelance',
  'sobre.p1':
    'I’m a full stack developer in the final stretch of a Software Engineering degree. I started out with programming logic in C and ended up on the web, where I found that I enjoy both ends: the part nobody sees and the part everyone sees.',
  'sobre.p2':
    'I learn a lot on my own. Beyond university, I’ve taken courses and earned certifications from Alura, Santander and USP.',
  'sobre.p3':
    'I’m now looking for a junior developer role where I can grow alongside a team, and I’m also open to freelance work building websites and systems for small businesses.',

  // ---------- 02 Projetos ----------
  'projetos.arquivo': 'File {n}',
  'projetos.tecnologias': 'Technologies',
  'projetos.codigo': 'code',
  'projetos.codigoDe': ' for {nome} on GitHub (opens in a new tab)',
  'projetos.verOnline': 'live demo',
  'projetos.verOnlineDe': ': {nome} (opens in a new tab)',
  'projetos.parque':
    'Management system for a water park in Canoinhas, Brazil: ticket and snack bar point of sale, kitchen display, inventory, staff and reports.',
  'projetos.devflow':
    'Product landing page for developers, with features, pricing and testimonials sections, plus animated code samples.',
  'projetos.anjos':
    'Website for an animal welfare NGO: a gallery of animals up for adoption and an admin panel with login, photo uploads and animal records. In progress, built as a pair.',
  'projetos.radar':
    'System that gathers junior developer job openings, scores how well each one matches, drafts the application answers and keeps the history. Nothing is sent without approval.',
  'projetos.cofrinho':
    'Personal finance tracker in reais and euros: entries through a Telegram bot, bank statement import (OFX and Open Finance) and a web dashboard with cards, installments and subscriptions.',
  'projetos.zapi':
    'Automation that reads contacts stored in Supabase and sends personalized WhatsApp messages through Z-API.',

  // ---------- 03 Habilidades ----------
  'habilidades.nivel': ': level {n} out of 100',

  // ---------- 04 Experiência ----------
  'exp.out': 'Oct {ano}',
  'exp.dez': 'Dec {ano}',
  'exp.bonistar.cargo': 'Full Stack Developer',
  'exp.bonistar.onde': 'Bonistar, travel agency',
  'exp.bonistar.1': 'Built new features for and maintained StarCore, the company’s ERP',
  'exp.bonistar.2': 'Created Star Live, a real-time sales dashboard shown on the team’s TV',
  'exp.bonistar.3': 'React, TypeScript and Vite on the front end, with PostgreSQL on Supabase',
  'exp.bonistar.4': 'Automated testing with Vitest',
  'exp.bonistar.5': 'Version control with Git and GitHub',
  'exp.jan': 'Jan {ano}',
  'exp.jul': 'Jul {ano}',
  'exp.parque.cargo': 'Full Stack Developer (independent project)',
  'exp.parque.1':
    'Built the park’s management system, which replaced paper-based records and is still in use',
  'exp.parque.2': 'Ticketing, snack bar, inventory and kitchen display integrated into a single system',
  'exp.parque.3':
    'React, TypeScript and Tailwind on the front end, with Node.js, Express and Prisma on the back end',
  'exp.parque.4': 'PostgreSQL database, with JWT login and separate access for each department',
  'exp.parque.5': 'Order printing on a Bluetooth thermal printer straight from the browser',
  'exp.aulas.cargo': 'Computer Science and Robotics Teacher (temporary)',
  'exp.aulas.onde': 'Bela Vista do Toldo City Hall',
  'exp.aulas.texto':
    'Taught computer and robotics classes, covering programming logic, everyday computer skills, and building and programming robots through hands-on work.',
  'exp.ugv.curso': 'Software Engineering',
  'exp.ugv.texto': 'Coursework completed; awaiting the graduation ceremony.',

  // ---------- 05 Contato ----------
  'contato.barra': '05 · CONTACT',
  'contato.seguro': 'secure connection',
  'contato.titulo': 'Let’s talk',
  'contato.linha': '> opening communication channels…',
  'contato.perfilDe': ' profile of Juliane Wahl (opens in a new tab)',
  'contato.email': 'Email',

  // ---------- Jogo ----------
  'jogo.pastaCheia': 'folder {pasta} full',
  'jogo.pastaEm': 'folder {pasta} at {valor}%',
  'jogo.refinado': 'Group refined: {pasta}. File {total}% complete.',
  'jogo.concluido': 'File complete: 100%. Thank you for refining.',
  'jogo.zerado': 'Progress reset. The folders are empty again.',
  'jogo.semGrupo': 'No group available right now. Wait for a new one to appear.',
};
