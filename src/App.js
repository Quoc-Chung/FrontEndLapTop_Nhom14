import {AppRouter} from "./config/AppRouter";
import {ToastContainer} from "react-toastify";
import FloatingChatIcon from "./components/FloatingChatIcon";
import FloatingAIChatIcon from "./components/FloatingAIChatIcon";


function App() {

  return (
      <>
        <AppRouter/>
        <FloatingChatIcon />
        <FloatingAIChatIcon />
        <ToastContainer />
      </>
  );
}

export default App;
