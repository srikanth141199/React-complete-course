const ErrorExample = () => {

  let count =0;

  const HandeCount = () => {
    count = count+1;
    console.log(count)
  }

  return <div>
    <h2>Count : {count}</h2>
    <button type="button" onClick={HandeCount} className="btn">Increase</button>
  </div>;
};

export default ErrorExample;
