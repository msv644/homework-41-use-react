import './App.css'
import { Suspense, use } from "react";
import promise from './components/promise'
import MessageComponent from './components/MessageComponent';



function App() {
  
  
  return (
   <div>
<Suspense fallback={<p>Loading....123</p>}>
  <MessageComponent messagePromise={promise()}/>
</Suspense>
   </div>
  )
}

export default App
