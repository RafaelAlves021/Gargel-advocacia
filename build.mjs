import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { templates } from './src/modelos.mjs';

const root = fileURLToPath(new URL('./', import.meta.url));
const source = join(root, 'src');
const output = join(root, 'dist');
const readContent = async (file) => JSON.parse(await readFile(join(source, 'conteudo', file), 'utf8'));
const [office, team, areas, guides] = await Promise.all([
  readContent('escritorio.json'), readContent('equipe.json'), readContent('areas.json'), readContent('guias.json')
]);

const pages = [
  ['', 'inicio', 'Gargel & Gargel Advogados | Realengo, Rio de Janeiro', office.apresentacao, (view) => view.home()],
  ['quemsomos/', 'escritorio', 'O escritório', 'Conheça a missão, a forma de atuação e o compromisso com a comunicação da Gargel & Gargel Advogados.', (view) => view.about()],
  ['areasdeatuacao/', 'areas', 'Áreas de atuação', 'Áreas de atuação da Gargel & Gargel: criminal, cível, consumerista, previdenciária, militar e trabalhista.', (view) => view.areas()],
  ['advogados/', 'equipe', 'Nossa equipe', 'Conheça os advogados da Gargel & Gargel, suas trajetórias e inscrições na OAB/RJ.', (view) => view.team()],
  ['artigos/', 'conteudos', 'Conteúdos jurídicos', 'Guias da Gargel & Gargel Advogados para entender termos e situações do dia a dia.', (view) => view.guides()],
  ['contato/', 'contato', 'Fale conosco', 'WhatsApp, e-mail e endereço da Gargel & Gargel Advogados em Realengo, Rio de Janeiro.', (view) => view.contact()],
  ['lgpd/Politica-de-Privacidade.html', 'privacidade', 'Política de privacidade', 'Informações sobre a navegação e os dados enviados aos canais de atendimento da Gargel & Gargel.', (view) => view.privacy()],
  ...team.map((person) => [person.rota, 'equipe', person.nome, `${person.nome} — OAB/RJ ${person.oab}. ${person.bio[0]}`, (view) => view.person(person)]),
  ...areas.map((area) => [area.rota, 'areas', area.nome, area.resumo, (view) => view.area(area)]),
  ...guides.map((guide) => [guide.rota, 'conteudos', guide.titulo, guide.resumo, (view) => view.guide(guide)])
];

await mkdir(output, { recursive: true });
await cp(join(source, 'assets'), join(output, 'assets'), { recursive: true });
await writeFile(join(output, '.nojekyll'), '');

for (const [route, section, label, description, render] of pages) {
  const filename = route.endsWith('/') || !route ? route + 'index.html' : route;
  const depth = filename.split('/').length - 1;
  const prefix = depth ? '../'.repeat(depth) : './';
  const link = (target) => target.startsWith('#') ? target : prefix + target.split('/').map(encodeURIComponent).join('/');
  const view = templates({ office, team, areas, guides, link, section });
  const title = section === 'inicio' ? label : `${label} | ${office.nome}`;
  const path = join(output, filename);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, view.shell({ title, description, content: render(view) }), 'utf8');
}

console.log(`${pages.length} páginas estáticas em ${output}`);
