
import { useState } from 'react';
import './App.css';
import Comment from './components/Comment';
import { commentData } from './data/commentData';
import useTreeTraversel from './hooks/use-tree-traversel';

function App() {

  const [data, setData] = useState(commentData);
  const { insertNode } = useTreeTraversel();

  const handleInsertData = (commentId, message) => {
    let finalNode = insertNode(data, commentId, message);
    setData(finalNode);
    console.log(data);
  }

  
  return (
    <div className="App">
      <Comment data={data} handleInsertData={handleInsertData}/>
    </div>
  );
}

export default App;
