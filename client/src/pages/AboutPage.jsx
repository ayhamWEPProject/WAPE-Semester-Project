// TODO: replace the placeholder names and IDs with the real team members.
const team = [
  { name: 'Ayham Alazzam', id: 'ID 2433066', role: 'The Project & Main Structure' },
  { name: 'Khaled Tahseen', id: 'ID 2232240', role: 'Maintenance' },
];

function AboutPage() {
  return (
    <section className="about">
      <h1>About BookShelf</h1>
      <p>
        BookShelf is a small book-management web application built for the Web Applications
        Programming and Engineering course. Users can browse a collection of books, search by
        title or author, filter by genre and sort by title, year, rating or page count.
      </p>
      <p>
        Milestone 1 is a React single-page application using local mock data. In Milestone 2 it
        will become a full MERN application with a MongoDB database, an Express API, user
        accounts and owner-controlled editing.
      </p>

      <h2>Our team</h2>
      <ul className="team-list">
        {team.map((member) => (
          <li key={member.name} className="team-card">
            <strong>{member.name}</strong>
            <span>{member.id}</span>
            <span className="muted">{member.role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AboutPage;
