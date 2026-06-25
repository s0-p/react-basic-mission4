import './App.css';
import Header from './components/Header.jsx';
import Nav from './components/Nav.jsx';
import Figure from './components/Figure.jsx';
import { useState } from 'react';
import img_1 from './images/img-1.jpg';
import img_2 from './images/img-2.jpg';
import img_3 from './images/img-3.jpg';

function App() {
  let works = [
    { id: 1, title: 'Work 1', url: img_1, desc: 'Work 1 description' },
    { id: 2, title: 'Work 2', url: img_2, desc: 'Work 2 description' },
    { id: 3, title: 'Work 3', url: img_3, desc: 'Work 3 description' },
  ];
  const [id, setId] = useState(1);
  let work = works.find((w) => w.id === id);
  return (
    <>
      <Header />
      <Nav data={works} onChangeMode={(id) => setId(id)} />
      {work && <Figure data={work} />}
    </>
  );
}

export default App;
