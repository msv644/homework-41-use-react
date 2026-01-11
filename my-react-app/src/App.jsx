import './App.css'
import { Suspense, use } from "react";
import returnPromise from './components/returnPromise'
import MessageComponent from './components/MessageComponent';



function App() {
  
  
  return (
   <div>
<Suspense fallback={<p>Loading....123</p>}>
  <MessageComponent messagePromise={returnPromise()}/>
</Suspense>
   </div>
  )
}

export default App
