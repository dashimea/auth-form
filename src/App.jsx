import { Toaster } from 'react-hot-toast';
import RegistrationForm from './register/register';

function App() {
  return (
    <div className="App">
      <RegistrationForm />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;