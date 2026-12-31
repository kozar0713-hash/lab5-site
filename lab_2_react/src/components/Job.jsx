function Job({ title, company, period, duties }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>
        <strong>{company}</strong> · {period}
      </p>
      <ul>
        {duties.map((duty) => (
          <li key={duty}>{duty}</li>
        ))}
      </ul>
    </article>
  );
}

export default Job;
