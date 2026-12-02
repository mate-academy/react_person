export const Person = ({ person }) => {
    const isMarried = person.isMarried;
    const personSpouse = person.sex === 'f' ? 'husband' : 'wife';

    return (
        <section className="Person">
            <h2
                className="Person__name"
            >
                {`My name is ${person.name}`}
            </h2>

            {person.age ?
                <p className="Person__age">
                    {`I am ${person.age}`}
                </p>
                : null
            }

            <p
                className="Person__partner"
            >
                {isMarried ? `${person.partnerName} is my ${personSpouse}` : 'I am not married'}
            </p>
        </section>
    );
};
