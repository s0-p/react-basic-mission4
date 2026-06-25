function Nav({ data, onChangeMode }) {
  return (
    <nav>
      <ul>
        {data.map((d) => (
          <li
            key={d.id}
            onClick={(e) => {
              e.preventDefault();
              onChangeMode(d.id);
            }}
          >
            <a href=''>{d.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Nav;
