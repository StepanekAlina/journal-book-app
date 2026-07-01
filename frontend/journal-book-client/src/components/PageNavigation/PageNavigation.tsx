import './PageNavigation.css';

type Props = {
  direction: 'left' | 'right';
  onClick: () => void;
};

function PageNavigation({ direction, onClick }: Props) {
  return (
    <button className="page-nav-button" onClick={onClick}>
      {direction === 'left' ? '‹' : '›'}
    </button>
  );
}

export default PageNavigation;