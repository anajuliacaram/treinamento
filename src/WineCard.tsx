type WineCardProps = {
  title: string;
  subtitle: string;
  scores?: string;
  icon: string;
  selected?: boolean;
  onClick?: () => void;
};

export function WineCard({
  title,
  subtitle,
  scores,
  icon,
  selected = false,
  onClick,
}: WineCardProps) {
  return (
    <button
      type="button"
      className={`wine-card${selected ? " is-selected" : ""}`}
      onClick={onClick}
    >
      <div className="wine-card__icon" aria-hidden="true">
        {icon}
      </div>
      <div className="wine-card__content">
        <div className="wine-card__title">{title}</div>
        <div className="wine-card__subtitle">{subtitle}</div>
        {scores ? <div className="wine-card__scores">★ {scores}</div> : null}
      </div>
      <div className="wine-card__arrow" aria-hidden="true">
        {selected ? "▴" : "›"}
      </div>
    </button>
  );
}
