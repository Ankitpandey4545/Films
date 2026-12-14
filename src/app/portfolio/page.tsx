import { Gallery, SectionTitle } from '@/components/Site';
import { photo } from '@/data/media';
export const metadata = { title: 'Portfolio' };
export default function PortfolioPage(){return <><section className="page-hero short-hero" style={{backgroundImage:`url(${photo('photo-1511285560929-80b456fea0bc',2000)})`}}><div className="hero-shade"/><div><span className="eyebrow">THE PORTFOLIO</span><h1>Moments in their<br/><em>own time.</em></h1><p>Real celebrations, little glances, all the things between.</p></div></section><section className="portfolio-page section-pad"><SectionTitle eyebrow="SELECTED WORK" title="A feeling, held still." text="Explore our photographs and films by the kind of celebration."/><Gallery/></section></>}
