export const Person = ({ person }) => {
  const husWife =
    person.sex === 'f'
      ? `${person.partnerName} is my husband`
      : `${person.partnerName} is my wife`;

  // prettier-ignore
  const married =
    person.isMarried
      ? husWife
      : 'I am not married';

  return (
    <section className="Person">
      <h2 className="Person__name">{`My name is ${person.name}`}</h2>

      {person.age === undefined ? (
        ''
      ) : (
        <p className="Person__age">{`I am ${person.age}`}</p>
      )}

      <p className="Person__partner">{married}</p>
    </section>
  );
};
