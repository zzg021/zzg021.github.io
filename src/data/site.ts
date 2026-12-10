import { getCollection, getEntry } from 'astro:content';

export async function getHome() {
  const home = await getEntry('home', 'home');
  if (!home) throw new Error('src/content/home.md is missing.');
  return home;
}

export async function getArticles() {
  const articles = await getCollection('writing');
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
