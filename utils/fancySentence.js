export function fancy(text, makeFancy, className) {
  const sentence = text.split(makeFancy);
  return (
    <>
      {sentence.map((item, index) => (
        <span key={index}>
          {item} {index !== sentence.length - 1 && <span className={className}>{makeFancy}</span>}
        </span>
      ))}
    </>
  );
}
