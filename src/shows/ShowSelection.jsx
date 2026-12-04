export default function ShowSelection({
  shows,
  selectedShow,
  setSelectedShow,
}) {
  return (
    <nav>
      {shows.map((show) => (
        <a
          key={show.name}
          className={show === selectedShow ? "selected" : ""}
          onClick={() => setSelectedShow(show)}
        >
          {show.name}
        </a>
      ))}
    </nav>
  );
}
