import React from "react";
export function Person({peps}) {
  return <div>
        {peps.map(pep => {
      return <div>
        <h4>{pep.name}</h4>
        <p>{pep.nickName? pep.nickName : 'No Nick Name'}</p>
        <img src={pep.images?.[0]?.small?.url} alt={pep.name} />
        </div>;
    })}
    </div>;
}
  