
import { createRoot } from 'react-dom/client';
const App = () =>{
  
return <h1>Chibai, Hei hi Electron leh React hmanga Desktop app siamna a ni.</h1>;
} 
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);