import WritingLayout from '../components/WritingLayout';
import styles from '@/styles/Writing.module.css';

const READ = [
  { year: 2026, books: [
    { title: 'Red Rising', author: 'Pierce Brown', note: 'Read it in 48 hours. Awesome book.' },
    { title: 'A Psalm for the Wild-Built', author: 'Becky Chambers', note: 'Nice and whimsical. I enjoyed it, but I\'m not sure I have the desire to read the second one.' },
    { title: 'To Be Taught, If Fortunate', author: 'Becky Chambers', note: 'Existential and interstellar. Pretty sad, and I really enjoy melancholy books.' },
    { title: 'Klara and the Sun', author: 'Kazuo Ishiguro', note: 'Beautiful and profound. I think they\'re going to butcher the movie.' },
    { title: 'The Last Unicorn', author: 'Peter S. Beagle', note: 'Whimsical and fun. I can\'t believe I hadn\'t heard of it before.' },
    { title: 'Rhythm of War', author: 'Brandon Sanderson' },
    { title: 'Oathbringer', author: 'Brandon Sanderson' },
    { title: 'Words of Radiance', author: 'Brandon Sanderson' },
    { title: 'The Way of Kings', author: 'Brandon Sanderson' },
    { title: 'Piranesi', author: 'Susanna Clarke' },
    { title: 'Tress of the Emerald Sea', author: 'Brandon Sanderson' },
  ] },
  { year: 2025, books: [
    { title: 'The Hero of Ages', author: 'Brandon Sanderson' },
    { title: 'The Well of Ascension', author: 'Brandon Sanderson' },
    { title: 'The Final Empire', author: 'Brandon Sanderson' },
    { title: 'The Plague', author: 'Albert Camus' },
    { title: 'The House of Cross', author: 'James Patterson' },
    { title: 'The Wise Man\'s Fear', author: 'Patrick Rothfuss' },
    { title: 'The Name of the Wind', author: 'Patrick Rothfuss' },
    { title: 'Onyx Storm', author: 'Rebecca Yarros' },
    { title: 'Iron Flame', author: 'Rebecca Yarros' },
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  ] },
];

const READING = [
  { title: 'The Codex', author: 'Scott Alexander', href: 'https://www.lesswrong.com/codex' },
];

// Started or planned, then set aside. I may not come back to these.
const TABLED = [
  { title: 'The Technological Republic', author: 'Alexander C. Karp and Nicholas W. Zamiska' },
  { title: 'A Prayer for the Crown-Shy', author: 'Becky Chambers', note: 'The sequel to A Psalm for the Wild-Built.' },
];

function Book({ b }) {
  return (
    <div className={styles.book}>
      <h4>{b.href ? <a href={b.href}>{b.title}</a> : b.title}</h4>
      <p className={styles.bookMeta}>{b.author}</p>
      {b.note && <p>{b.note}</p>}
    </div>
  );
}

export default function Books() {
  return (
    <WritingLayout>
      <p style={{marginBottom: '30px', textAlign: 'center', fontSize: '1.1rem'}}>
        What I'm reading now, what I've set aside, and what I've read, newest first.
      </p>

      <h3 className={styles.bookHeading}>Reading now</h3>
      {READING.map((b) => <Book key={b.title} b={b} />)}

      <h3 className={styles.bookHeading}>Tabled, may not read</h3>
      {TABLED.map((b) => <Book key={b.title} b={b} />)}

      {READ.map(({ year, books }) => (
        <div key={year}>
          <h3 className={styles.bookHeading}>Read in {year}</h3>
          {books.map((b) => <Book key={b.title} b={b} />)}
        </div>
      ))}
    </WritingLayout>
  );
}
