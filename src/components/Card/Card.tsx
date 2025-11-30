interface CardProps {
  title: string;
  content: string;
}

export const Card = ({ title, content }: CardProps) => (
  <div style={{ border: "1px solid #ccc", padding: 16, borderRadius: 8 }}>
    <h3>{title}</h3>
    <p>{content}</p>
  </div>
);
