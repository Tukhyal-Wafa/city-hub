import { useState, useEffect } from 'react';

// Using rss2json.com free tier to convert Dawn News RSS to JSON (no API key for basic)
// Dawn.com is Pakistan's most trusted English newspaper
const DAWN_RSS = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.dawn.com%2Ffeed';
const GEO_RSS  = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.geo.tv%2Frss%2F1';

// Curated real upcoming Lahore events (updated manually — real venues)
const LAHORE_EVENTS = [
  {
    id: 1,
    title: 'Lahore Literary Festival 2025',
    date: 'Feb 21-23, 2025',
    venue: 'Alhamra Arts Council, Mall Road',
    category: '📚 Literature',
    link: 'https://lahoreliteraryfestival.com',
  },
  {
    id: 2,
    title: 'Lahore Food Festival',
    date: 'Ongoing — Weekends',
    venue: 'Packages Mall, Walton Road',
    category: '🍔 Food',
    link: 'https://www.packagesmall.com',
  },
  {
    id: 3,
    title: 'PSL 2025 — Lahore Qalandars',
    date: 'Apr–May 2025',
    venue: 'Gaddafi Stadium, Lahore',
    category: '🏏 Cricket',
    link: 'https://www.pcb.com.pk/psl',
  },
  {
    id: 4,
    title: 'Lahore Art & Craft Mela',
    date: 'Monthly — Last Weekend',
    venue: 'Shakir Ali Museum, Gulberg',
    category: '🎨 Arts',
    link: 'https://www.alhamra.org.pk',
  },
  {
    id: 5,
    title: 'Basant Kite Festival',
    date: 'Spring Season',
    venue: 'Walled City, Lahore',
    category: '🪁 Festival',
    link: 'https://walledcitylahore.gop.pk',
  },
];

export default function useLahoreNews() {
  const [news, setNews]     = useState([]);
  const [events]            = useState(LAHORE_EVENTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchNews() {
      try {
        // Try Dawn first, fallback to Geo
        const res = await fetch(DAWN_RSS);
        const data = await res.json();

        if (cancelled) return;

        if (data.status === 'ok' && data.items?.length) {
          const items = data.items.slice(0, 8).map(item => ({
            id:          item.guid || item.link,
            title:       item.title,
            description: item.description?.replace(/<[^>]+>/g, '').slice(0, 120) + '...',
            link:        item.link,
            pubDate:     item.pubDate,
            source:      'Dawn News',
            image:       item.thumbnail || item.enclosure?.link || null,
            category:    item.categories?.[0] || 'Pakistan',
          }));
          setNews(items);
        } else {
          // Fallback: Geo TV
          const res2 = await fetch(GEO_RSS);
          const data2 = await res2.json();
          if (data2.status === 'ok' && data2.items?.length) {
            const items = data2.items.slice(0, 8).map(item => ({
              id:          item.guid || item.link,
              title:       item.title,
              description: item.description?.replace(/<[^>]+>/g, '').slice(0, 120) + '...',
              link:        item.link,
              pubDate:     item.pubDate,
              source:      'Geo News',
              image:       item.thumbnail || null,
              category:    item.categories?.[0] || 'Pakistan',
            }));
            setNews(items);
          }
        }
      } catch {
        // Silently fail — news is supplementary
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchNews();
    // Refresh every 15 minutes
    const interval = setInterval(fetchNews, 15 * 60 * 1000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  return { news, events, loading };
}
