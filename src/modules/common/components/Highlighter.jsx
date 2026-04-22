import ReactHighlighter from "react-highlight-words";
import { useSearchParams } from "react-router-dom";

const Highlighter = ({ textToHighlight, searchWordsKey }) => {
  const [searchParams] = useSearchParams();
  const searchWords = searchParams.get(searchWordsKey) ?? null;

  if (!searchWords) {
    return textToHighlight;
  }

  return (
    <ReactHighlighter
      highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
      textToHighlight={textToHighlight}
      autoEscape
      searchWords={[searchWords]}
    />
  );
};

export default Highlighter;
