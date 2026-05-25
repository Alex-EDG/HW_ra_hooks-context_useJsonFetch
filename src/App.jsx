import React from 'react';
import Loading from './components/Loading';
import Error from './components/Error';
import Data from './components/Data';
import './App.css';

const apiURL = 'http://localhost:7075';
function App() {
  return (
    <main className="main">
      <Data url={`${apiURL}/data`} />
      <Error url={`${apiURL}/error`} />
      <Loading url={`${apiURL}/loading`} />
    </main>
  );
};

export default App;
