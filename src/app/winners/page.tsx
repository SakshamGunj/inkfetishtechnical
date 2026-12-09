import type { Metadata } from 'next';
import WinnersClient from './WinnersClient';

export const metadata: Metadata = {
  title: 'Hall of Winners | Inkfetish Publications',
  description:
    'Explore official winners and laureates across Inkfetish Publications writing contests and literary awards — including September Writing Competition, People’s Choice Award, Shakespeare Poetry Award, Poetry Festival, Bharat Writes, and AuthorVerse Summit.',
};

export default function WinnersPage() {
  return <WinnersClient />;
}
