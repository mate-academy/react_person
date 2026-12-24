// export const Person = ({ person }) => ();
import React from 'react';

export const Person = ({ person }) => {
  const { name, age, sex, isMarried, partnerName } = person;
  const partnerTitle = sex === 'm'
    ? 'wife'
    : 'husband';
  const partner = `${partnerName} is my ${partnerTitle}`;

  return (
    <div>
      <section className="Person">
        <h2 className="Person__name">My name is {name}</h2>
        {age && <p className="Person__age">I am {age}</p>}
        <p className="Person__partner">
          {isMarried
            ? partner
            : 'I am not married'}
        </p>
      </section>
    </div>
  );
};
