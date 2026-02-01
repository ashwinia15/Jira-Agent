import { Provider } from 'react-redux';
import { store } from './store/store';
import { ChatWindow } from './components/Chat/ChatWindow';

function App() {
  return (
    <Provider store={store}>
      <div className="h-screen w-screen overflow-hidden">
        <ChatWindow />
      </div>
    </Provider>
  );
}

export default App;
