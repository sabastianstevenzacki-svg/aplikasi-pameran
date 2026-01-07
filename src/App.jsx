import { useState, useEffect } from 'react'

function App() {
  const [quote, setQuote] = useState({ content: "Loading...", author: "" });

  const fetchQuote = () => {
    fetch('https://api.quotable.io/random')
      .then(res => res.json())
      .then(data => setQuote({ content: data.content, author: data.author }));
  }

  useEffect(() => { fetchQuote() }, []);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Generator Kutipan Bijak</h1>
      <p>"{quote.content}"</p>
      <small>- {quote.author}</small> <br />
      <button onClick={fetchQuote}>Kutipan Baru</button>
    </div>
  )
}
export default App;