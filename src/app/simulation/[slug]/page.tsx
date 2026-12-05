
'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

import { Shell } from '@/components/chrome';
import { CareerGrid } from '@/components/career-card';
import { careers, directions } from '@/lib/data';

export default function CareersPage() {
  const [q, setQ] = useState('');
  const [domain, setDomain] = useState('all');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    const results = careers.filter((career) => {
      const matchesDomain =
        domain === 'all' || career.domainSlug === domain;

      const searchText =
        `${career.name} ${career.short} ${career.skills.join(' ')}`
          .toLowerCase();

      const matchesSearch = searchText.includes(q.toLowerCase());

      return matchesDomain && matchesSearch;
    });

    if (sort === 'az') {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === 'za') {
      results.sort((a, b) => b.name.localeCompare(a.name));
    }

    return results;
  }, [q, domain, sort]);

  return (
    <Shell>
      <section className="page-intro">
        <div className="eyebrow">
          <span />
          THE CAREER INDEX / 001—024
        </div>

        <h1>Find your kind of work.</h1>

        <p>
          24 профессии. 6 направлений. Не нужно знать ответ
          заранее — достаточно выбрать, что хочется исследовать.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="filter-bar">
          <label className="search-box">
            <Search size={16} />

            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Название, навык или интерес..."
            />
          </label>

          <select
            className="filter-select"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
          >
            <option value="all">Все направления</option>

            {directions.map((direction) => (
              <option
                key={direction.slug}
                value={direction.slug}
              >
                {direction.name}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="az">По алфавиту</option>
            <option value="za">В обратном порядке</option>
          </select>

          <span
            className="subtle"
            style={{ font: '10px var(--mono)' }}
          >
            {filtered.length} RESULTS
          </span>
        </div>

        {filtered.length > 0 ? (
          <CareerGrid items={filtered} />
        ) : (
          <div className="empty-state">
            Ничего не найдено. Попробуй изменить запрос или фильтр.
          </div>
        )}
      </section>
    </Shell>
  );
}

