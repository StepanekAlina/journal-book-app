import type { JournalElement } from '../../types/JournalElement';
import './PreviewBook.css';

type Props = {
    elements: JournalElement[];
    leftPage: number;
    rightPage: number;
};

function PreviewBook({ elements, leftPage, rightPage }: Props) {
    const leftElements = elements.filter(
        (element) => (element.page ?? 1) === leftPage
    );

    const rightElements = elements.filter(
        (element) => (element.page ?? 1) === rightPage
    );
    function renderElement(element: JournalElement) {
        return (
            <div
                key={element.id}
                className="preview-element"
                style={{
                    left: element.x,
                    top: element.y,
                    width: element.width,
                    height: element.height,
                }}
            >
                {element.type === 'text' && (
                    <div className="preview-text">{element.content}</div>
                )}

                {element.type === 'image' && (
                    <img
                        className="preview-image"
                        src={element.content}
                        alt="Journal"
                    />
                )}
            </div>
        );
    }

    return (
        <div className="preview-book">
            <div className="preview-page">
                {leftElements.map(renderElement)}
            </div>

            <div className="preview-spine" />

            <div className="preview-page">
                {rightElements.map(renderElement)}
            </div>
        </div>
    );
}

export default PreviewBook;