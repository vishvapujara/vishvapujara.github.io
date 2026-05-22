import type { Article } from '../../lib/schemas/article';
import { Card } from '../atoms/Card';
import { Tag } from '../atoms/Tag';
import styles from './PostCard.module.css';

interface PostCardProps {
  article: Article;
}

export function PostCard({ article }: PostCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Card href={`/articles/${article.slug}`} title={article.category}>
      <h3 className={styles.title}>{article.title}</h3>
      <p className={styles.excerpt}>{article.excerpt}</p>
      <div className={styles.tags}>
        {article.tags.slice(0, 4).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
      <div className={styles.meta}>
        <span className={styles.date}>{formattedDate}</span>
        <span className={styles.separator}>·</span>
        <span className={styles.readingTime}>{article.readingTime} min</span>
      </div>
    </Card>
  );
}
