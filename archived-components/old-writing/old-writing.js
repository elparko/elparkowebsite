import WritingLayout from '../components/WritingLayout';
import styles from '@/styles/Writing.module.css';

const PIECES = [
  {
    title: 'Wanted',
    date: 'September 12, 2016',
    lines: [
      'That’s my face there on the wall',
      'What went down I can’t recall.',
      'Wanted for theft, murder, and treason,',
      'But I can’t think of any real reason.',
    ],
  },
];

export default function OldWriting() {
  return (
    <WritingLayout>
      <p style={{marginBottom: '30px', textAlign: 'center', fontSize: '1.1rem'}}>
        Old poems, notes, and other writing.
      </p>

      {PIECES.map((piece) => (
        <article key={piece.date} className={styles.piece}>
          {piece.title && <h3 style={{marginBottom: '0.2rem'}}>{piece.title}</h3>}
          <p className={styles.pieceDate}>{piece.date}</p>
          <p className={styles.poem}>{piece.lines.join('\n')}</p>
        </article>
      ))}
    </WritingLayout>
  );
}
