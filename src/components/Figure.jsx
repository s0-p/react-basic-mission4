function Figure({ data }) {
  const { url, desc } = data;
  return (
    <figure>
      <img alt='img' src={url} />
      <figcaption>{desc}</figcaption>
    </figure>
  );
}
export default Figure;
